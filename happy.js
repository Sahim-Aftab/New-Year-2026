function celebrate() {
    // Create multiple foreground fireworks
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 100);
    }

    // Create background fireworks
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createBackgroundFirework();
        }, i * 200);
    }

    // Change button text temporarily
    const btn = document.querySelector('.celebrate-btn');
    const originalText = btn.textContent;
    btn.textContent = '🎉 Celebrating! 🎉';
    setTimeout(() => {
        btn.textContent = originalText;
    }, 3000);
}

function createBackgroundFirework() {
    const firework = document.createElement('div');
    firework.className = 'background-firework';
    firework.style.left = Math.random() * 100 + '%';
    firework.style.top = Math.random() * 100 + '%';
    document.querySelector('.background-fireworks').appendChild(firework);

    // Create particles
    for (let i = 0; i < 20; i++) {
        createBackgroundParticle(firework);
    }

    setTimeout(() => {
        firework.remove();
    }, 3000);
}

function createBackgroundParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'background-particle';
    particle.style.backgroundColor = getRandomColor();
    
    // Random direction
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 150 + 100;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    particle.style.setProperty('--x', x + 'px');
    particle.style.setProperty('--y', y + 'px');
    
    container.appendChild(particle);
}

function createFirework() {
    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = Math.random() * 100 + '%';
    firework.style.top = Math.random() * 100 + '%';
    document.querySelector('.fireworks').appendChild(firework);

    // Create particles
    for (let i = 0; i < 15; i++) {
        createParticle(firework);
    }

    setTimeout(() => {
        firework.remove();
    }, 2000);
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.backgroundColor = getRandomColor();
    
    // Random direction
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 100 + 50;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    
    particle.style.setProperty('--x', x + 'px');
    particle.style.setProperty('--y', y + 'px');
    
    container.appendChild(particle);
}

function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe', '#fd79a8', '#00b894'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Auto-create fireworks every few seconds
setInterval(() => {
    createFirework();
}, 2000);

// Initial fireworks on load
window.addEventListener('load', () => {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework();
        }, i * 500);
    }
});
