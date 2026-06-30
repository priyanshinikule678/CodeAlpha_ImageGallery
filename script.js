// Get all the DOM elements we need
const imageItems = document.querySelectorAll('.image-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const closeBtn = document.querySelector('.close-btn');

// Loop through each image in the grid and listen for a click event
imageItems.forEach(image => {
    image.addEventListener('click', () => {
        // 1. Display the hidden lightbox overlay using Flexbox
        lightbox.style.display = 'flex';
        
        // 2. Set the src of the pop-up image to match the clicked image's src
        lightboxImg.src = image.src;
        
        // 3. Take the 'alt' text of the image and use it as a caption description
        captionText.textContent = image.alt;
    });
});

// Listen for a click on the close button to hide the pop-up window
closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

// Optional bonus: Close the lightbox if the user clicks anywhere on the dark background
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.style.display = 'none';
    }
});