document.addEventListener('DOMContentLoaded', () => {
  const laptopList = document.getElementById('laptop-list');
  const API_URL = 'http://localhost:5000/api';

  const laptops = [
    {
      id: 1,
      name: "MacBook Pro 16\" (M2 Max)",
      image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixid=M3wzNjM5Nzd8MHwxfHNlYXJjaHwxfG1hY2JvdWsgcHJvJTIwMTZ8ZW58MHx8fHwxNzE1MTc2MjY0fDA&ixlib=rb-4.0.3&w=1200&q=80",
      specs: {
        "Processor": "Apple M2 Max (12-core)",
        "Memory": "32GB unified",
        "Storage": "1TB SSD",
        "Display": "16.2\" Liquid Retina XDR",
        "Battery": "Up to 22 hours"
      },
      reviews: []
    },
    {
      id: 2,
      name: "Dell XPS 15 (2023)",
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixid=M3wzNjM5Nzd8MHwxfHNlYXJjaHwzfmRlbGwlMjB4cHN8ZW58MHx8fHwxNzE1MTc2MjY0fDA&ixlib=rb-4.0.3&w=1200&q=80",
      specs: {
        "Processor": "Intel Core i9-13900H",
        "Memory": "32GB DDR5",
        "Storage": "1TB NVMe SSD",
        "Display": "15.6\" 4K OLED Touch",
        "Graphics": "NVIDIA RTX 4070"
      },
      reviews: []
    },
    {
      id: 3,
      name: "Asus ROG Zephyrus G14",
      image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?ixid=M3wzNjM5Nzd8MHwxfHNlYXJjaHw1fGFzc3UlMjBYT1clMjBaZXo0fGVufDB8fHx8MTcxNTE3NjI2NHww&ixlib=rb-4.0.3&w=1200&q=80",
      specs: {
        "Processor": "AMD Ryzen 9 7940HS",
        "Memory": "32GB DDR5",
        "Storage": "1TB PCIe 4.0 SSD",
        "Display": "14\" QHD+ 165Hz",
        "Graphics": "NVIDIA RTX 4060"
      },
      reviews: []
    },
    {
      id: 4,
      name: "Lenovo ThinkPad X1 Carbon (2023)",
      image: "https://static1.xdaimages.com/wordpress/wp-content/uploads/2023/12/lenovo-thinkpad-x1-carbon-gen-12-header.jpg",
      specs: {
        "Processor": "Intel Core i7-1360P",
        "Memory": "16GB LPDDR5",
        "Storage": "512GB PCIe SSD",
        "Display": "16\" OLED 3.4K",
        "Battery": "Up to 16 hours"
      },
      reviews: []
    },
    {
      id: 5,
      name: "HP Spectre x360 (2023)",
      image: "https://www.cnet.com/a/img/resize/676232ca0ce155c32162ed20d94e30ec29acba46/hub/2024/01/05/3e477c5b-9db2-4262-97ab-db2b86556047/hp-spectre-x360-14-overview.jpg?auto=webp&fit=crop&height=900&precrop=2909,2188,x564,y80&width=1200",
      specs: {
        "Processor": "AMD Ryzen 7 7840HS",
        "Memory": "16GB DDR5",
        "Storage": "1TB NVMe SSD",
        "Display": "14\" 4K OLED Touch",
        "Connectivity": "Thunderbolt 4, Wi-Fi 6E"
      },
      reviews: []
    },
    {
      id: 6,
      name: "Microsoft Surface Laptop 6",
      image: "https://cdn.mos.cms.futurecdn.net/v2/t:25,l:0,cw:1510,ch:849,q:80,w:1510/aR2ew4ZHnQBnC8cr6FGRQW.jpg",
      specs: {
        "Processor": "Intel Core i5-1240P",
        "Memory": "8GB LPDDR4x",
        "Storage": "256GB SSD",
        "Display": "13.5\" PixelSense",
        "Battery": "Up to 18.5 hours"
      },
      reviews: []
    },
    {
      id: 7,
      name: "Razer Blade 15 Advanced (2023)",
      image: "https://hips.hearstapps.com/hmg-prod/images/16x9-hdm-razer-005-1663600701.jpg",
      specs: {
        "Processor": "Intel Core i9-13900H",
        "Memory": "32GB DDR5",
        "Storage": "1TB PCIe SSD",
        "Display": "15.6\" 4K 120Hz",
        "Graphics": "NVIDIA RTX 4080"
      },
      reviews: []
    },
    {
      id: 8,
      name: "Acer Predator Helios 300 (2023)",
      image: "https://cdn.mos.cms.futurecdn.net/KytJUcppsoSqixbQtj99Kb.jpeg",
      specs: {
        "Processor": "AMD Ryzen 9 7940HS",
        "Memory": "16GB DDR5",
        "Storage": "512GB NVMe SSD",
        "Display": "15.6\" FHD 300Hz",
        "Graphics": "NVIDIA RTX 4060"
      },
      reviews: []
    }
  ];

  async function fetchLaptops() {
    try {
      const response = await fetch(`${API_URL}/laptops`);
      if (!response.ok) throw new Error('Failed to fetch laptops');
      const serverData = await response.json();

      laptops.forEach(localLaptop => {
        const serverLaptop = serverData.find(l => l.name === localLaptop.name);
        if (serverLaptop) {
          localLaptop._id = serverLaptop._id;
          localLaptop.reviews = serverLaptop.reviews || [];
        }
      });

      await Promise.all(
        laptops.map(async localLaptop => {
          if (!localLaptop._id) {
            try {
              const response = await fetch(`${API_URL}/laptops`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: localLaptop.name,
                  image: localLaptop.image,
                  specs: localLaptop.specs,
                  reviews: []
                })
              });
              if (response.ok) {
                const data = await response.json();
                localLaptop._id = data._id;
              }
            } catch (err) {
              console.error('Error initializing laptop:', err);
            }
          }
        })
      );
    } catch (err) {
      console.error('Error fetching laptops:', err);
    } finally {
      renderLaptops();
    }
  }

  async function initializeDatabase() {
    try {
      for (const laptop of laptops) {
        const response = await fetch(`${API_URL}/laptops`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: laptop.name,
            image: laptop.image,
            specs: laptop.specs,
            reviews: []
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          laptop._id = data._id;
        }
      }
    } catch (err) {
      console.error('Error initializing database:', err);
    }
  }

 
  function createStars(rating) {
    return Array(5).fill('').map((_, i) => 
      `<i class="fas fa-star${i < rating ? '' : '-empty'} star ${i < rating ? 'filled' : ''}"></i>`
    ).join('');
  }

  function renderLaptops() {
    laptopList.innerHTML = laptops.map(laptop => `
      <div class="col-md-6 col-lg-4">
        <div class="card product-card h-100">
          <img src="${laptop.image}" class="card-img-top" alt="${laptop.name}">
          <div class="card-body">
            <h3 class="h5 card-title fw-bold">${laptop.name}</h3>
            <div class="specs mb-3">
              ${Object.entries(laptop.specs).map(([key, val]) => `
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-muted">${key}</span>
                  <span class="fw-medium">${val}</span>
                </div>
              `).join('')}
            </div>
          
            <div class="reviews">
              <h5 class="h6 d-flex justify-content-between align-items-center">
                <span>Reviews (${laptop.reviews.length})</span>
                <span class="badge bg-primary rounded-pill">${laptop.reviews.length}</span>
              </h5>
              <div id="reviews-${laptop.id}" class="mb-3">
                ${laptop.reviews.length ? 
                  laptop.reviews.map(review => `
                    <div class="review-item p-3 mb-2 bg-light rounded">
                      <div class="d-flex justify-content-between mb-1">
                        <div>${createStars(review.rating)}</div>
                        <small class="text-muted">${new Date(review.createdAt || review.date).toLocaleDateString()}</small>
                      </div>
                      <p class="mb-1"><strong>${review.user || 'Anonymous'}</strong></p>
                      <p class="mb-0">${review.text}</p>
                    </div>
                  `).join('') : 
                  '<p class="text-muted">No reviews yet. Be the first!</p>'
                }
              </div>
            </div>

            <form class="review-form" data-laptop-id="${laptop.id}" data-mongodb-id="${laptop._id || ''}">
              <h6 class="h6 mb-3">Add Your Review</h6>
              <div class="mb-3">
                <label class="form-label">Your Name</label>
                <input type="text" class="form-control" placeholder="(Optional)">
              </div>
              <div class="mb-3">
                <label class="form-label">Rating</label>
                <select class="form-select" required>
                  <option value="" disabled selected>Select rating</option>
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Terrible</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Review</label>
                <textarea class="form-control" rows="3" placeholder="Share your experience..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary w-100">
                <i class="fas fa-paper-plane me-2"></i>Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    `).join('');
  }

  laptopList.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target.closest('.review-form');
    if (!form) return;

    const laptopId = parseInt(form.dataset.laptopId);
    const mongoDbId = form.dataset.mongodbId;
    const name = form.querySelector('input').value.trim();
    const rating = form.querySelector('select').value;
    const text = form.querySelector('textarea').value.trim();

    if (!rating || !text) {
      alert('Please provide at least a rating and review text');
      return;
    }

    const newReview = {
      user: name || 'Anonymous',
      rating: parseInt(rating),
      text
    };

    try {
      const laptop = laptops.find(l => l.id === laptopId);
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
      
      if (mongoDbId) {
        const response = await fetch(`${API_URL}/laptops/${mongoDbId}/review`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newReview)
        });

        if (!response.ok) {
          throw new Error('Failed to submit review');
        }

        const savedReview = await response.json();
                laptop.reviews.unshift(savedReview);
      } else {
        newReview.date = new Date().toISOString();
        laptop.reviews.unshift(newReview);
        
        const LOCAL_STORAGE_KEY = 'tech_reviews';
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(
          laptops.reduce((acc, l) => {
            acc[l.id] = l.reviews;
            return acc;
          }, {})
        ));
      }

      const reviewsContainer = document.getElementById(`reviews-${laptopId}`);
      reviewsContainer.innerHTML = `
        ${laptop.reviews.map(review => `
          <div class="review-item p-3 mb-2 bg-light rounded">
            <div class="d-flex justify-content-between mb-1">
              <div>${createStars(review.rating)}</div>
              <small class="text-muted">${new Date(review.createdAt || review.date).toLocaleDateString()}</small>
            </div>
            <p class="mb-1"><strong>${review.user}</strong></p>
            <p class="mb-0">${review.text}</p>
          </div>
        `).join('')}
      `;

      form.reset();
      
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    
      const alert = document.createElement('div');
      alert.className = 'alert alert-success mt-3';
      alert.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        Thank you for your review!
      `;
      form.appendChild(alert);
      setTimeout(() => alert.remove(), 3000);
      
    } catch (err) {
      console.error('Error submitting review:', err);
   
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      const alert = document.createElement('div');
      alert.className = 'alert alert-danger mt-3';
      alert.innerHTML = `
        <i class="fas fa-exclamation-circle me-2"></i>
        Error saving review. Please try again later.
      `;
      form.appendChild(alert);
      setTimeout(() => alert.remove(), 3000);
    }
  });

  fetchLaptops();
});