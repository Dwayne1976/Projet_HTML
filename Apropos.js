// Animation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Appliquer l'animation fade-in à la section de bienvenue
    const welcomeSection = document.querySelector('.welcome-section');
    welcomeSection.classList.add('fade-in');
    
    // Appliquer l'animation slide-up aux blocs avec un délai
    const blocks = document.querySelectorAll('.block');
    blocks.forEach((block, index) => {
        setTimeout(() => {
            block.classList.add('slide-up');
        }, 300 + (index * 150));
    });
});

// Effet de parallaxe léger au scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const container = document.querySelector('.container');
    container.style.transform = `translateY(${scrolled * 0.1}px)`;
});