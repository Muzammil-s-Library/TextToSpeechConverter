// Driver Navigation JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const recentRoutesList = document.getElementById('recentRoutesList');

// Sample Data (In real app, this would come from API)
let currentRoute = {
    start: 'Downtown Area, Central Station',
    end: '123 Main Street, Downtown',
    distance: '2.3 miles',
    duration: '8 minutes',
    traffic: 'moderate',
    fuel: '85%'
};

let recentRoutes = [
    {
        id: 1,
        start: 'Central Station',
        end: 'City General Hospital',
        distance: '1.8 miles',
        duration: '6 minutes',
        timestamp: '2 hours ago',
        status: 'completed'
    },
    {
        id: 2,
        start: 'City General Hospital',
        end: 'Downtown Medical Center',
        distance: '3.2 miles',
        duration: '12 minutes',
        timestamp: '4 hours ago',
        status: 'completed'
    },
    {
        id: 3,
        start: 'Downtown Medical Center',
        end: 'Central Station',
        distance: '2.1 miles',
        duration: '8 minutes',
        timestamp: '6 hours ago',
        status: 'completed'
    }
];

let routeSteps = [
    {
        step: 1,
        instruction: 'Head north on Main Street',
        distance: '0.3 miles',
        icon: 'fa-arrow-up'
    },
    {
        step: 2,
        instruction: 'Turn right onto Oak Avenue',
        distance: '0.8 miles',
        icon: 'fa-arrow-right'
    },
    {
        step: 3,
        instruction: 'Turn left onto Pine Street',
        distance: '0.6 miles',
        icon: 'fa-arrow-left'
    },
    {
        step: 4,
        instruction: 'Continue straight to destination',
        distance: '0.6 miles',
        icon: 'fa-arrow-up'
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

    // Animate location cards
    gsap.from('.location-card', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Animate route section
    gsap.from('.route-card', {
        duration: 0.7,
        x: -30,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate planning section
    gsap.from('.planning-card', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate traffic section
    gsap.from('.traffic-card', {
        duration: 0.5,
        scale: 0.9,
        opacity: 0,
        ease: 'back.out(1.7)'
    });

    // Animate settings section
    gsap.from('.settings-card', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    });
}

// Update Current Location
function updateCurrentLocation() {
    // Simulate GPS update
    const locations = [
        'Downtown Area, Central Station',
        'Midtown, Service Center',
        'Uptown, Emergency Hub',
        'Suburbs, Response Station'
    ];
    
    const newLocation = locations[Math.floor(Math.random() * locations.length)];
    const locationElement = document.querySelector('.current-location .location-address');
    
    // Animate location change
    gsap.to(locationElement, {
        duration: 0.3,
        opacity: 0,
        onComplete: () => {
            locationElement.textContent = newLocation;
            gsap.to(locationElement, {
                duration: 0.3,
                opacity: 1
            });
        }
    });
    
    showNotification('Location updated successfully', 'success');
}

// Change Destination
function changeDestination() {
    openModal('changeDestinationModal');
}

// Start Navigation
function startNavigation() {
    showNotification('Navigation started! Follow the route directions.', 'success');
    
    // Animate the start button
    const startButton = document.querySelector('.route-actions .btn-success');
    gsap.to(startButton, {
        duration: 0.2,
        scale: 1.1,
        ease: 'back.out(1.7)',
        onComplete: () => {
            gsap.to(startButton, {
                duration: 0.2,
                scale: 1
            });
        }
    });
}

// Recalculate Route
function recalculateRoute() {
    // Simulate route recalculation
    const newDuration = Math.floor(Math.random() * 5) + 6; // 6-10 minutes
    const durationElement = document.querySelector('.route-details .route-item:nth-child(2) span');
    
    gsap.to(durationElement, {
        duration: 0.5,
        textContent: `Duration: ${newDuration} minutes`,
        snap: { textContent: 1 },
        ease: 'power2.out'
    });
    
    showNotification('Route recalculated successfully', 'success');
}

// Refresh Traffic Info
function refreshTrafficInfo() {
    // Simulate traffic refresh
    const trafficStatuses = ['light', 'moderate', 'heavy'];
    const trafficItems = document.querySelectorAll('.traffic-status');
    
    trafficItems.forEach((item, index) => {
        const newStatus = trafficStatuses[Math.floor(Math.random() * trafficStatuses.length)];
        
        gsap.to(item, {
            duration: 0.3,
            opacity: 0,
            onComplete: () => {
                item.className = `traffic-status ${newStatus}`;
                item.textContent = capitalizeFirst(newStatus);
                gsap.to(item, {
                    duration: 0.3,
                    opacity: 1
                });
            }
        });
    });
    
    showNotification('Traffic information refreshed', 'info');
}

// Populate Recent Routes
function populateRecentRoutes() {
    recentRoutesList.innerHTML = '';
    
    recentRoutes.forEach((route, index) => {
        const routeElement = createRouteElement(route);
        recentRoutesList.appendChild(routeElement);
        
        // Animate entrance
        gsap.from(routeElement, {
            duration: 0.4,
            y: 20,
            opacity: 0,
            delay: index * 0.05,
            ease: 'power2.out'
        });
    });
}

// Create Route Element
function createRouteElement(route) {
    const element = document.createElement('div');
    element.className = 'route-item';
    element.innerHTML = `
        <div class="route-header">
            <div class="route-info">
                <h4>${route.start} → ${route.end}</h4>
                <span class="route-meta">${route.distance} • ${route.duration}</span>
            </div>
            <div class="route-status">
                <span class="status-badge ${route.status}">${capitalizeFirst(route.status)}</span>
                <span class="route-time">${route.timestamp}</span>
            </div>
        </div>
        <div class="route-actions">
            <button onclick="viewRouteDetails(${route.id})" class="btn btn-secondary btn-sm">
                <i class="fas fa-eye"></i> View Details
            </button>
            <button onclick="reuseRoute(${route.id})" class="btn btn-primary btn-sm">
                <i class="fas fa-recycle"></i> Reuse
            </button>
        </div>
    `;
    
    return element;
}

// View Route Details
function viewRouteDetails(routeId) {
    const route = recentRoutes.find(r => r.id === routeId);
    if (!route) return;
    
    // Populate modal
    document.getElementById('routeStartLocation').textContent = route.start;
    document.getElementById('routeEndLocation').textContent = route.end;
    document.getElementById('routeDistance').textContent = route.distance;
    document.getElementById('routeDuration').textContent = route.duration;
    
    // Populate route steps
    const stepsList = document.getElementById('routeStepsList');
    stepsList.innerHTML = '';
    
    routeSteps.forEach((step, index) => {
        const stepElement = document.createElement('div');
        stepElement.className = 'route-step';
        stepElement.innerHTML = `
            <div class="step-number">${step.step}</div>
            <div class="step-icon">
                <i class="fas ${step.icon}"></i>
            </div>
            <div class="step-content">
                <div class="step-instruction">${step.instruction}</div>
                <div class="step-distance">${step.distance}</div>
            </div>
        `;
        stepsList.appendChild(stepElement);
        
        // Animate step entrance
        gsap.from(stepElement, {
            duration: 0.3,
            x: -20,
            opacity: 0,
            delay: index * 0.1,
            ease: 'power2.out'
        });
    });
    
    openModal('routeDetailsModal');
}

// Reuse Route
function reuseRoute(routeId) {
    const route = recentRoutes.find(r => r.id === routeId);
    if (!route) return;
    
    // Populate planning form
    document.getElementById('startLocation').value = route.start;
    document.getElementById('endLocation').value = route.end;
    
    // Scroll to planning section
    document.querySelector('.route-planning-section').scrollIntoView({
        behavior: 'smooth'
    });
    
    showNotification('Route details populated in planning form', 'info');
}

// Start Navigation From Modal
function startNavigationFromModal() {
    closeModal('routeDetailsModal');
    startNavigation();
}

// Share Route
function shareRoute() {
    // Simulate sharing
    if (navigator.share) {
        navigator.share({
            title: 'Emergency Route',
            text: `Route from ${currentRoute.start} to ${currentRoute.end}`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const routeText = `Route: ${currentRoute.start} → ${currentRoute.end}\nDistance: ${currentRoute.distance}\nDuration: ${currentRoute.duration}`;
        navigator.clipboard.writeText(routeText);
        showNotification('Route copied to clipboard', 'success');
    }
}

// Clear Route History
function clearRouteHistory() {
    if (confirm('Are you sure you want to clear all route history?')) {
        recentRoutes = [];
        populateRecentRoutes();
        showNotification('Route history cleared', 'success');
    }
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
        // Randomly update traffic conditions
        if (Math.random() < 0.1) {
            refreshTrafficInfo();
        }
        
        // Randomly update ETA
        if (Math.random() < 0.05) {
            const etaElement = document.querySelector('.destination-eta');
            const currentEta = parseInt(etaElement.textContent.match(/\d+/)[0]);
            const newEta = Math.max(1, currentEta + (Math.random() > 0.5 ? 1 : -1));
            
            gsap.to(etaElement, {
                duration: 0.5,
                textContent: `ETA: ${newEta} minutes`,
                snap: { textContent: 1 },
                ease: 'power2.out'
            });
        }
    }, 20000); // Every 20 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    populateRecentRoutes();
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
window.updateCurrentLocation = updateCurrentLocation;
window.changeDestination = changeDestination;
window.startNavigation = startNavigation;
window.recalculateRoute = recalculateRoute;
window.refreshTrafficInfo = refreshTrafficInfo;
window.viewRouteDetails = viewRouteDetails;
window.reuseRoute = reuseRoute;
window.startNavigationFromModal = startNavigationFromModal;
window.shareRoute = shareRoute;
window.clearRouteHistory = clearRouteHistory;
window.openModal = openModal;
window.closeModal = closeModal;