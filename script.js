// DOM Elements
const emergencyModal = document.getElementById('emergencyModal');
const trackingModal = document.getElementById('trackingModal');
const emergencyForm = document.getElementById('emergencyForm');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const closeButtons = document.querySelectorAll('.close');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Modal Functions
function openEmergencyRequest() {
    emergencyModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function openTracking() {
    trackingModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    startTrackingSimulation();
}

// Close modals
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        emergencyModal.style.display = 'none';
        trackingModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === emergencyModal) {
        emergencyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (event.target === trackingModal) {
        trackingModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Emergency Request Form Submission
emergencyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(emergencyForm);
    const requestData = {
        hospital: formData.get('hospital'),
        address: formData.get('address'),
        mobile: formData.get('mobile'),
        pickup: formData.get('pickup'),
        type: formData.get('type'),
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitBtn = emergencyForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification('Emergency request submitted successfully! Ambulance dispatched.', 'success');
        
        // Reset form
        emergencyForm.reset();
        
        // Close modal
        emergencyModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Start tracking simulation
        startTrackingSimulation();
        
    }, 2000);
});

// Tracking Simulation
function startTrackingSimulation() {
    const statusElement = document.getElementById('ambulanceStatus');
    const etaElement = document.getElementById('eta');
    const driverNameElement = document.getElementById('driverName');
    const driverContactElement = document.getElementById('driverContact');
    
    const statuses = [
        { status: 'Dispatched', eta: '20 minutes', driver: 'John Smith', contact: '+1 234-567-8901' },
        { status: 'En Route', eta: '15 minutes', driver: 'John Smith', contact: '+1 234-567-8901' },
        { status: 'Nearby', eta: '5 minutes', driver: 'John Smith', contact: '+1 234-567-8901' },
        { status: 'Arrived', eta: '0 minutes', driver: 'John Smith', contact: '+1 234-567-8901' }
    ];
    
    let currentIndex = 0;
    
    const updateStatus = () => {
        if (currentIndex < statuses.length) {
            const currentStatus = statuses[currentIndex];
            statusElement.textContent = currentStatus.status;
            etaElement.textContent = currentStatus.eta;
            driverNameElement.textContent = currentStatus.driver;
            driverContactElement.textContent = currentStatus.contact;
            
            // Add animation
            statusElement.style.color = '#e74c3c';
            setTimeout(() => {
                statusElement.style.color = '';
            }, 500);
            
            currentIndex++;
        }
    };
    
    // Initial update
    updateStatus();
    
    // Update every 10 seconds
    const statusInterval = setInterval(updateStatus, 10000);
    
    // Store interval ID to clear later if needed
    trackingModal.dataset.statusInterval = statusInterval;
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Validation and Enhancement
function enhanceFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Add real-time validation
            input.addEventListener('blur', () => {
                validateField(input);
            });
            
            input.addEventListener('input', () => {
                clearFieldError(input);
            });
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #e74c3c;
        font-size: 0.875rem;
        margin-top: 5px;
        display: block;
    `;
    
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = '#e74c3c';
}

function clearFieldError(field) {
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    field.style.borderColor = '';
}

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const contactData = {
            name: formData.get('name') || contactForm.querySelector('input[placeholder="Your Name"]').value,
            email: formData.get('email') || contactForm.querySelector('input[placeholder="Your Email"]').value,
            contact: formData.get('contact') || contactForm.querySelector('input[placeholder="Contact Number"]').value,
            message: formData.get('message') || contactForm.querySelector('textarea').value
        };
        
        // Validate required fields
        let isValid = true;
        Object.values(contactData).forEach(value => {
            if (!value.trim()) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Feedback Form Submission
const feedbackForm = document.querySelector('.feedback-form');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(feedbackForm);
        const feedbackData = {
            name: formData.get('feedbackName'),
            email: formData.get('feedbackEmail'),
            rating: formData.get('feedbackService'),
            message: formData.get('feedbackMessage')
        };
        
        // Validate required fields
        let isValid = true;
        Object.values(feedbackData).forEach(value => {
            if (!value.trim()) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = feedbackForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="loading"></span> Submitting...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Thank you for your feedback!', 'success');
            feedbackForm.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
}

// Search and Filter Functionality
function initSearchFilter() {
    // This would be implemented for admin functionality
    // For now, we'll create a placeholder search function
    console.log('Search and filter functionality ready for admin implementation');
}

// GPS Functionality Simulation
function initGPSFunctionality() {
    // This would integrate with actual GPS services
    // For now, we'll simulate GPS coordinates
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                console.log('GPS Coordinates:', {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
                // Store coordinates for emergency requests
                window.userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
            },
            (error) => {
                console.log('GPS Error:', error.message);
                // Use default coordinates or show error message
            }
        );
    }
}

// Real-time Updates Simulation
function initRealTimeUpdates() {
    // Simulate real-time updates for admin dashboard
    setInterval(() => {
        // This would normally fetch from a WebSocket or API
        const activeRequests = Math.floor(Math.random() * 10) + 1;
        const availableAmbulances = Math.floor(Math.random() * 15) + 5;
        
        // Update admin dashboard if it exists
        const adminDashboard = document.querySelector('.admin-dashboard');
        if (adminDashboard) {
            // Update dashboard elements
        }
    }, 30000); // Update every 30 seconds
}

// Emergency Alert System
function initEmergencyAlertSystem() {
    // This would integrate with push notifications and SMS services
    console.log('Emergency alert system initialized');
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    enhanceFormValidation();
    initScrollAnimations();
    initSearchFilter();
    initGPSFunctionality();
    initRealTimeUpdates();
    initEmergencyAlertSystem();
    
    // Add fade-in class to all sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('fade-in');
    });
    
    console.log('Emergency Ambulance Dispatch System initialized successfully!');
});

// Keyboard Navigation Support
document.addEventListener('keydown', (e) => {
    // ESC key to close modals
    if (e.key === 'Escape') {
        if (emergencyModal.style.display === 'block') {
            emergencyModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        if (trackingModal.style.display === 'block') {
            trackingModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
});

// Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Performance Monitoring
window.addEventListener('load', () => {
    // Measure page load performance
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    }
});

// Error Handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Send error to monitoring service
});

// Unhandled Promise Rejection
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    // Send error to monitoring service
});