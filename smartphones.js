document.addEventListener('DOMContentLoaded', () => {
  const smartphoneList = document.getElementById('smartphone-list');
  const API_URL = 'http://localhost:5000/api';

  const smartphones =[
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      image: "https://512pixels.net/wp-content/uploads/2023/12/iphone-15-pro-max-natural.jpg", 
      specs: {
        "Processor": "Apple A17 Bionic",
        "Memory": "8GB RAM",
        "Storage": "256GB/512GB/1TB",
        "Display": "6.7\" Dynamic Island OLED",
        "Camera": "48MP Triple Camera"
      },
      reviews: []
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      image: "https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s24-ultra-5g-sm-s928-4.jpg", 
      specs: {
        "Processor": "Snapdragon 8 Gen 3",
        "Memory": "12GB/16GB RAM",
        "Storage": "256GB/1TB",
        "Display": "6.8\" QHD+ Dynamic AMOLED"
      },
      reviews: []
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      image: "https://i.blogs.es/a09a59/google-pixel-8-pro/375_375.jpeg",
      specs: {
        "Processor": "Tensor G3",
        "Memory": "12GB RAM",
        "Storage": "128GB/256GB",
        "Display": "6.7\" QHD+ OLED"
      },
      reviews: []
    },
    {
      id: 4,
      name: "OnePlus 12",
      image: "https://www.notebookcheck-tr.com/fileadmin/_processed_/e/5/csm_oneplus_12_1_bb15860f35.jpg", 
      specs: {
        "Processor": "Snapdragon 8 Gen 3",
        "Memory": "12GB/16GB RAM",
        "Storage": "256GB/1TB",
        "Display": "6.8\" QHD+ AMOLED"
      },
      reviews: []
    },
    {
      id: 5,
      name: "Xiaomi Mi 14 Pro",
      image: "https://gizmologi.id/wp-content/uploads/2024/03/Xiaomi-14-203-1-860x484.jpg", 
      specs: {
        "Processor": "Snapdragon 8 Gen 3",
        "Memory": "12GB RAM",
        "Storage": "256GB/512GB",
        "Display": "6.7\" QHD+ AMOLED"
      },
      reviews: []
    },
    {
      id: 6,
      name: "Sony Xperia 1 V",
      image: "https://www.lbtechreviews.com/wp-content/uploads/2023/06/Sony_Xperia1_V_TOP-1080x608.jpeg",
      specs: {
        "Processor": "Snapdragon 8 Gen 2",
        "Memory": "12GB RAM",
        "Storage": "256GB",
        "Display": "6.5\" 4K OLED"
      },
      reviews: []
    },
    {
      id: 7,
      name: "LG Velvet 5G",
      image: "https://mobilesyrup.com/wp-content/uploads/2020/08/lg-velvet-body-3-scaled.jpg",
      specs: {
        "Processor": "Snapdragon 765G",
        "Memory": "8GB RAM",
        "Storage": "128GB",
        "Display": "6.8\" FHD+ IPS"
      },
      reviews: []
    }
  ];
  
  async function fetchSmartphones() {
    try {
      const response = await fetch(`${API_URL}/smartphones`);
      if (!response.ok) throw new Error('Failed to fetch smartphones');
      const serverData = await response.json();

      smartphones.forEach(localPhone => {
        const serverPhone = serverData.find(p => p.name === localPhone.name);
        if (serverPhone) {
          localPhone._id = serverPhone._id;
          localPhone.reviews = serverPhone.reviews || [];
        }
      });

      await Promise.all(
        smartphones.map(async localPhone => {
          if (!localPhone._id) {
            try {
              const response = await fetch(`${API_URL}/smartphones`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  name: localPhone.name,
                  image: localPhone.image,
                  specs: localPhone.specs,
                  reviews: []
                })
              });
              if (response.ok) {
                const data = await response.json();
                localPhone._id = data._id;
              }
            } catch (err) {
              console.error('Error initializing phone:', err);
            }
          }
        })
      );
    } catch (err) {
      console.error('Error fetching smartphones:', err);
    } finally {
      renderSmartphones();
    }
  }

  function createStars(rating) {
    return Array(5).fill('').map((_, i) => 
      `<i class="fas fa-star${i < rating ? '' : '-empty'} star ${i < rating ? 'filled' : ''}"></i>`
    ).join('');
  }

  // Render smartphones
  function renderSmartphones() {
    smartphoneList.innerHTML = smartphones.map(smartphone => `
      <div class="col-md-6 col-lg-4">
        <div class="card product-card h-100">
          <img src="${smartphone.image}" class="card-img-top" alt="${smartphone.name}">
          <div class="card-body">
            <h3 class="h5 card-title fw-bold">${smartphone.name}</h3>
            <div class="specs mb-3">
              ${Object.entries(smartphone.specs).map(([key, val]) => `
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-muted">${key}</span>
                  <span class="fw-medium">${val}</span>
                </div>
              `).join('')}
            </div>
            
            <div class="reviews">
              <h5 class="h6 d-flex justify-content-between align-items-center">
                <span>Reviews (${smartphone.reviews.length})</span>
                <span class="badge bg-primary rounded-pill">${smartphone.reviews.length}</span>
              </h5>
              <div id="reviews-${smartphone.id}" class="mb-3">
                ${smartphone.reviews.length ? 
                  smartphone.reviews.map(review => `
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

            <form class="review-form" data-smartphone-id="${smartphone.id}" data-mongodb-id="${smartphone._id || ''}">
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

  // Handle review submissions
  smartphoneList.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target.closest('.review-form');
    if (!form) return;

    const smartphoneId = parseInt(form.dataset.smartphoneId);
    const mongoDbId = form.dataset.mongodbId;
    const name = form.querySelector('input').value.trim();
    const rating = form.querySelector('select').value;
    const text = form.querySelector('textarea').value.trim();

    if (!rating || !text) {
      alert('Please provide at least a rating and review text');
      return;
    }

    // Create new review
    const newReview = {
      user: name || 'Anonymous',
      rating: parseInt(rating),
      text
    };

    try {
      // Find the local smartphone
      const smartphone = smartphones.find(p => p.id === smartphoneId);
      
      // Show loading state
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Submitting...';
      
      if (mongoDbId) {
        // Send to MongoDB via API
        const response = await fetch(`${API_URL}/smartphones/${mongoDbId}/review`, {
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
        
        // Update local data with the returned review (it will have server timestamp)
        smartphone.reviews.unshift(savedReview);
      } else {
        // Fallback to localStorage if no MongoDB connection
        newReview.date = new Date().toISOString();
        smartphone.reviews.unshift(newReview);
        
        // Store in localStorage as backup
        const LOCAL_STORAGE_KEY = 'smartphone_reviews';
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(
          smartphones.reduce((acc, p) => {
            acc[p.id] = p.reviews;
            return acc;
          }, {})
        ));
      }

      // Update UI
      const reviewsContainer = document.getElementById(`reviews-${smartphoneId}`);
      reviewsContainer.innerHTML = `
        ${smartphone.reviews.map(review => `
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

      // Reset form
      form.reset();
      
      // Reset button state
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    
      // Show success message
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
      
      // Reset button state
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
      
      // Show error message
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

  // Initialize
  fetchSmartphones();
});