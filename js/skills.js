// Skills page specific functionality
class SkillsPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupSkillAnimations();
        this.setupProgressBars();
    }

    setupSkillAnimations() {
        // Animate skill cards on scroll
        const skillCards = document.querySelectorAll('.skill-card, .skill-tech-card, .tool-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        skillCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }

    setupProgressBars() {
        // Animate progress bars when they come into view
        const progressBars = document.querySelectorAll('.progress-bar');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.style.width;
                    entry.target.style.width = '0';
                    
                    setTimeout(() => {
                        entry.target.style.transition = 'width 1.5s ease-in-out';
                        entry.target.style.width = width;
                    }, 300);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    }
}

// Initialize skills page
document.addEventListener('DOMContentLoaded', () => {
    new SkillsPage();
});