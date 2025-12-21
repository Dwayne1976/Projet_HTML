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
    const decorator = document.querySelector('.team-decorator');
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

    // Animation pour les cartes des membres (apparition progressive)
    const memberCards = document.querySelectorAll('.member-card');
    memberCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, 800 + (index * 200));
    });

    // Animation pour la section GitHub
    const githubSection = document.querySelector('.github-section');
    githubSection.style.opacity = '0';
    githubSection.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
        githubSection.style.transition = 'all 0.8s ease';
        githubSection.style.opacity = '1';
        githubSection.style.transform = 'translateY(0)';
    }, 1400);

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

    // Animation des avatars au scroll (rotation légère)
    const avatars = document.querySelectorAll('.avatar');
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        avatars.forEach(avatar => {
            avatar.style.transform = `rotate(${scrolled * 0.1}deg)`;
        });
    });
});