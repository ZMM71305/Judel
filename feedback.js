document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.star-rating .fa-star');
    const form = document.getElementById('feedbackForm');
    const formContainer = document.querySelector('.form-container');
    let currentRating = 0;

    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = star.getAttribute('data-value');
            updateStars(currentRating);
        });
    });

    function updateStars(rating) {
        stars.forEach(star => {
            if (star.getAttribute('data-value') <= rating) {
                star.classList.add('selected');
            } else {
                star.classList.remove('selected');
            }
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const comments = document.getElementById('comments').value;

        // In a real application, you would send this data to a server.
        // For this example, we'll just display a thank you message.
        console.log('Rating:', currentRating);
        console.log('Comments:', comments);

        formContainer.innerHTML = '<h1>Thank You!</h1><p>We appreciate your feedback.</p>';
    });
});
