document.addEventListener('DOMContentLoaded', () => {
    // Welcome Screen Logic
    const startBtn = document.getElementById('start-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            // Fade out welcome screen
            welcomeScreen.classList.add('fade-out');
            
            setTimeout(() => {
                welcomeScreen.style.display = 'none';
                // Show main content
                mainContent.style.display = 'block';
                // Trigger reflow to restart CSS animation
                void mainContent.offsetWidth; 
                mainContent.classList.add('fade-in');
            }, 800); // Wait for the fade-out animation to finish
        });
    }

    // Target Date: June 7 of the current year (or next year if already passed)
    const now = new Date();
    let targetYear = now.getFullYear();
    let targetDate = new Date(`June 7, ${targetYear} 00:00:00`);

    if (now > targetDate) {
        targetYear++;
        targetDate = new Date(`June 7, ${targetYear} 00:00:00`);
    }

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateCountdown() {
        const currentTime = new Date();
        const difference = targetDate - currentTime;

        if (difference < 0) {
            // Birthday is here!
            document.querySelector('.subtitle').innerText = "Happy Birthday, Babe! 🎉";
            document.querySelector('.countdown-container').style.display = 'none';
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
        if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
        if (minutesEl) minutesEl.innerText = minutes.toString().padStart(2, '0');
        if (secondsEl) secondsEl.innerText = seconds.toString().padStart(2, '0');
    }

    // Update immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Photo Gallery Slideshow
    const images = document.querySelectorAll('.gallery-img');
    let currentImgIdx = 0;

    if (images.length > 0) {
        setInterval(() => {
            images[currentImgIdx].classList.remove('active');
            currentImgIdx = (currentImgIdx + 1) % images.length;
            images[currentImgIdx].classList.add('active');
        }, 3000); // Change image every 3 seconds
    }

    // Create floating hearts
    const bgAnimation = document.getElementById('bg-animation');
    
    function createHeart() {
        if (!bgAnimation) return;
        
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Randomize position, size, and animation duration
        const left = Math.random() * 100;
        const scale = Math.random() * 0.5 + 0.5; // Scale from 0.5 to 1.0
        const duration = Math.random() * 5 + 7;
        const delay = Math.random() * 2;

        heart.style.left = `${left}%`;
        heart.style.setProperty('--scale', scale);
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${delay}s`;

        bgAnimation.appendChild(heart);

        // Remove heart after animation to prevent DOM bloat
        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }

    // Create initial hearts
    for (let i = 0; i < 20; i++) {
        createHeart();
    }

    // Continuously create hearts
    setInterval(createHeart, 800);
});
