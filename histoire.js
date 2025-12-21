document.addEventListener('DOMContentLoaded', function() {
    // Animation fade-in pour l'en-tête
    const pageHeader = document.querySelector('.page-header');
    pageHeader.style.opacity = '0';
    pageHeader.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        pageHeader.style.transition = 'all 0.8s ease';
        pageHeader.style.opacity = '1';
        pageHeader.style.transform = 'translateY(0)';
    }, 100);

    // Animation pour le décorateur
    const decorator = document.querySelector('.timeline-decorator');
    decorator.style.opacity = '0';
    decorator.style.transform = 'scale(0.5) rotate(-180deg)';
    
    setTimeout(() => {
        decorator.style.transition = 'all 0.6s ease';
        decorator.style.opacity = '1';
        decorator.style.transform = 'scale(1) rotate(0deg)';
    }, 400);

    // Animation pour le titre de section
    const sectionTitle = document.querySelector('.section-title');
    sectionTitle.style.opacity = '0';
    sectionTitle.style.transform = 'translateX(-30px)';
    
    setTimeout(() => {
        sectionTitle.style.transition = 'all 0.6s ease';
        sectionTitle.style.opacity = '1';
        sectionTitle.style.transform = 'translateX(0)';
    }, 600);

    // Animation pour les paragraphes (apparition progressive)
    const paragraphs = document.querySelectorAll('.story-content p');
    paragraphs.forEach((p, index) => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            p.style.transition = 'all 0.6s ease';
            p.style.opacity = '1';
            p.style.transform = 'translateY(0)';
        }, 800 + (index * 200));
    });

    // Effet de parallaxe léger au scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const content = document.querySelector('.content');
        content.style.transform = `translateY(${scrolled * 0.05}px)`;
    });

    // Animation du bouton retour au hover
    const backButton = document.querySelector('.back-button');
    backButton.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    backButton.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});