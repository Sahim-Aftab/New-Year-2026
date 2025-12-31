// Create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';
    document.body.appendChild(heartsContainer);

    const heartSymbols = ['❤️', '💙', '💛', '💚', '💜', '🤍'];

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 4 + 4) + 's';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heartsContainer.appendChild(heart);
    }
}

// Typing effect for the paragraph
function typeWriter(element, text, speed = 50, callback = null) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

// Add sparkle effect on hover
function addSparkleEffect() {
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.95) { // Only create sparkles occasionally
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '1000';
            sparkle.style.animation = 'sparkleFade 1s ease-out forwards';
            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 1000);
        }
    });
}

// Sparkle fade animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
@keyframes sparkleFade {
    0% { opacity: 1; transform: scale(0); }
    50% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
}
`;
document.head.appendChild(sparkleStyle);

// Button click effect
function addButtonEffect() {
    const button = document.querySelector('.next-btn');
    if (button) {
        button.addEventListener('click', () => {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
        });
    }
}

// Initialize everything when page loads
window.addEventListener('load', () => {
    createFloatingHearts();
    addSparkleEffect();
    addButtonEffect();

    // Apply typing effect to the paragraph
    const paragraph = document.querySelector('p');
    if (paragraph) {
        const originalText = paragraph.textContent;
        typeWriter(paragraph, originalText, 30, () => {
            // Show the button after typing ends
            const button = document.querySelector('.next-btn');
            if (button) {
                button.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            }
        });
    }
});