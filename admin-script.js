// Admin Dashboard JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const adminSections = document.querySelectorAll('.admin-section');
const navLinks = document.querySelectorAll('.nav-link');
const addAmbulanceModal = document.getElementById('addAmbulanceModal');
const addDriverModal = document.getElementById('addDriverModal');
const dispatchControlModal = document.getElementById('dispatchControlModal');
const closeButtons = document.querySelectorAll('.close');

// Sample Data (In real app, this would come from API)
let ambulances = [
    { id: 1, type: 'BLS', status: 'Available', location: 'Downtown', driver: 'John Smith' },
    { id: 2, type: 'ALS', status: 'En Route', location: 'North District', driver: 'Sarah Johnson' },
    { id: 3, type: 'Neonatal', status: 'Available', location: 'South District', driver: 'Mike Wilson' }
];

let drivers = [
    { id: 1, name: 'John Smith', experience: '8 years', location: 'Downtown', contact: '+1 234-567-8901', status: 'Available' },
    { id: 2, name: 'Sarah Johnson', experience: '5 years', location: 'North District', contact: '+1 234-567-8902', status: 'On Call' },
    { id: 3, name: 'Mike Wilson', experience: '10 years', location: 'South District', contact: '+1 234-567-8903', status: 'Available' }
];

let emergencyRequests = [
    { id: 1, patient: 'Alice Brown', type: 'Emergency', location: '123 Main St', status: 'Dispatched', ambulance: 'BLS-001', driver: 'John Smith' },
    { id: 2, patient: 'Bob Wilson', type: 'Non-Emergency', location: '456 Oak Ave', status: 'Pending', ambulance: null, driver: null },
    { id: 3, patient: 'Carol Davis', type: 'Emergency', location: '789 Pine Rd', status: 'En Route', ambulance: 'ALS-002', driver: 'Sarah Johnson' }
];

// Navigation Functions
function showSection(sectionId) {
    // Hide all sections
    adminSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Add active class to clicked nav link
    const activeLink = document.querySelector(`[href="#${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Navigation Event Listeners
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        if (sectionId !== 'index.html') {
            showSection(sectionId);
        }
    });
});

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking on X or outside modal
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal');
        if (modal) {
            closeModal(modal.id);
        }
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});

// Dashboard Functions
function updateDashboardStats() {
    const totalAmbulances = ambulances.length;
    const availableAmbulances = ambulances.filter(a => a.status === 'Available').length;
    const activeRequests = emergencyRequests.filter(r => r.status !== 'Completed').length;
    const totalDrivers = drivers.length;
    
    // Update stats display
    document.getElementById('totalAmbulances').textContent = totalAmbulances;
    document.getElementById('availableAmbulances').textContent = availableAmbulances;
    document.getElementById('activeRequests').textContent = activeRequests;
    document.getElementById('totalDrivers').textContent = totalDrivers;
}

function populateRecentActivity() {
    const activityList = document.querySelector('.recent-activity ul');
    if (!activityList) return;
    
    activityList.innerHTML = '';
    
    // Get last 5 activities
    const recentActivities = emergencyRequests
        .filter(r => r.status !== 'Pending')
        .slice(0, 5)
        .map(r => ({
            text: `Ambulance ${r.ambulance || 'TBD'} ${r.status.toLowerCase()} for ${r.patient}`,
            time: new Date().toLocaleTimeString(),
            type: r.type === 'Emergency' ? 'emergency' : 'info'
        }));
    
    recentActivities.forEach(activity => {
        const li = document.createElement('li');
        li.className = `activity-item ${activity.type}`;
        li.innerHTML = `
            <span class="activity-text">${activity.text}</span>
            <span class="activity-time">${activity.time}</span>
        `;
        activityList.appendChild(li);
    });
}

// Ambulance Management Functions
function populateAmbulancesTable() {
    const tbody = document.querySelector('#ambulancesTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    ambulances.forEach(ambulance => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${ambulance.id}</td>
            <td>${ambulance.type}</td>
            <td><span class="status-badge ${ambulance.status.toLowerCase().replace(' ', '-')}">${ambulance.status}</span></td>
            <td>${ambulance.location}</td>
            <td>${ambulance.driver}</td>
            <td>
                <button class="btn btn-small btn-primary" onclick="editAmbulance(${ambulance.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-small btn-danger" onclick="deleteAmbulance(${ambulance.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function addAmbulance(formData) {
    const newAmbulance = {
        id: ambulances.length + 1,
        type: formData.get('type'),
        status: 'Available',
        location: formData.get('location'),
        driver: formData.get('driver')
    };
    
    ambulances.push(newAmbulance);
    populateAmbulancesTable();
    updateDashboardStats();
    
    showNotification('Ambulance added successfully!', 'success');
    closeModal('addAmbulanceModal');
}

function editAmbulance(id) {
    const ambulance = ambulances.find(a => a.id === id);
    if (!ambulance) return;
    
    // Populate edit form (in real app, this would open an edit modal)
    showNotification(`Editing ambulance ${id}`, 'info');
}

function deleteAmbulance(id) {
    if (confirm('Are you sure you want to delete this ambulance?')) {
        ambulances = ambulances.filter(a => a.id !== id);
        populateAmbulancesTable();
        updateDashboardStats();
        showNotification('Ambulance deleted successfully!', 'success');
    }
}

// Driver Management Functions
function populateDriversTable() {
    const tbody = document.querySelector('#driversTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    drivers.forEach(driver => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${driver.id}</td>
            <td>${driver.name}</td>
            <td>${driver.experience}</td>
            <td>${driver.location}</td>
            <td>${driver.contact}</td>
            <td><span class="status-badge ${driver.status.toLowerCase().replace(' ', '-')}">${driver.status}</span></td>
            <td>
                <button class="btn btn-small btn-primary" onclick="editDriver(${driver.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-small btn-danger" onclick="deleteDriver(${driver.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function addDriver(formData) {
    const newDriver = {
        id: drivers.length + 1,
        name: formData.get('name'),
        experience: formData.get('experience'),
        location: formData.get('location'),
        contact: formData.get('contact'),
        status: 'Available'
    };
    
    drivers.push(newDriver);
    populateDriversTable();
    updateDashboardStats();
    
    showNotification('Driver added successfully!', 'success');
    closeModal('addDriverModal');
}

function editDriver(id) {
    const driver = drivers.find(d => d.id === id);
    if (!driver) return;
    
    showNotification(`Editing driver ${id}`, 'info');
}

function deleteDriver(id) {
    if (confirm('Are you sure you want to delete this driver?')) {
        drivers = drivers.filter(d => d.id !== id);
        populateDriversTable();
        updateDashboardStats();
        showNotification('Driver deleted successfully!', 'success');
    }
}

// Emergency Requests Functions
function populateRequestsTable() {
    const tbody = document.querySelector('#requestsTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    emergencyRequests.forEach(request => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${request.id}</td>
            <td>${request.patient}</td>
            <td><span class="type-badge ${request.type.toLowerCase()}">${request.type}</span></td>
            <td>${request.location}</td>
            <td><span class="status-badge ${request.status.toLowerCase().replace(' ', '-')}">${request.status}</span></td>
            <td>${request.ambulance || 'TBD'}</td>
            <td>${request.driver || 'TBD'}</td>
            <td>
                <button class="btn btn-small btn-primary" onclick="dispatchAmbulance(${request.id})" ${request.status !== 'Pending' ? 'disabled' : ''}>
                    <i class="fas fa-paper-plane"></i> Dispatch
                </button>
                <button class="btn btn-small btn-info" onclick="viewRequestDetails(${request.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function dispatchAmbulance(requestId) {
    const request = emergencyRequests.find(r => r.id === requestId);
    if (!request) return;
    
    // Find available ambulance and driver
    const availableAmbulance = ambulances.find(a => a.status === 'Available');
    const availableDriver = drivers.find(d => d.status === 'Available');
    
    if (availableAmbulance && availableDriver) {
        request.ambulance = availableAmbulance.type + '-' + availableAmbulance.id.toString().padStart(3, '0');
        request.driver = availableDriver.name;
        request.status = 'Dispatched';
        
        // Update ambulance and driver status
        availableAmbulance.status = 'En Route';
        availableDriver.status = 'On Call';
        
        populateRequestsTable();
        populateAmbulancesTable();
        populateDriversTable();
        updateDashboardStats();
        
        showNotification(`Ambulance dispatched for request ${requestId}`, 'success');
    } else {
        showNotification('No available ambulance or driver', 'error');
    }
}

function viewRequestDetails(requestId) {
    const request = emergencyRequests.find(r => r.id === requestId);
    if (!request) return;
    
    showNotification(`Viewing details for request ${requestId}`, 'info');
}

// Real-time Monitoring Functions
function updateMonitoringData() {
    // Update ambulance locations (simulated)
    ambulances.forEach(ambulance => {
        if (ambulance.status === 'En Route') {
            // Simulate location updates
            const locations = ['Downtown', 'North District', 'South District', 'East Side', 'West Side'];
            ambulance.location = locations[Math.floor(Math.random() * locations.length)];
        }
    });
    
    // Update monitoring display
    const monitoringGrid = document.querySelector('.monitoring-grid');
    if (monitoringGrid) {
        monitoringGrid.innerHTML = '';
        
        ambulances.forEach(ambulance => {
            const card = document.createElement('div');
            card.className = 'monitoring-card';
            card.innerHTML = `
                <h4>${ambulance.type} - ${ambulance.id}</h4>
                <p><strong>Status:</strong> ${ambulance.status}</p>
                <p><strong>Location:</strong> ${ambulance.location}</p>
                <p><strong>Driver:</strong> ${ambulance.driver}</p>
                <div class="location-indicator">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${ambulance.location}</span>
                </div>
            `;
            monitoringGrid.appendChild(card);
        });
    }
}

// Communication Functions
function sendMessage(formData) {
    const recipient = formData.get('recipient');
    const message = formData.get('message');
    
    // Simulate sending message
    showNotification(`Message sent to ${recipient}`, 'success');
    
    // Add to communication log
    const logContainer = document.querySelector('.communication-log');
    if (logContainer) {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.innerHTML = `
            <div class="log-header">
                <span class="log-time">${new Date().toLocaleTimeString()}</span>
                <span class="log-recipient">To: ${recipient}</span>
            </div>
            <div class="log-message">${message}</div>
        `;
        logContainer.appendChild(logEntry);
    }
}

// Form Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize dashboard
    updateDashboardStats();
    populateRecentActivity();
    
    // Initialize tables
    populateAmbulancesTable();
    populateDriversTable();
    populateRequestsTable();
    
    // Initialize monitoring
    updateMonitoringData();
    
    // Set up real-time updates
    setInterval(() => {
        updateMonitoringData();
        populateRecentActivity();
    }, 5000); // Update every 5 seconds
    
    // Form submissions
    const addAmbulanceForm = document.getElementById('addAmbulanceForm');
    if (addAmbulanceForm) {
        addAmbulanceForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(addAmbulanceForm);
            addAmbulance(formData);
        });
    }
    
    const addDriverForm = document.getElementById('addDriverForm');
    if (addDriverForm) {
        addDriverForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(addDriverForm);
            addDriver(formData);
        });
    }
    
    const messageForm = document.querySelector('.message-form');
    if (messageForm) {
        messageForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(messageForm);
            sendMessage(formData);
            messageForm.reset();
        });
    }
    
    console.log('Admin Dashboard initialized successfully!');
});

// Utility Functions
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span class="notification-message">${message}</span>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Search and Filter Functions
function initSearchFilter() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const tableId = e.target.dataset.table;
            const table = document.getElementById(tableId);
            
            if (table) {
                const rows = table.querySelectorAll('tbody tr');
                
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });
}

// Quick Actions
function quickAction(action) {
    switch (action) {
        case 'addAmbulance':
            openModal('addAmbulanceModal');
            break;
        case 'addDriver':
            openModal('addDriverModal');
            break;
        case 'viewRequests':
            showSection('requests');
            break;
        case 'monitoring':
            showSection('monitoring');
            break;
        default:
            showNotification('Action not implemented yet', 'info');
    }
}

// Export functions for global access
window.showSection = showSection;
window.openModal = openModal;
window.closeModal = closeModal;
window.editAmbulance = editAmbulance;
window.deleteAmbulance = deleteAmbulance;
window.editDriver = editDriver;
window.deleteDriver = deleteDriver;
window.dispatchAmbulance = dispatchAmbulance;
window.viewRequestDetails = viewRequestDetails;
window.quickAction = quickAction;
window.showNotification = showNotification;