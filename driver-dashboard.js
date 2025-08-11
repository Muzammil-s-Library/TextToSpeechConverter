// Driver Dashboard JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const currentLocationElement = document.getElementById('currentLocation');
const currentMissionETAElement = document.getElementById('currentMissionETA');
const activityListElement = document.getElementById('activityList');
const currentMissionCardElement = document.getElementById('currentMissionCard');

// Sample Data (In real app, this would come from API)
let currentStatus = 'available';
let currentLocation = 'Downtown Area';
let currentMission = {
    id: 1,
    patientName: 'Alice Brown',
    location: '123 Main Street, Downtown',
    type: 'Cardiac Emergency',
    priority: 'high',
    eta: '8 minutes',
    status: 'en-route'
};

let recentActivity = [
    {
        id: 1,
        type: 'phone',
        message: 'Emergency call received - Downtown Area',
        time: '2 minutes ago',
        icon: 'fas fa-phone'
    },
    {
        id: 2,
        type: 'route',
        message: 'Started route to pickup location',
        time: '5 minutes ago',
        icon: 'fas fa-route'
    },
    {
        id: 3,
        type: 'check',
        message: 'Shift started successfully',
        time: '1 hour ago',
        icon: 'fas fa-check'
    }
];

// GSAP Animations
function initializeAnimations() {
    // Animate page elements on load
    gsap.from('.status-overview .status-card', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out'
    });

    gsap.from('.quick-actions .action-buttons .btn', {
        duration: 0.6,
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        ease: 'back.out(1.7)'
    });

    gsap.from('.recent-activity .activity-item', {
        duration: 0.7,
        x: -30,
        opacity: 0,
        stagger: 0.15,
        ease: 'power2.out'
    });

    gsap.from('.mission-summary .mission-card', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    });
}

// Update Current Status
function updateStatus(newStatus) {
    const statusIndicator = document.querySelector('.status-indicator');
    const statusText = statusIndicator.querySelector('span');
    
    // Remove previous status classes
    statusIndicator.className = 'status-indicator';
    
    // Add new status class and update text
    statusIndicator.classList.add(newStatus);
    statusText.textContent = newStatus.charAt(0).toUpperCase() + newStatus.slice(1).replace('-', ' ');
    
    // Animate status change
    gsap.to(statusIndicator, {
        duration: 0.3,
        scale: 1.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out'
    });
    
    currentStatus = newStatus;
    
    // Add to activity log
    addActivity('status', `Status updated to ${newStatus.replace('-', ' ')}`);
    
    // Show notification
    showNotification(`Status updated to ${newStatus.replace('-', ' ')}`, 'success');
}

// Update Current Location
function updateLocation() {
    // Simulate getting current GPS location
    const newLocation = prompt('Enter current location:');
    if (newLocation && newLocation.trim()) {
        currentLocation = newLocation.trim();
        currentLocationElement.textContent = currentLocation;
        
        // Animate location update
        gsap.to(currentLocationElement, {
            duration: 0.5,
            color: '#28a745',
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
        
        // Add to activity log
        addActivity('location', `Location updated to ${currentLocation}`);
        
        // Show notification
        showNotification('Location updated successfully', 'success');
    }
}

// Start Shift
function startShift() {
    if (currentStatus === 'available') {
        updateStatus('on-duty');
        
        // Animate start shift button
        const startButton = document.querySelector('button[onclick="startShift()"]');
        gsap.to(startButton, {
            duration: 0.3,
            backgroundColor: '#28a745',
            scale: 1.05,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
        
        addActivity('shift', 'Shift started successfully');
        showNotification('Shift started successfully', 'success');
    } else {
        showNotification('Cannot start shift while not available', 'warning');
    }
}

// End Shift
function endShift() {
    if (currentStatus !== 'available') {
        updateStatus('available');
        
        // Animate end shift button
        const endButton = document.querySelector('button[onclick="endShift()"]');
        gsap.to(endButton, {
            duration: 0.3,
            backgroundColor: '#dc3545',
            scale: 1.05,
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
        
        addActivity('shift', 'Shift ended successfully');
        showNotification('Shift ended successfully', 'success');
    } else {
        showNotification('No active shift to end', 'info');
    }
}

// Request Backup
function requestBackup() {
    // Simulate backup request
    showNotification('Backup request sent to dispatch', 'info');
    
    // Animate backup button
    const backupButton = document.querySelector('button[onclick="requestBackup()"]');
    gsap.to(backupButton, {
        duration: 0.3,
        backgroundColor: '#ffc107',
        scale: 1.05,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out'
    });
    
    addActivity('backup', 'Backup requested');
}

// Update Call Status
function updateCallStatus(status, callId) {
    if (status === 'arrived') {
        currentMission.status = 'arrived';
        
        // Animate mission card
        gsap.to(currentMissionCardElement, {
            duration: 0.5,
            backgroundColor: '#d4edda',
            borderColor: '#c3e6cb',
            ease: 'power2.out'
        });
        
        addActivity('call', 'Arrived at emergency scene');
        showNotification('Status updated: Arrived at scene', 'success');
    }
}

// Add Activity to Log
function addActivity(type, message) {
    const newActivity = {
        id: Date.now(),
        type: type,
        message: message,
        time: 'Just now',
        icon: getActivityIcon(type)
    };
    
    recentActivity.unshift(newActivity);
    
    // Keep only last 10 activities
    if (recentActivity.length > 10) {
        recentActivity = recentActivity.slice(0, 10);
    }
    
    // Add new activity to DOM with animation
    const newActivityElement = createActivityElement(newActivity);
    activityListElement.insertBefore(newActivityElement, activityListElement.firstChild);
    
    // Animate new activity
    gsap.from(newActivityElement, {
        duration: 0.5,
        x: -50,
        opacity: 0,
        ease: 'power2.out'
    });
    
    // Update timestamps
    updateActivityTimestamps();
}

// Create Activity Element
function createActivityElement(activity) {
    const activityElement = document.createElement('div');
    activityElement.className = 'activity-item';
    activityElement.innerHTML = `
        <div class="activity-icon">
            <i class="${activity.icon}"></i>
        </div>
        <div class="activity-content">
            <p>${activity.message}</p>
            <span class="activity-time">${activity.time}</span>
        </div>
    `;
    return activityElement;
}

// Get Activity Icon
function getActivityIcon(type) {
    const iconMap = {
        'phone': 'fas fa-phone',
        'route': 'fas fa-route',
        'check': 'fas fa-check',
        'status': 'fas fa-info-circle',
        'location': 'fas fa-map-marker-alt',
        'shift': 'fas fa-clock',
        'backup': 'fas fa-users',
        'call': 'fas fa-ambulance'
    };
    return iconMap[type] || 'fas fa-info-circle';
}

// Update Activity Timestamps
function updateActivityTimestamps() {
    const timeElements = document.querySelectorAll('.activity-time');
    timeElements.forEach((element, index) => {
        if (index === 0) {
            element.textContent = 'Just now';
        } else if (index === 1) {
            element.textContent = '1 minute ago';
        } else if (index === 2) {
            element.textContent = '5 minutes ago';
        } else if (index === 3) {
            element.textContent = '1 hour ago';
        }
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        
        // Animate modal opening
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
        // Animate modal closing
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

// Notification System
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate notification
    gsap.fromTo(notification, {
        x: 300,
        opacity: 0
    }, {
        duration: 0.5,
        x: 0,
        opacity: 1,
        ease: 'power2.out',
        onComplete: () => {
            // Auto-remove after 5 seconds
            setTimeout(() => {
                gsap.to(notification, {
                    duration: 0.3,
                    x: 300,
                    opacity: 0,
                    ease: 'power2.in',
                    onComplete: () => notification.remove()
                });
            }, 5000);
        }
    });
}

// Get Notification Icon
function getNotificationIcon(type) {
    const iconMap = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return iconMap[type] || 'info-circle';
}

// Simulate Real-time Updates
function simulateRealTimeUpdates() {
    // Simulate ETA updates
    setInterval(() => {
        if (currentMission.status === 'en-route') {
            const currentETA = parseInt(currentMission.eta);
            if (currentETA > 1) {
                currentMission.eta = (currentETA - 1) + ' minutes';
                currentMissionETAElement.textContent = currentMission.eta;
                
                // Animate ETA update
                gsap.to(currentMissionETAElement, {
                    duration: 0.3,
                    color: '#ffc107',
                    yoyo: true,
                    repeat: 1,
                    ease: 'power2.out'
                });
            } else if (currentETA === 1) {
                currentMission.eta = 'Arriving now';
                currentMissionETAElement.textContent = currentMission.eta;
                currentMission.status = 'arriving';
                
                // Animate arrival
                gsap.to(currentMissionCardElement, {
                    duration: 0.5,
                    backgroundColor: '#fff3cd',
                    borderColor: '#ffeaa7',
                    ease: 'power2.out'
                });
            }
        }
    }, 60000); // Update every minute
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    simulateRealTimeUpdates();
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style*="display: block"]');
            openModals.forEach(modal => {
                closeModal(modal.id);
            });
        }
    });
});

// Export functions for global access
window.updateStatus = updateStatus;
window.updateLocation = updateLocation;
window.startShift = startShift;
window.endShift = endShift;
window.requestBackup = requestBackup;
window.updateCallStatus = updateCallStatus;
window.openModal = openModal;
window.closeModal = closeModal;