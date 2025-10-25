// Page Loader functionality
class PageLoader {
    constructor() {
        this.loader = document.getElementById('pageLoader');
        this.init();
    }

    init() {
        // Show loader immediately
        this.show();

        // Hide loader when page is fully loaded
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hide();
            }, 1000); // Minimum show time for smooth UX
        });

        // Fallback: hide loader after max time
        setTimeout(() => {
            this.hide();
        }, 5000);
    }

    show() {
        if (this.loader) {
            this.loader.classList.remove('hidden');
        }
    }

    hide() {
        if (this.loader) {
            this.loader.classList.add('hidden');
            
            // Remove from DOM after animation
            setTimeout(() => {
                if (this.loader && this.loader.parentNode) {
                    this.loader.parentNode.removeChild(this.loader);
                }
            }, 500);
        }
    }
}

// Initialize loader when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new PageLoader();
});

// Handle page transitions
document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && link.href && !link.target && !link.hasAttribute('download')) {
        const href = link.getAttribute('href');
        
        // Check if it's an internal link
        if (href && href.startsWith('/') || 
            href.includes(window.location.hostname) ||
            !href.includes('://')) {
            
            e.preventDefault();
            
            // Show loader
            const loader = document.getElementById('pageLoader');
            if (loader) {
                loader.classList.remove('hidden');
            }
            
            // Navigate after short delay for loader to show
            setTimeout(() => {
                window.location.href = href;
            }, 100);
        }
    }
});