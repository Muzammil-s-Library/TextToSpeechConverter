// Admin Live Monitoring JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const activeConnectionsElement = document.getElementById('activeConnections');
const activeMissionsElement = document.getElementById('activeMissions');
const alertsElement = document.getElementById('alerts');
const lastUpdateElement = document.getElementById('lastUpdate');
const fleetGrid = document.getElementById('fleetGrid');
const alertsContainer = document.getElementById('alertsContainer');
const refreshIntervalSelect = document.getElementById('refreshInterval');

// Performance Metrics Elements
const avgResponseTimeElement = document.getElementById('avgResponseTime');
const missionSuccessRateElement = document.getElementById('missionSuccessRate');
const fuelEfficiencyElement = document.getElementById('fuelEfficiency');
const driverPerformanceElement = document.getElementById('driverPerformance');

// Sample Data (In real app, this would come from API)
let fleetData = [
    {
        id: 'A-008',
        type: 'ALS',
        status: 'On Mission',
        location: '123 Main St, Downtown',
        driver: 'Sarah Johnson',
        mission: 'ER-2024-001',
        eta: '5 min',
        fuel: 85,
        speed: 45,
        coordinates: { lat: 40.7128, lng: -74.0060 },
        lastUpdate: '2024-01-15 14:35:00',
        alerts: []
    },
    {
        id: 'A-012',
        type: 'ALS',
        status: 'On Mission',
        location: '456 Oak Ave, Westside',
        driver: 'Mike Wilson',
        mission: 'ER-2024-002',
        eta: '12 min',
        fuel: 72,
        speed: 38,
        coordinates: { lat: 40.7589, lng: -73.9851 },
        lastUpdate: '2024-01-15 14:34:00',
        alerts: ['Low Fuel Warning']
    },
    {
        id: 'A-015',
        type: 'BLS',
        status: 'Available',
        location: 'Central Station',
        driver: 'Emily Brown',
        mission: '',
        eta: '',
        fuel: 95,
        speed: 0,
        coordinates: { lat: 40.7505, lng: -73.9934 },
        lastUpdate: '2024-01-15 14:35:00',
        alerts: []
    },
    {
        id: 'A-010',
        type: 'BLS',
        status: 'Maintenance',
        location: 'Maintenance Bay',
        driver: 'Unassigned',
        mission: '',
        eta: '',
        fuel: 0,
        speed: 0,
        coordinates: { lat: 40.7505, lng: -73.9934 },
        lastUpdate: '2024-01-15 14:30:00',
        alerts: ['Maintenance Required', 'Engine Warning']
    }
];

let activeAlerts = [
    {
        id: 'ALT-001',
        type: 'warning',
        title: 'Low Fuel Warning',
        message: 'Ambulance A-012 fuel level below 25%',
        timestamp: '2024-01-15 14:34:00',
        ambulanceId: 'A-012',
        priority: 'medium'
    },
    {
        id: 'ALT-002',
        type: 'error',
        title: 'Maintenance Required',
        message: 'Ambulance A-010 requires immediate maintenance',
        timestamp: '2024-01-15 14:30:00',
        ambulanceId: 'A-010',
        priority: 'high'
    },
    {
        id: 'ALT-003',
        type: 'info',
        title: 'GPS Signal Weak',
        message: 'Ambulance A-008 experiencing GPS interference',
        timestamp: '2024-01-15 14:32:00',
        ambulanceId: 'A-008',
        priority: 'low'
    }
];

let performanceMetrics = {
    avgResponseTime: 8.5,
    missionSuccessRate: 94.2,
    fuelEfficiency: 12.8,
    driverPerformance: 8.7
};

let refreshTimer = null;
let lastUpdateTime = new Date();

// GSAP Animations
function initializeAnimations() {
    // Animate page header
    gsap.from('.page-header', {
        duration: 1,
        y: -50,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate monitoring controls
    gsap.from('.monitoring-controls', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.3
    });

    // Animate status overview cards
    gsap.from('.live-status-overview .status-card', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 0.6
    });

    // Animate fleet monitoring section
    gsap.from('.fleet-monitoring', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.9
    });

    // Animate alerts section
    gsap.from('.real-time-alerts', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 1.2
    });

    // Animate performance metrics
    gsap.from('.performance-metrics .metric-card', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 1.5
    });
}

// Update Live Status Overview
function updateLiveStatus() {
    const activeConnections = fleetData.filter(vehicle => vehicle.status !== 'Offline').length;
    const activeMissions = fleetData.filter(vehicle => vehicle.status === 'On Mission').length;
    const alertCount = activeAlerts.length;
    
    if (activeConnectionsElement) {
        gsap.to(activeConnectionsElement, {
            duration: 0.5,
            textContent: activeConnections,
            snap: { textContent: 1 }
        });
    }
    
    if (activeMissionsElement) {
        gsap.to(activeMissionsElement, {
            duration: 0.5,
            textContent: activeMissions,
            snap: { textContent: 1 }
        });
    }
    
    if (alertsElement) {
        gsap.to(alertsElement, {
            duration: 0.5,
            textContent: alertCount,
            snap: { textContent: 1 }
        });
    }
    
    if (lastUpdateElement) {
        const timeString = lastUpdateTime.toLocaleTimeString();
        gsap.to(lastUpdateElement, {
            duration: 0.5,
            textContent: timeString,
            snap: { textContent: 1 }
        });
    }
}

// Populate Fleet Grid
function populateFleetGrid() {
    if (!fleetGrid) return;
    
    fleetGrid.innerHTML = '';
    
    fleetData.forEach((vehicle, index) => {
        const vehicleCard = document.createElement('div');
        vehicleCard.className = 'fleet-card';
        vehicleCard.style.opacity = '0';
        vehicleCard.style.transform = 'translateY(20px)';
        
        const statusClass = vehicle.status.toLowerCase().replace(' ', '-');
        const alertCount = vehicle.alerts.length;
        
        vehicleCard.innerHTML = `
            <div class="fleet-card-header">
                <h3>${vehicle.id}</h3>
                <span class="status-badge status-${statusClass}">${vehicle.status}</span>
            </div>
            <div class="fleet-card-body">
                <div class="fleet-info">
                    <p><strong>Type:</strong> ${vehicle.type}</p>
                    <p><strong>Driver:</strong> ${vehicle.driver}</p>
                    <p><strong>Location:</strong> ${vehicle.location}</p>
                    ${vehicle.mission ? `<p><strong>Mission:</strong> ${vehicle.mission}</p>` : ''}
                    ${vehicle.eta ? `<p><strong>ETA:</strong> ${vehicle.eta}</p>` : ''}
                </div>
                <div class="fleet-metrics">
                    <div class="metric">
                        <span class="metric-label">Fuel</span>
                        <div class="fuel-bar">
                            <div class="fuel-level" style="width: ${vehicle.fuel}%"></div>
                        </div>
                        <span class="metric-value">${vehicle.fuel}%</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Speed</span>
                        <span class="metric-value">${vehicle.speed} mph</span>
                    </div>
                </div>
                ${alertCount > 0 ? `
                    <div class="fleet-alerts">
                        <span class="alert-indicator">${alertCount} Alert${alertCount > 1 ? 's' : ''}</span>
                    </div>
                ` : ''}
            </div>
            <div class="fleet-card-actions">
                <button class="btn btn-sm btn-info" onclick="viewAmbulanceDetails('${vehicle.id}')" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-warning" onclick="sendMessage('${vehicle.id}')" title="Send Message">
                    <i class="fas fa-comment"></i>
                </button>
            </div>
        `;
        
        fleetGrid.appendChild(vehicleCard);
        
        // Animate card appearance
        gsap.to(vehicleCard, {
            duration: 0.5,
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            delay: 1.8 + (index * 0.1)
        });
    });
}

// Populate Alerts Container
function populateAlerts() {
    if (!alertsContainer) return;
    
    alertsContainer.innerHTML = '';
    
    activeAlerts.forEach((alert, index) => {
        const alertElement = document.createElement('div');
        alertElement.className = `alert-item alert-${alert.type}`;
        alertElement.style.opacity = '0';
        alertElement.style.transform = 'translateX(-20px)';
        
        alertElement.innerHTML = `
            <div class="alert-header">
                <span class="alert-type">${alert.title}</span>
                <span class="alert-time">${formatTimestamp(alert.timestamp)}</span>
            </div>
            <div class="alert-message">${alert.message}</div>
            <div class="alert-footer">
                <span class="ambulance-id">${alert.ambulanceId}</span>
                <span class="priority-badge priority-${alert.priority}">${alert.priority}</span>
            </div>
            <button class="btn btn-sm btn-info" onclick="viewAlertDetails('${alert.id}')" title="View Details">
                <i class="fas fa-eye"></i>
            </button>
        `;
        
        alertsContainer.appendChild(alertElement);
        
        // Animate alert appearance
        gsap.to(alertElement, {
            duration: 0.5,
            opacity: 1,
            x: 0,
            ease: 'power2.out',
            delay: 2.1 + (index * 0.1)
        });
    });
}

// Update Performance Metrics
function updatePerformanceMetrics() {
    if (avgResponseTimeElement) {
        gsap.to(avgResponseTimeElement, {
            duration: 0.5,
            textContent: performanceMetrics.avgResponseTime,
            snap: { textContent: 0.1 }
        });
    }
    
    if (missionSuccessRateElement) {
        gsap.to(missionSuccessRateElement, {
            duration: 0.5,
            textContent: performanceMetrics.missionSuccessRate,
            snap: { textContent: 0.1 }
        });
    }
    
    if (fuelEfficiencyElement) {
        gsap.to(fuelEfficiencyElement, {
            duration: 0.5,
            textContent: performanceMetrics.fuelEfficiency,
            snap: { textContent: 0.1 }
        });
    }
    
    if (driverPerformanceElement) {
        gsap.to(driverPerformanceElement, {
            duration: 0.5,
            textContent: performanceMetrics.driverPerformance,
            snap: { textContent: 0.1 }
        });
    }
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

// View Functions
function viewAmbulanceDetails(ambulanceId) {
    const vehicle = fleetData.find(v => v.id === ambulanceId);
    if (!vehicle) return;
    
    const detailsContent = document.getElementById('ambulanceDetailsContent');
    if (detailsContent) {
        detailsContent.innerHTML = `
            <div class="ambulance-details">
                <div class="detail-section">
                    <h4>Vehicle Information</h4>
                    <div class="detail-row">
                        <strong>ID:</strong> ${vehicle.id}
                    </div>
                    <div class="detail-row">
                        <strong>Type:</strong> ${vehicle.type}
                    </div>
                    <div class="detail-row">
                        <strong>Status:</strong> <span class="status-badge status-${vehicle.status.toLowerCase().replace(' ', '-')}">${vehicle.status}</span>
                    </div>
                    <div class="detail-row">
                        <strong>Location:</strong> ${vehicle.location}
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4>Mission Details</h4>
                    <div class="detail-row">
                        <strong>Driver:</strong> ${vehicle.driver}
                    </div>
                    <div class="detail-row">
                        <strong>Mission:</strong> ${vehicle.mission || 'None'}
                    </div>
                    <div class="detail-row">
                        <strong>ETA:</strong> ${vehicle.eta || 'N/A'}
                    </div>
                </div>
                
                <div class="detail-section">
                    <h4>Vehicle Metrics</h4>
                    <div class="detail-row">
                        <strong>Fuel Level:</strong> ${vehicle.fuel}%
                    </div>
                    <div class="detail-row">
                        <strong>Current Speed:</strong> ${vehicle.speed} mph
                    </div>
                    <div class="detail-row">
                        <strong>Last Update:</strong> ${vehicle.lastUpdate}
                    </div>
                </div>
                
                ${vehicle.alerts.length > 0 ? `
                    <div class="detail-section">
                        <h4>Active Alerts</h4>
                        ${vehicle.alerts.map(alert => `
                            <div class="alert-item alert-warning">
                                <i class="fas fa-exclamation-triangle"></i>
                                ${alert}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    openModal('ambulanceDetailsModal');
}

function viewAlertDetails(alertId) {
    const alert = activeAlerts.find(a => a.id === alertId);
    if (!alert) return;
    
    const detailsContent = document.getElementById('alertDetailsContent');
    if (detailsContent) {
        detailsContent.innerHTML = `
            <div class="alert-details">
                <div class="detail-row">
                    <strong>Alert ID:</strong> ${alert.id}
                </div>
                <div class="detail-row">
                    <strong>Type:</strong> <span class="alert-type-${alert.type}">${alert.title}</span>
                </div>
                <div class="detail-row">
                    <strong>Message:</strong> ${alert.message}
                </div>
                <div class="detail-row">
                    <strong>Ambulance:</strong> ${alert.ambulanceId}
                </div>
                <div class="detail-row">
                    <strong>Priority:</strong> <span class="priority-badge priority-${alert.priority}">${alert.priority}</span>
                </div>
                <div class="detail-row">
                    <strong>Timestamp:</strong> ${alert.timestamp}
                </div>
            </div>
        `;
    }
    
    openModal('alertDetailsModal');
}

// Control Functions
function refreshAllData() {
    // Simulate data refresh
    lastUpdateTime = new Date();
    
    // Update fleet data with simulated changes
    fleetData.forEach(vehicle => {
        if (vehicle.status === 'On Mission') {
            // Simulate movement
            vehicle.coordinates.lat += (Math.random() - 0.5) * 0.001;
            vehicle.coordinates.lng += (Math.random() - 0.5) * 0.001;
            
            // Simulate fuel consumption
            if (vehicle.fuel > 0) {
                vehicle.fuel = Math.max(0, vehicle.fuel - Math.random() * 2);
            }
            
            // Simulate speed changes
            vehicle.speed = Math.max(0, Math.min(60, vehicle.speed + (Math.random() - 0.5) * 10));
            
            // Update ETA
            if (vehicle.eta && vehicle.eta !== 'Arrived') {
                const currentEta = parseInt(vehicle.eta);
                if (currentEta > 1) {
                    vehicle.eta = `${currentEta - 1} min`;
                } else {
                    vehicle.eta = 'Arrived';
                }
            }
        }
        
        vehicle.lastUpdate = new Date().toLocaleString();
    });
    
    // Update display
    updateLiveStatus();
    populateFleetGrid();
    populateAlerts();
    updatePerformanceMetrics();
    
    showNotification('Data refreshed successfully', 'success');
}

function exportMonitoringData() {
    const data = {
        fleetData,
        activeAlerts,
        performanceMetrics,
        exportTime: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `monitoring-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Monitoring data exported successfully', 'success');
}

function sendMessage(ambulanceId) {
    // Placeholder for messaging functionality
    showNotification(`Message sent to ${ambulanceId}`, 'info');
}

// Utility Functions
function formatTimestamp(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)} hours ago`;
    return date.toLocaleDateString();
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

// Auto-refresh functionality
function startAutoRefresh() {
    const interval = parseInt(refreshIntervalSelect.value);
    if (refreshTimer) {
        clearInterval(refreshTimer);
    }
    
    refreshTimer = setInterval(() => {
        refreshAllData();
    }, interval);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    updateLiveStatus();
    populateFleetGrid();
    populateAlerts();
    updatePerformanceMetrics();
    startAutoRefresh();
    
    // Refresh interval change handler
    if (refreshIntervalSelect) {
        refreshIntervalSelect.addEventListener('change', startAutoRefresh);
    }
    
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
window.viewAmbulanceDetails = viewAmbulanceDetails;
window.viewAlertDetails = viewAlertDetails;
window.refreshAllData = refreshAllData;
window.exportMonitoringData = exportMonitoringData;
window.sendMessage = sendMessage;