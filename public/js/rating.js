const stars = document.querySelectorAll('.star');
const ratingInput = document.getElementById('ratingInput');
const ratingPopup = document.getElementById('ratingPopup');
let selectedRating = 0;

stars.forEach((star) => {
    // 1. Mouse Hover lagane par color change aur popup text update karna
    star.addEventListener('mouseover', () => {
        const currentVal = parseInt(star.getAttribute('data-value'));
        updateStars(currentVal);
        
        // Popup content update karo aur use thoda upar text ke hisab se move karo
        ratingPopup.innerText = `${currentVal} / 5`;
    });

    // 2. Mouse hatne par purani selected rating par wapas lana
    star.addEventListener('mouseout', () => {
        updateStars(selectedRating);
        ratingPopup.innerText = selectedRating > 0 ? `${selectedRating} / 5` : '0 / 5';
    });

    // 3. Click karne par permanent select karna aur hidden input me value set karna
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.getAttribute('data-value'));
        ratingInput.value = selectedRating;
        updateStars(selectedRating);
    });
});

// Stars ko dynamically solid/regular aur black karne ka main function
function updateStars(rating) {
    stars.forEach((star) => {
        const starVal = parseInt(star.getAttribute('data-value'));
        if (starVal <= rating) {
            star.classList.add('gold');
            star.classList.remove('fa-regular');
            star.classList.add('fa-solid'); // Solid Star banata hai
        } else {
            star.classList.remove('black');
            star.classList.remove('fa-solid');
            star.classList.add('fa-regular'); // Wapas outline blank star
        }
    });
}