// Friendship Rating System
document.addEventListener('DOMContentLoaded', function() {
    // Check if required elements exist
    const stars = document.querySelectorAll('.star');
    const ratingText = document.querySelector('.rating-text');
    const submitBtn = document.getElementById('submit-rating');
    const feedbackTextarea = document.getElementById('friendship-feedback');
    const thankYouMessage = document.getElementById('thank-you-message');
    const container = document.querySelector('.container');

    if (!stars.length || !ratingText || !submitBtn || !feedbackTextarea || !thankYouMessage || !container) {
        console.error('Required elements not found. Please check the HTML structure.');
        return;
    }

    let selectedRating = 0;

    // Star rating functionality
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));

            // Set the corresponding radio button checked
            const input = document.getElementById('star' + selectedRating);
            if (input) input.checked = true;

            // Update star appearances
            stars.forEach((s, index) => {
                if (index < selectedRating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });

            // Update rating text
            updateRatingText(selectedRating);
        });

        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            updateRatingText(rating);
        });

        star.addEventListener('mouseout', function() {
            updateRatingText(selectedRating);
        });
    });

    function updateRatingText(rating) {
        const ratingMessages = {
            0: 'Click on the stars to rate',
            1: '1 star - Room for improvement 😕',
            2: '2 stars - Could be better 🤔',
            3: '3 stars - Not bad! 🙂',
            4: '4 stars - Great friendship! 😊',
            5: '5 stars - Amazing friendship! ❤️'
        };
        ratingText.textContent = ratingMessages[rating] || ratingMessages[0];
    }

    // Submit button functionality
    submitBtn.addEventListener('click', function() {
        if (selectedRating === 0) {
            // Shake animation for no rating selected
            container.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                container.style.animation = '';
            }, 500);
            return;
        }

        const feedback = feedbackTextarea.value.trim();

        if (feedback === '') {
            // Shake animation for empty feedback
            container.style.animation = 'shake 0.5s ease-in-out';
            feedbackTextarea.style.borderColor = '#ff6b6b';
            feedbackTextarea.focus();
            setTimeout(() => {
                container.style.animation = '';
                feedbackTextarea.style.borderColor = '#e0e0e0';
            }, 500);
            return;
        }

        // Log the rating and feedback
        console.log('Friendship Rating:', selectedRating, 'stars');
        console.log('Feedback:', feedback);

        // Hide the form and show thank you message
        container.style.display = 'none';
        thankYouMessage.style.display = 'block';

        // Show next button immediately
        const nextButton = document.getElementById('next-button');
        if (nextButton) {
            nextButton.style.display = 'block';
        }
    });

    // Next button functionality
    const nextButton = document.getElementById('next-button');
    if (nextButton) {
        nextButton.addEventListener('click', function() {
            // Navigate to Happy New Year page
            window.location.href = "notes.html";
        });
    }
});

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }

    @keyframes heartbeat {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);
 const friendshipForm = document.getElementById("friendship-form");
  const mainContainer = document.getElementById("main-container");
  const thankYouBox = document.getElementById("thank-you-message");

  friendshipForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById("submit-rating");
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;

    const formData = new FormData(friendshipForm);

    try {
      const response = await fetch(friendshipForm.action, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        // Hide the form and show your custom thank you message
        mainContainer.style.display = "none";
        thankYouBox.style.display = "block";
      } else {
        alert("Oops! Something went wrong. Please try again.");
        submitBtn.innerText = "Submit Rating";
        submitBtn.disabled = false;
      }
    } catch (error) {
      alert("Network error. Please check your connection.");
      submitBtn.innerText = "Submit Rating";
      submitBtn.disabled = false;
    }
  });
