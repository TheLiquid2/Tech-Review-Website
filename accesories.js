document.addEventListener('DOMContentLoaded', () => {
  const accessoryList = document.getElementById('accessory-list');
  const API_URL = 'http://localhost:5000/api';

  const accessories = [
    {
      id: 1,
      name: "Logitech MX Master 3 Wireless Mouse",
      image: "https://i.ytimg.com/vi/z_eSDCTNUUw/maxresdefault.jpg",
      specs: {
        "Type": "Wireless",
        "Connectivity": "Bluetooth/USB-C",
        "Battery Life": "40 hours",
        "Sensor": "Darkfield 4000dpi"
      },
      reviews: []
    },
    {
      id: 2,
      name: "Corsair K95 RGB Platinum XT Mechanical Keyboard",
      image: "https://i.pcmag.com/imagery/reviews/07vjkhMyPEwY0l5cKyGvdqa-3..v1579215789.jpg",
      specs: {
        "Switch Type": "Cherry MX Speed Silver",
        "Layout": "Full-size TKL",
        "Backlighting": "Per-key RGB",
        "Connectivity": "Wireless/USB-C"
      },
      reviews: []
    },
    {
      id: 3,
      name: "Sony WH-1000XM5 Noise-Canceling Headphones",
      image: "https://cdn.mos.cms.futurecdn.net/wKD3wkz4zg8ZY6iLUWjkeN-1200-80.jpg",
      specs: {
        "Noise Cancellation": "Adaptive",
        "Battery Life": "30 hours",
        "Connectivity": "Bluetooth 5.0",
        "Microphone": "Dual beamforming"
      },
      reviews: []
    },
    {
      id: 4,
      name: "Anker 7-Port USB-C Hub",
      image: "https://cdn.thewirecutter.com/wp-content/media/2021/09/usbhubs-2048px-6713.jpg?auto=webp&quality=75&width=1024",
      specs: {
        "Ports": "7 (USB-C, USB-A x4, HDMI, Ethernet)",
        "Power Delivery": "100W",
        "Compatibility": "Mac/Windows/Linux",
        "Dimensions": "3.5\" x 2\""
      },
      reviews: []
    },
    {
      id: 5,
      name: "HyperX Cloud II Gaming Headset",
      image: "https://cdn.mos.cms.futurecdn.net/EKLvRMwpNZ5meudakmFjYF.jpg",
      specs: {
        "Drivers": "50mm",
        "Frequency Response": "20Hz-20kHz",
        "Microphone": "Unidirectional",
        "Adjustable": "Headband/Swivel cups"
      },
      reviews: []
    },
    {
      id: 6,
      name: "Ergotron WorkFit-S Laptop Stand",
      image: "https://m.media-amazon.com/images/I/617fEN-S9hL._AC_UF894,1000_QL80_.jpg",
      specs: {
        "Material": "Aluminum",
        "Height Adjustment": "12\"-18\"",
        "Weight Capacity": "22 lbs",
        "Compatibility": "Laptops up to 17\""
      },
      reviews: []
    },
    {
      id: 7,
      name: "Samsung T7 Shield Portable SSD",
      image: "https://cdn.mos.cms.futurecdn.net/De89sUEXAxa7SksomcujDT.jpg",
      specs: {
        "Capacity": "2TB",
        "Interface": "USB-C (USB 3.2 Gen 2)",
        "Read Speed": "1050MB/s",
        "Durability": "MIL-STD 810G certified"
      },
      reviews: []
    }
  ];

  async function fetchAccessories() {
    try {
      const response = await fetch(`${API_URL}/accessories`);
      if (!response.ok) throw new Error('Failed to fetch accessories');
      const serverData = await response.json();

      accessories.forEach(accessory => {
        const serverAccessory = serverData.find(a => a.name === accessory.name);
        if (serverAccessory) {
          accessory._id = serverAccessory._id;
          accessory.reviews = serverAccessory.reviews || [];
        }
      });

      await Promise.all(
        accessories.map(async accessory => {
          if (!accessory._id) {
            try {
              const response = await fetch(`${API_URL}/accessories`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: accessory.name,
                  image: accessory.image,
                  specs: accessory.specs,
                  reviews: []
                })
              });
              if (response.ok) {
                const data = await response.json();
                accessory._id = data._id;
              }
            } catch (err) {
              console.error('Error initializing accessory:', err);
            }
          }
        })
      );
    } catch (err) {
      console.error('Error fetching accessories:', err);
    } finally {
      renderAccessories();
    }
  }

  function renderAccessories() {
    accessoryList.innerHTML = accessories.map(accessory => `
      <div class="col-md-6 col-lg-4">
        <div class="card product-card h-100">
          <img src="${accessory.image}" class="card-img-top" alt="${accessory.name}">
          <div class="card-body">
            <h3 class="h5 card-title fw-bold">${accessory.name}</h3>
            <div class="specs mb-3">
              ${Object.entries(accessory.specs).map(([key, val]) => `
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-muted">${key}</span>
                  <span class="fw-medium">${val}</span>
                </div>
              `).join('')}
            </div>
            
            <div class="reviews">
              <h5 class="h6 d-flex justify-content-between align-items-center">
                <span>Reviews (${accessory.reviews.length})</span>
                <span class="badge bg-primary rounded-pill">${accessory.reviews.length}</span>
              </h5>
              <div id="reviews-${accessory.id}" class="mb-3">
                ${accessory.reviews.length ? 
                  accessory.reviews.map(review => `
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

            <form class="review-form" data-accessory-id="${accessory.id}" data-mongodb-id="${accessory._id || ''}">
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

  accessoryList.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target.closest('.review-form');
    if (!form) return;

    const accessoryId = parseInt(form.dataset.accessoryId);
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
      const accessory = accessories.find(a => a.id === accessoryId);
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';

      if (mongoDbId) {
        const response = await fetch(`${API_URL}/accessories/${mongoDbId}/review`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newReview)
        });

        if (response.ok) {
          const savedReview = await response.json();
          accessory.reviews.unshift(savedReview);
        } else {
          throw new Error('Failed to submit review');
        }
      } else {
        newReview.date = new Date().toISOString();
        accessory.reviews.unshift(newReview);
        localStorage.setItem('tech_reviews', JSON.stringify(
          accessories.reduce((acc, a) => {
            acc[a.id] = a.reviews;
            return acc;
          }, {})
        ));
      }

      const reviewsContainer = document.getElementById(`reviews-${accessoryId}`);
      reviewsContainer.innerHTML = `
        ${accessory.reviews.map(review => `
          <div class="review-item p-3 mb-2 bg-light rounded">
            <div class="d-flex justify-content-between mb-1">
              <div>${createStars(review.rating)}</div>
              <small class="text-muted">${new Date(review.createdAt || review.date).toLocaleDateString()}</small>
            </div>
            <p class="mb-1"><strong>${review.user || 'Anonymous'}</strong></p>
            <p class="mb-0">${review.text}</p>
          </div>
        `).join('')}
      `;

      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      const successAlert = document.createElement('div');
      successAlert.className = 'alert alert-success mt-3';
      successAlert.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        Thank you for your review!
      `;
      form.appendChild(successAlert);
      setTimeout(() => successAlert.remove(), 3000);
    } catch (err) {
      console.error('Error submitting review:', err);
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      const errorAlert = document.createElement('div');
      errorAlert.className = 'alert alert-danger mt-3';
      errorAlert.innerHTML = `
        <i class="fas fa-exclamation-circle me-2"></i>
        Error saving review. Please try again later.
      `;
      form.appendChild(errorAlert);
      setTimeout(() => errorAlert.remove(), 3000);
    }
  });

  fetchAccessories();
});

function createStars(rating) {
  return Array(5).fill('').map((_, i) => 
    `<i class="fas fa-star${i < rating ? '' : '-empty'} star ${i < rating ? 'filled' : ''}"></i>`
  ).join('');
}