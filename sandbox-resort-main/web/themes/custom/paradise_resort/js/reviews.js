document.addEventListener('DOMContentLoaded', function() {
    // Star rating interaction for review form
    const starInputs = document.querySelectorAll('.star-rating-input .star-input');
    const ratingInput = document.getElementById('rating');
    
    starInputs.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            const container = this.closest('.star-rating-input');
            
            // Remove active class from all stars
            container.querySelectorAll('.star-input').forEach(s => s.classList.remove('active'));
            
            // Add active class to selected stars
            container.querySelectorAll('.star-input').forEach(s => {
                if (parseInt(s.dataset.rating) <= rating) {
                    s.classList.add('active');
                }
            });
            
            // Update hidden input value
            if (ratingInput) {
                ratingInput.value = rating;
                ratingInput.classList.remove('is-invalid');
            }
        });

        // Hover effects for star rating
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.dataset.rating);
            const container = this.closest('.star-rating-input');
            
            container.querySelectorAll('.star-input').forEach(s => {
                if (parseInt(s.dataset.rating) <= rating) {
                    s.classList.add('hover');
                } else {
                    s.classList.remove('hover');
                }
            });
        });

        star.addEventListener('mouseleave', function() {
            const container = this.closest('.star-rating-input');
            container.querySelectorAll('.star-input').forEach(s => {
                s.classList.remove('hover');
            });
        });
    });

    // Load more reviews functionality
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        let currentPage = 1;
        const reviewsPerPage = 6;
        
        // Sample additional reviews data
        const additionalReviews = [
            {
                name: "Emily Davis",
                initials: "ED",
                date: "November 25, 2024",
                rating: 5,
                comment: "Exceptional service and breathtaking views! The infinity pool overlooking the ocean was absolutely stunning. The staff anticipated our every need and made our anniversary celebration truly special."
            },
            {
                name: "Michael Chen",
                initials: "MC",
                date: "November 22, 2024",
                rating: 4,
                comment: "Beautiful resort with excellent amenities. The beach is pristine and the water sports activities were fantastic. Only minor complaint was the crowded breakfast buffet during peak hours."
            },
            {
                name: "Jennifer Wilson",
                initials: "JW",
                date: "November 20, 2024",
                rating: 5,
                comment: "This place is pure paradise! From the moment we arrived, we were treated like royalty. The spa treatments were incredibly relaxing and the sunset dinner cruise was unforgettable."
            }
        ];

        loadMoreBtn.addEventListener('click', function() {
            const button = this;
            const originalText = button.textContent;
            
            // Show loading state
            button.innerHTML = '<span class="loading"></span> Loading...';
            button.disabled = true;
            
            // Simulate API call delay
            setTimeout(() => {
                const reviewsGrid = document.getElementById('reviewsGrid');
                const startIndex = (currentPage - 1) * 3;
                const endIndex = startIndex + 3;
                const reviewsToShow = additionalReviews.slice(startIndex, endIndex);
                
                reviewsToShow.forEach(review => {
                    const reviewCard = createReviewCard(review);
                    reviewsGrid.appendChild(reviewCard);
                });
                
                currentPage++;
                
                // Reset button state
                button.textContent = originalText;
                button.disabled = false;
                
                // Hide button if no more reviews
                if (currentPage > Math.ceil(additionalReviews.length / 3)) {
                    button.style.display = 'none';
                }
            }, 1000);
        });
    }

    // Create review card element
    function createReviewCard(review) {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        const stars = '★'.repeat(review.rating) + '★'.repeat(5 - review.rating).replace(/★/g, '<span class="star empty">★</span>');
        
        card.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">${review.initials}</div>
                    <div class="reviewer-details">
                        <h4>${review.name}</h4>
                        <div class="review-date">${review.date}</div>
                    </div>
                </div>
                <div class="star-rating">
                    ${stars}
                </div>
            </div>
            <div class="review-comment">
                ${review.comment}
            </div>
        `;
        
        // Animate card appearance
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
        
        return card;
    }

    // Review card hover effects
    const reviewCards = document.querySelectorAll('.review-card');
    reviewCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

/**
 * Simple demo loader; swap with an AJAX View later.
 */
(function (Drupal, once) {
  Drupal.behaviors.reviews = {
    attach: function (context) {
      const button = once('reviews-load', '#load-more-reviews', context)[0];
      if (!button) return;

      button.addEventListener('click', function () {
        const grid = document.querySelector('#reviews-grid');
        if (!grid) return;

        // Duplicate the first 3 cards as placeholders (replace with real data/View)
        const sample = grid.querySelectorAll('.review-item');
        for (let i = 0; i < Math.min(3, sample.length); i++) {
          grid.appendChild(sample[i].cloneNode(true));
        }
      });
    }
  };
})(Drupal, once);
