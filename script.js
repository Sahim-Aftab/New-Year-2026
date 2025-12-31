function goToNext() {

    
    // Navigate after celebration
    
        window.location.href = 'reminder.html';
    }


function celebrate() {
    // Create more fireworks
    for (let i = 0; i < 10; i++) {
        createFirework();
    }
}

function createFirework() {
    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = Math.random() * 100 + '%';
    firework.style.top = Math.random() * 100 + '%';
    firework.style.backgroundColor = getRandomColor();
    document.querySelector('.fireworks').appendChild(firework);

    setTimeout(() => {
        firework.remove();
    }, 2000);
}

function getRandomColor() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b', '#eb4d4b', '#6c5ce7', '#a29bfe'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Auto-create some fireworks on load
window.addEventListener('load', () => {
    setInterval(() => {
        createFirework();
    }, 3000);
});


