require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Laptop Model - explicitly set collection name to "laptops"
const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  specs: Object,
  reviews: [
    {
      user: String,
      rating: Number,
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ]
});
const Product = mongoose.model('Laptop', productSchema, 'laptops');

// Smartphone Model
const smartphoneSchema = new mongoose.Schema({
  name: String,
  image: String,
  specs: Object,
  reviews: [
    {
      user: String,
      rating: Number,
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ]
});
const Smartphone = mongoose.model('Smartphone', smartphoneSchema);

// Accessory Model
const accessorySchema = new mongoose.Schema({
  name: String,
  image: String,
  specs: Object,
  reviews: [
    {
      user: String,
      rating: Number,
      text: String,
      createdAt: { type: Date, default: Date.now }
    }
  ]
});
const Accessory = mongoose.model('Accessory', accessorySchema);


const contactSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true,
             match:  [/^\S+@\S+\.\S+$/, 'Invalid e-mail format'] },
  message: { type: String, required: true, trim: true, maxlength: 1500 },
  createdAt: { type: Date, default: Date.now }
});
const Contact = mongoose.model('Contact', contactSchema);

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const saved = await Contact.create({ name, email, message });
    res.status(201).json({ success: true, message: 'Message sent!', data: saved });
  } catch (err) {
    console.error('Contact form error:', err.message);
    res.status(500).json({ error: 'Server error. Could not send message.' });
  }
});

app.get('/api/contact', async (_req, res) => {
  try {
    const msgs = await Contact.find().sort({ createdAt: -1 });
    res.json(msgs);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Laptop Routes
app.get('/api/laptops', async (req, res) => {
  try {
    const laptops = await Product.find();
    res.json(laptops);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/laptops', async (req, res) => {
  try {
    const newLaptop = new Product({
      name: req.body.name,
      image: req.body.image,
      specs: req.body.specs,
      reviews: req.body.reviews || []
    });
    const saved = await newLaptop.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Error creating laptop' });
  }
});

app.post('/api/laptops/:id/review', async (req, res) => {
  try {
    const laptop = await Product.findById(req.params.id);
    if (!laptop) return res.status(404).json({ error: 'Laptop not found' });

    const newReview = {
      user: req.body.user || 'Anonymous',
      rating: req.body.rating,
      text: req.body.text,
      createdAt: new Date()
    };
    
    laptop.reviews.unshift(newReview);
    await laptop.save();
    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: 'Error adding review' });
  }
});

app.get('/api/laptops/:id', async (req, res) => {
  try {
    const laptop = await Product.findById(req.params.id);
    if (!laptop) return res.status(404).json({ error: 'Laptop not found' });
    res.json(laptop);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/laptops/:id', async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        image: req.body.image,
        specs: req.body.specs
      },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Laptop not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

// Smartphone Routes
app.get('/api/smartphones', async (req, res) => {
  try {
    const smartphones = await Smartphone.find();
    res.json(smartphones);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/smartphones', async (req, res) => {
  try {
    const newSmartphone = new Smartphone({
      name: req.body.name,
      image: req.body.image,
      specs: req.body.specs,
      reviews: req.body.reviews || []
    });
    const saved = await newSmartphone.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Error creating smartphone' });
  }
});

app.post('/api/smartphones/:id/review', async (req, res) => {
  try {
    const smartphone = await Smartphone.findById(req.params.id);
    if (!smartphone) return res.status(404).json({ error: 'Smartphone not found' });

    const newReview = {
      user: req.body.user || 'Anonymous',
      rating: req.body.rating,
      text: req.body.text,
      createdAt: new Date()
    };
    
    smartphone.reviews.unshift(newReview);
    await smartphone.save();
    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: 'Error adding review' });
  }
});

app.get('/api/smartphones/:id', async (req, res) => {
  try {
    const smartphone = await Smartphone.findById(req.params.id);
    if (!smartphone) return res.status(404).json({ error: 'Smartphone not found' });
    res.json(smartphone);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/smartphones/:id', async (req, res) => {
  try {
    const updated = await Smartphone.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        image: req.body.image,
        specs: req.body.specs
      },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Smartphone not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

// Accessory Routes
app.get('/api/accessories', async (req, res) => {
  try {
    const accessories = await Accessory.find();
    res.json(accessories);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/accessories', async (req, res) => {
  try {
    const newAccessory = new Accessory({
      name: req.body.name,
      image: req.body.image,
      specs: req.body.specs,
      reviews: req.body.reviews || []
    });
    const saved = await newAccessory.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: 'Error creating accessory' });
  }
});

app.post('/api/accessories/:id/review', async (req, res) => {
  try {
    const accessory = await Accessory.findById(req.params.id);
    if (!accessory) return res.status(404).json({ error: 'Accessory not found' });

    const newReview = {
      user: req.body.user || 'Anonymous',
      rating: req.body.rating,
      text: req.body.text,
      createdAt: new Date()
    };
    
    accessory.reviews.unshift(newReview);
    await accessory.save();
    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ error: 'Error adding review' });
  }
});

async function seedLaptops() {
  try {
    const existingLaptops = await Product.find();
    if (existingLaptops.length === 0) {
      const laptops = [
        {
          name: "MacBook Pro 16\" (M2 Max)",
          image: "https://example.com/macbook.jpg",
          specs: {
            Processor: "Apple M2 Max (12-core)",
            Memory: "32GB unified",
            Storage: "1TB SSD"
          }
        },
      
      ];
      await Product.insertMany(laptops);
      console.log('Laptops seeded');
    }
  } catch (err) {
    console.error('Laptop seeding error:', err);
  }
}

async function seedSmartphones() {
  try {
    const existingSmartphones = await Smartphone.find();
    if (existingSmartphones.length === 0) {
      const smartphones = [
        {
          name: "iPhone 15 Pro Max",
          image: "https://example.com/iphone.jpg",
          specs: {
            Processor: "Apple A17 Bionic",
            Memory: "8GB RAM",
            Storage: "256GB"
          }
        },
     
      ];
      await Smartphone.insertMany(smartphones);
      console.log('Smartphones seeded');
    }
  } catch (err) {
    console.error('Smartphone seeding error:', err);
  }
}

async function seedAccessories() {
  try {
    const existingAccessories = await Accessory.find();
    if (existingAccessories.length === 0) {
      const accessories = [
        {
          name: "Logitech MX Master 3 Wireless Mouse",
          image: "https://example.com/accessories/logitech-mx-master-3.jpg",
          specs: {
            Type: "Wireless",
            Connectivity: "Bluetooth/USB-C",
            "Battery Life": "40 hours",
            Sensor: "Darkfield 4000dpi"
          }
        },
        {
          name: "Corsair K95 RGB Platinum XT Keyboard",
          image: "https://example.com/accessories/corsair-keyboard.jpg",
          specs: {
            "Switch Type": "Cherry MX Speed Silver",
            Layout: "Full-size TKL",
            Backlighting: "Per-key RGB"
          }
        },
      
      ];
      await Accessory.insertMany(accessories);
      console.log('Accessories seeded');
    }
  } catch (err) {
    console.error('Accessory seeding error:', err);
  }
}


mongoose.connection.once('open', () => {
  seedLaptops();
  seedSmartphones();
  seedAccessories();
});


app.use(express.static('public'));

// Starting the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});