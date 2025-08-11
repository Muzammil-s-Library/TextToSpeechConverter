// Admin Dashboard JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const totalAmbulancesElement = document.getElementById('totalAmbulances');
const availableAmbulancesElement = document.getElementById('availableAmbulances');
const activeRequestsElement = document.getElementById('activeRequests');
const totalDriversElement = document.getElementById('totalDrivers');
const activityList = document.getElementById('activityList');

// Sample Data (In real app, this would come from API)
let dashboardStats = {
    totalAmbulances: 12,
    availableAmbulances: 8,
    activeRequests: 3,
    totalDrivers: 15
};

let recentActivity = [
    { type: 'ambulance', action: 'Added new ambulance #A-015', time: '2 minutes ago', icon: 'fas fa-ambulance' },
    { type: 'driver', action: 'Driver Sarah Johnson assigned to call #ER-2024-001', time: '5 minutes ago', icon: 'fas fa-user-tie' },
    { type: 'request', action: 'New emergency request received from Downtown Medical Center', time: '8 minutes ago', icon: 'fas fa-phone' },
    { type: 'dispatch', action: 'Ambulance #A-012 dispatched to cardiac emergency', time: '12 minutes ago', icon: 'fas fa-route' },
    { type: 'status', action: 'Ambulance #A-008 arrived at scene', time: '15 minutes ago', icon: 'fas fa-check-circle' }
];

// GSAP Animations
function initializeAnimations() {
    // Animate dashboard header
    gsap.from('.dashboard-header', {
        duration: 1,
        y: -50,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate stat cards
    gsap.from('.stat-card', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 0.3
    });

    // Animate quick actions
    gsap.from('.quick-actions', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.6
    });

    // Animate recent activity
    gsap.from('.recent-activity', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.9
    });
}

// Update Dashboard Statistics
function updateDashboardStats() {
    if (totalAmbulancesElement) {
        gsap.to(totalAmbulancesElement, {
            duration: 0.5,
            textContent: dashboardStats.totalAmbulances,
            snap: { textContent: 1 }
        });
    }
    
    if (availableAmbulancesElement) {
        gsap.to(availableAmbulancesElement, {
            duration: 0.5,
            textContent: dashboardStats.availableAmbulances,
            snap: { textContent: 1 }
        });
    }
    
    if (activeRequestsElement) {
        gsap.to(activeRequestsElement, {
            duration: 0.5,
            textContent: dashboardStats.activeRequests,
            snap: { textContent: 1 }
        });
    }
    
    if (totalDriversElement) {
        gsap.to(totalDriversElement, {
            duration: 0.5,
            textContent: dashboardStats.totalDrivers,
            snap: { textContent: 1 }
        });
    }
}

// Populate Recent Activity
function populateRecentActivity() {
    if (!activityList) return;
    
    activityList.innerHTML = '';
    
    recentActivity.forEach((activity, index) => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.style.opacity = '0';
        activityItem.style.transform = 'translateX(-20px)';
        
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <p class="activity-text">${activity.action}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        `;
        
        activityList.appendChild(activityItem);
        
        // Animate each activity item
        gsap.to(activityItem, {
            duration: 0.5,
            opacity: 1,
            x: 0,
            ease: 'power2.out',
            delay: 1.2 + (index * 0.1)
        });
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        gsap.fromTo(modal.querySelector('.modal-content'), {
            scale: 0.8,
            opacity: 0
        }, {
            duration: 0.3,
            scale: 1,
            opacity: 1,
            ease: 'back.out(1.7)'
        });
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        gsap.to(modal.querySelector('.modal-content'), {
            duration: 0.2,
            scale: 0.8,
            opacity: 0,
            ease: 'power2.in',
            onComplete: () => {
                modal.style.display = 'none';
            }
        });
    }
}

// Dispatch Emergency Function
function dispatchEmergency() {
    const emergencyType = document.getElementById('emergencyType').value;
    const priorityLevel = document.getElementById('priorityLevel').value;
    const location = document.getElementById('location').value;
    const description = document.getElementById('description').value;
    
    if (!emergencyType || !priorityLevel || !location) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate dispatch
    showNotification('Emergency dispatched successfully!', 'success');
    
    // Add to recent activity
    const newActivity = {
        type: 'dispatch',
        action: `Emergency dispatched: ${emergencyType} - ${priorityLevel} priority`,
        time: 'Just now',
        icon: 'fas fa-route'
    };
    
    recentActivity.unshift(newActivity);
    if (recentActivity.length > 5) {
        recentActivity.pop();
    }
    
    // Update activity display
    populateRecentActivity();
    
    // Close modal
    closeModal('dispatchControlModal');
    
    // Clear form
    document.getElementById('emergencyType').value = '';
    document.getElementById('priorityLevel').value = 'Medium';
    document.getElementById('location').value = '';
    document.getElementById('description').value = '';
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Position notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    
    // Animate in
    gsap.to(notification, {
        duration: 0.5,
        opacity: 1,
        x: 0,
        ease: 'power2.out'
    });
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        gsap.to(notification, {
            duration: 0.5,
            opacity: 0,
            x: 100,
            ease: 'power2.in',
            onComplete: () => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }
        });
    }, 3000);
}

// Simulate Real-time Updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update stats
        if (Math.random() > 0.7) {
            dashboardStats.activeRequests = Math.max(0, dashboardStats.activeRequests + (Math.random() > 0.5 ? 1 : -1));
            updateDashboardStats();
        }
        
        // Add random activity
        if (Math.random() > 0.8) {
            const activities = [
                { type: 'status', action: 'Ambulance location updated', time: 'Just now', icon: 'fas fa-map-marker-alt' },
                { type: 'request', action: 'Emergency call completed', time: 'Just now', icon: 'fas fa-check' },
                { type: 'driver', action: 'Driver shift change', time: 'Just now', icon: 'fas fa-clock' }
            ];
            
            const randomActivity = activities[Math.floor(Math.random() * activities.length)];
            recentActivity.unshift(randomActivity);
            if (recentActivity.length > 5) {
                recentActivity.pop();
            }
            populateRecentActivity();
        }
    }, 10000); // Update every 10 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    updateDashboardStats();
    populateRecentActivity();
    simulateRealTimeUpdates();
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style*="block"]');
            openModals.forEach(modal => {
                closeModal(modal.id);
            });
        }
    });
});

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.dispatchEmergency = dispatchEmergency;