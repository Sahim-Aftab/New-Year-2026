document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.reminder-container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    container.style.transition = 'opacity 1s ease, transform 1s ease';
    
    setTimeout(() => {
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 500);
});
