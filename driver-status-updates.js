// Driver Status Updates JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const statusUpdatesList = document.getElementById('statusUpdatesList');
const statusIndicator = document.querySelector('.status-indicator');

// Sample Data (In real app, this would come from API)
let currentStatus = 'available';
let statusUpdates = [
    {
        id: 1,
        type: 'en-route',
        message: 'En route to emergency call at 123 Main Street',
        timestamp: '2 minutes ago',
        location: 'Downtown Area',
        estimatedTime: '8 minutes'
    },
    {
        id: 2,
        type: 'on-scene',
        message: 'Arrived at scene, assessing patient condition',
        timestamp: '15 minutes ago',
        location: '123 Main Street',
        estimatedTime: '5 minutes'
    },
    {
        id: 3,
        type: 'transporting',
        message: 'Patient loaded, transporting to City General Hospital',
        timestamp: '25 minutes ago',
        location: 'En route to hospital',
        estimatedTime: '12 minutes'
    },
    {
        id: 4,
        type: 'at-hospital',
        message: 'Patient transferred to hospital staff',
        timestamp: '40 minutes ago',
        location: 'City General Hospital',
        estimatedTime: '0 minutes'
    },
    {
        id: 5,
        type: 'available',
        message: 'Returned to station, available for next call',
        timestamp: '1 hour ago',
        location: 'Central Station',
        estimatedTime: '0 minutes'
    }
];

// GSAP Animations
function initializeAnimations() {
    // Animate page header
    gsap.from('.page-header', {
        duration: 0.8,
        y: -50,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate status cards
    gsap.from('.status-card', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Animate form section
    gsap.from('.form-card', {
        duration: 0.7,
        x: -30,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate recent updates section
    gsap.from('.recent-updates-section', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate emergency section
    gsap.from('.emergency-card', {
        duration: 0.8,
        scale: 0.9,
        opacity: 0,
        ease: 'back.out(1.7)'
    });
}

// Update Status
function updateStatus(newStatus) {
    currentStatus = newStatus;
    
    // Update status indicator
    statusIndicator.className = `status-indicator ${newStatus}`;
    
    // Update status text
    const statusText = document.querySelector('.current-status .status-content .status-item:first-child span');
    statusText.textContent = `Driver: John Doe (${capitalizeFirst(newStatus)})`;
    
    // Animate status change
    gsap.to(statusIndicator, {
        duration: 0.3,
        scale: 1.2,
        ease: 'back.out(1.7)',
        onComplete: () => {
            gsap.to(statusIndicator, {
                duration: 0.2,
                scale: 1,
                ease: 'power2.out'
            });
        }
    });
    
    // Add status update to list
    const update = {
        id: Date.now(),
        type: newStatus,
        message: `Status changed to ${capitalizeFirst(newStatus)}`,
        timestamp: 'Just now',
        location: 'Current Location',
        estimatedTime: '0 minutes'
    };
    
    statusUpdates.unshift(update);
    populateStatusUpdates();
    
    showNotification(`Status updated to ${capitalizeFirst(newStatus)}`, 'success');
}

// Populate Status Updates
function populateStatusUpdates() {
    statusUpdatesList.innerHTML = '';
    
    statusUpdates.forEach((update, index) => {
        const updateElement = createStatusUpdateElement(update);
        statusUpdatesList.appendChild(updateElement);
        
        // Animate entrance
        gsap.from(updateElement, {
            duration: 0.4,
            y: 20,
            opacity: 0,
            delay: index * 0.05,
            ease: 'power2.out'
        });
    });
}

// Create Status Update Element
function createStatusUpdateElement(update) {
    const element = document.createElement('div');
    element.className = 'status-update-item';
    element.innerHTML = `
        <div class="update-header">
            <div class="update-type">
                <span class="type-badge ${update.type}">${capitalizeFirst(update.type)}</span>
                <span class="update-time">${update.timestamp}</span>
            </div>
            <div class="update-location">
                <i class="fas fa-map-marker-alt"></i>
                <span>${update.location}</span>
            </div>
        </div>
        <div class="update-message">
            <p>${update.message}</p>
        </div>
        <div class="update-footer">
            <span class="estimated-time">
                <i class="fas fa-clock"></i>
                ETA: ${update.estimatedTime}
            </span>
            <div class="update-actions">
                <button onclick="editStatusUpdate(${update.id})" class="btn btn-secondary btn-sm">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button onclick="deleteStatusUpdate(${update.id})" class="btn btn-danger btn-sm">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
    
    return element;
}

// Edit Status Update
function editStatusUpdate(updateId) {
    const update = statusUpdates.find(u => u.id === updateId);
    if (!update) return;
    
    // Populate form with current values
    document.getElementById('statusType').value = update.type;
    document.getElementById('statusMessage').value = update.message;
    document.getElementById('estimatedTime').value = update.estimatedTime.replace(' minutes', '');
    document.getElementById('location').value = update.location;
    
    // Scroll to form
    document.querySelector('.status-update-form-section').scrollIntoView({
        behavior: 'smooth'
    });
    
    showNotification('Form populated with update details', 'info');
}

// Delete Status Update
function deleteStatusUpdate(updateId) {
    if (confirm('Are you sure you want to delete this status update?')) {
        statusUpdates = statusUpdates.filter(u => u.id !== updateId);
        populateStatusUpdates();
        showNotification('Status update deleted', 'success');
    }
}

// Refresh Status Updates
function refreshStatusUpdates() {
    // Simulate refresh
    gsap.to('.section-header button', {
        duration: 0.3,
        rotation: 360,
        ease: 'power2.out'
    });
    
    // Simulate new data
    setTimeout(() => {
        const newUpdate = {
            id: Date.now(),
            type: 'available',
            message: 'Status refreshed, all systems operational',
            timestamp: 'Just now',
            location: 'Current Location',
            estimatedTime: '0 minutes'
        };
        
        statusUpdates.unshift(newUpdate);
        populateStatusUpdates();
        showNotification('Status updates refreshed', 'success');
    }, 500);
}

// Open Emergency Modal
function openEmergencyModal(type) {
    let modalId;
    switch (type) {
        case 'backup':
            modalId = 'emergencyBackupModal';
            break;
        case 'medical':
            modalId = 'medicalEmergencyModal';
            break;
        case 'vehicle':
            modalId = 'vehicleIssueModal';
            break;
        default:
            return;
    }
    
    openModal(modalId);
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.style.display = 'block';
    
    gsap.fromTo(modal, 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.7)' }
    );
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    
    gsap.to(modal, {
        opacity: 0,
        scale: 0.8,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: () => {
            modal.style.display = 'none';
        }
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    gsap.fromTo(notification, 
        { x: 300, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }
    );
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        gsap.to(notification, {
            x: 300,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}

// Get Notification Icon
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Utility Functions
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Simulate Real-time Updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update location
        if (Math.random() < 0.05) {
            const locations = ['Downtown Area', 'Midtown', 'Uptown', 'Suburbs', 'Highway'];
            const newLocation = locations[Math.floor(Math.random() * locations.length)];
            
            const locationElement = document.querySelector('.current-status .status-content .status-item:nth-child(3) span');
            locationElement.textContent = `Location: ${newLocation}`;
            
            showNotification(`Location updated to ${newLocation}`, 'info');
        }
    }, 15000); // Every 15 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    populateStatusUpdates();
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
window.editStatusUpdate = editStatusUpdate;
window.deleteStatusUpdate = deleteStatusUpdate;
window.refreshStatusUpdates = refreshStatusUpdates;
window.openEmergencyModal = openEmergencyModal;
window.openModal = openModal;
window.closeModal = closeModal;