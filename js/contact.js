// Contact page specific functionality
class ContactPage {
    constructor() {
        this.init();
    }

    init() {
        this.setupFormValidation();
        this.setupFAQ();
        this.setupFormAnimations();
    }

    setupFormValidation() {
        const form = document.getElementById('contactForm');
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearError(input);
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validateForm()) {
                this.submitForm(form);
            }
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const errorElement = document.getElementById(field.id + 'Error');
        
        if (field.hasAttribute('required') && !value) {
            this.showError(field, 'This field is required');
            return false;
        }
        
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, 'Please enter a valid email address');
                return false;
            }
        }
        
        this.clearError(field);
        return true;
    }

    showError(field, message) {
        const errorElement = document.getElementById(field.id + 'Error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        field.style.borderColor = '#ef4444';
    }

    clearError(field) {
        const errorElement = document.getElementById(field.id + 'Error');
        errorElement.style.display = 'none';
        field.style.borderColor = '';
    }

    validateForm() {
        const form = document.getElementById('contactForm');
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    submitForm(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Show success message
            this.showNotification('Message sent successfully! I will get back to you soon.', 'success');
            
            // Reset form
            form.reset();
            
            // Reset button state
            btnText.style.display = 'block';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }, 2000);
    }

    setupFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            question.addEventListener('click', () => {
                const isActive = question.classList.contains('active');
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.querySelector('.faq-question').classList.remove('active');
                        otherItem.querySelector('.faq-answer').classList.remove('active');
                    }
                });
                
                // Toggle current item
                question.classList.toggle('active', !isActive);
                answer.classList.toggle('active', !isActive);
            });
        });
    }

    setupFormAnimations() {
        // Animate form elements on scroll
        const formElements = document.querySelectorAll('.form-group, .contact-info-card, .social-platform, .faq-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        formElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.custom-notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `custom-notification custom-notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }
}

// Initialize contact page
document.addEventListener('DOMContentLoaded', () => {
    new ContactPage();
});





// Contact page specific functionality
class ContactPage {
    constructor() {
        this.map = null;
        this.currentLayer = 'street';
        this.layers = {};
        this.init();
    }

    init() {
        this.setupFormValidation();
        this.setupFAQ();
        this.setupFormAnimations();
        this.initMap();
        this.setupMapControls();
    }

    initMap() {
        // Initialize the map centered on Vanderbijlpark, South Africa
        this.map = L.map('interactiveMap').setView([-26.5968, 27.8556], 13);

        // Define different map layers
        this.layers.street = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        });

        this.layers.satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '&copy; <a href="https://www.esri.com/">Esri</a>'
        });

        this.layers.hybrid = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '&copy; <a href="https://www.esri.com/">Esri</a>'
        });

        // Add the default street layer
        this.layers.street.addTo(this.map);

        // Add a marker for the location
        L.marker([-26.5968, 27.8556])
            .addTo(this.map)
            .bindPopup(`
                <div class="text-center">
                    <h4>Shivambu Shaun</h4>
                    <p>Vanderbijlpark, South Africa</p>
                    <p><i class="fas fa-map-marker-alt"></i> IT Student & Developer</p>
                </div>
            `)
            .openPopup();

        // Add scale control
        L.control.scale().addTo(this.map);
    }

    setupMapControls() {
        const controlButtons = document.querySelectorAll('.map-control-btn');
        
        controlButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                controlButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                const layerType = button.getAttribute('data-layer');
                this.switchMapLayer(layerType);
            });
        });
    }

    switchMapLayer(layerType) {
        if (this.currentLayer === layerType) return;
        
        // Remove current layer
        this.map.removeLayer(this.layers[this.currentLayer]);
        
        // Add new layer
        this.layers[layerType].addTo(this.map);
        this.currentLayer = layerType;
        
        // Additional setup for hybrid view
        if (layerType === 'hybrid') {
            // Add labels on top of satellite imagery
            const labels = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '',
                opacity: 0.5
            }).addTo(this.map);
        }
    }

    setupFormValidation() {
        const form = document.getElementById('contactForm');
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });
            
            input.addEventListener('input', () => {
                this.clearError(input);
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (this.validateForm()) {
                this.submitForm(form);
            }
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const errorElement = document.getElementById(field.id + 'Error');
        
        if (field.hasAttribute('required') && !value) {
            this.showError(field, 'This field is required');
            return false;
        }
        
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showError(field, 'Please enter a valid email address');
                return false;
            }
        }
        
        this.clearError(field);
        return true;
    }

    showError(field, message) {
        const errorElement = document.getElementById(field.id + 'Error');
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        field.style.borderColor = '#ef4444';
    }

    clearError(field) {
        const errorElement = document.getElementById(field.id + 'Error');
        errorElement.style.display = 'none';
        field.style.borderColor = '';
    }

    validateForm() {
        const form = document.getElementById('contactForm');
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    submitForm(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            // Show success message
            this.showNotification('Message sent successfully! I will get back to you soon.', 'success');
            
            // Reset form
            form.reset();
            
            // Reset button state
            btnText.style.display = 'block';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }, 2000);
    }

    setupFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            question.addEventListener('click', () => {
                const isActive = question.classList.contains('active');
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.querySelector('.faq-question').classList.remove('active');
                        otherItem.querySelector('.faq-answer').classList.remove('active');
                    }
                });
                
                // Toggle current item
                question.classList.toggle('active', !isActive);
                answer.classList.toggle('active', !isActive);
            });
        });
    }

    setupFormAnimations() {
        // Animate form elements on scroll
        const formElements = document.querySelectorAll('.form-group, .contact-info-card, .social-platform, .faq-item, .map-container');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        formElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.custom-notification');
        existingNotifications.forEach(notification => {
            notification.remove();
        });

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `custom-notification custom-notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }
}

// Initialize contact page
document.addEventListener('DOMContentLoaded', () => {
    new ContactPage();
});