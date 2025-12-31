// JavaScript for the experience feedback page

document.addEventListener('DOMContentLoaded', function() {
    const submitButton = document.querySelector('button');
    const textarea = document.getElementById('comments');
    const ratingSelect = document.getElementById('rating');
    const ratingWrap = document.getElementById('rating-wrap');
    const indicator = document.querySelector('.rating-indicator');

    // Allow empty comments (optional) and log submission; navigation proceeds via link
    submitButton.addEventListener('click', function() {
        console.log('Submitting feedback — rating:', ratingSelect.value, 'comments:', textarea.value.trim());
    });

    // Visual feedback for textarea (optional)
    textarea.addEventListener('input', function() {
        this.style.borderColor = this.value.length > 0 ? '#4CAF50' : '#ddd';
    });

    // Change handler: add a class to reflect selected rating and animate
    function applyRatingClass(val) {
        const safe = val ? val.trim().replace(/\s+/g, '-') : '';

        // remove any rating-* classes from both wrap and select
        (ratingWrap.className || '').split(/\s+/).forEach(c => {
            if (c.indexOf('rating-') === 0) ratingWrap.classList.remove(c);
        });
        (ratingSelect.className || '').split(/\s+/).forEach(c => {
            if (c.indexOf('rating-') === 0) ratingSelect.classList.remove(c);
        });

        if (safe) {
            const cls = 'rating-' + safe;
            ratingWrap.classList.add(cls);
            ratingSelect.classList.add(cls);
            // animate indicator
            indicator.classList.add('animate');
            ratingSelect.classList.add('animate');
            setTimeout(() => {
                indicator.classList.remove('animate');
                ratingSelect.classList.remove('animate');
            }, 360);
        }
    }

    ratingSelect.addEventListener('change', function() {
        applyRatingClass(this.value);
    });

    // initialize if a value is present on load
    if (ratingSelect.value) applyRatingClass(ratingSelect.value);
});
