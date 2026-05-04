// Get DOM elements
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const successMessage = document.getElementById('successMessage');
const questionCard = document.querySelector('.question-card');

// Function to move the "No" button to a random position
function moveNoButton() {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    // Calculate random position (with padding to keep button fully visible)
    const maxX = viewportWidth - btnWidth - 20;
    const maxY = viewportHeight - btnHeight - 20;
    
    const randomX = Math.random() * maxX + 10;
    const randomY = Math.random() * maxY + 10;
    
    // Apply new position
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
    
    // Add a little animation effect
    noBtn.style.transition = 'all 0.3s ease';
    
    // Optional: Add a funny message when button moves
    const funnyMessages = [
        "Nice try! 😄",
        "Can't catch me! 🏃‍♀️",
        "Think again! 😉",
        "Not so fast! 😏",
        "Try harder! 💪",
        "Almost there! 🤏",
        "Keep trying! 😊"
    ];
    
    // Change button text temporarily
    const originalText = noBtn.textContent;
    noBtn.textContent = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
    
    // Restore original text after 1 second
    setTimeout(() => {
        noBtn.textContent = originalText;
    }, 1000);
}

// Add event listeners to the "No" button
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', moveNoButton);

// Also handle touch events for mobile
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
});

// Function to create floating hearts
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 3 + 7) + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    
    document.body.appendChild(heart);
    
    // Remove heart after animation completes
    setTimeout(() => {
        heart.remove();
    }, 10000);
}

// Create initial floating hearts
function createInitialHearts() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingHeart();
        }, i * 1000);
    }
}

// Continue creating floating hearts periodically
setInterval(createFloatingHeart, 3000);

// Handle "Yes" button click
yesBtn.addEventListener('click', function() {
    // Hide the question card
    questionCard.style.display = 'none';
    
    // Show success message
    successMessage.classList.remove('hidden');
    
    // Create explosion of hearts
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
            heart.style.zIndex = '2000';
            heart.style.pointerEvents = 'none';
            
            // Random direction for explosion
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = Math.random() * 300 + 200;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            heart.style.animation = 'none';
            document.body.appendChild(heart);
            
            // Animate the heart explosion
            let opacity = 1;
            let x = 0;
            let y = 0;
            
            const animateHeart = () => {
                x += vx * 0.02;
                y += vy * 0.02;
                opacity -= 0.02;
                
                heart.style.transform = `translate(${x}px, ${y}px) scale(${opacity})`;
                heart.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animateHeart);
                } else {
                    heart.remove();
                }
            };
            
            requestAnimationFrame(animateHeart);
        }, i * 50);
    }
    
    // Add confetti effect
    createConfetti();
});

// Function to create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.zIndex = '2000';
            confetti.style.pointerEvents = 'none';
            confetti.style.borderRadius = '50%';
            
            document.body.appendChild(confetti);
            
            // Animate confetti falling
            let y = -10;
            let x = 0;
            let rotation = 0;
            let opacity = 1;
            
            const animateConfetti = () => {
                y += 5;
                x += (Math.random() - 0.5) * 2;
                rotation += 10;
                opacity -= 0.005;
                
                confetti.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
                confetti.style.opacity = opacity;
                
                if (y < window.innerHeight && opacity > 0) {
                    requestAnimationFrame(animateConfetti);
                } else {
                    confetti.remove();
                }
            };
            
            requestAnimationFrame(animateConfetti);
        }, i * 30);
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    createInitialHearts();
    
    // Add some initial animation to the question card
    questionCard.style.animation = 'slideIn 1s ease-out';
});

// Add keyboard support for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        if (document.activeElement === yesBtn) {
            yesBtn.click();
        } else if (document.activeElement === noBtn) {
            moveNoButton();
        }
    }
});

// Make buttons focusable for better accessibility
yesBtn.setAttribute('tabindex', '0');
noBtn.setAttribute('tabindex', '0');
