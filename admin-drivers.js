// Admin Drivers JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const addDriverModal = document.getElementById('addDriverModal');
const editDriverModal = document.getElementById('editDriverModal');
const closeButtons = document.querySelectorAll('.close');
const driversTableBody = document.getElementById('driversTableBody');
const driverSearch = document.getElementById('driverSearch');
const driverStatusFilter = document.getElementById('driverStatusFilter');
const driverExperienceFilter = document.getElementById('driverExperienceFilter');

// Sample Data (In real app, this would come from API)
let drivers = [
    { 
        id: 1, 
        name: 'John Smith', 
        experience: '8 years', 
        location: 'Downtown', 
        contact: '+1 234-567-8901',
        email: 'john.smith@ambulance.com',
        license: 'DL-123456',
        status: 'Available',
        currentAssignment: 'BLS-001'
    },
    { 
        id: 2, 
        name: 'Sarah Johnson', 
        experience: '5 years', 
        location: 'North District', 
        contact: '+1 234-567-8902',
        email: 'sarah.johnson@ambulance.com',
        license: 'DL-123457',
        status: 'On Call',
        currentAssignment: 'ALS-002'
    },
    { 
        id: 3, 
        name: 'Mike Wilson', 
        experience: '10 years', 
        location: 'South District', 
        contact: '+1 234-567-8903',
        email: 'mike.wilson@ambulance.com',
        license: 'DL-123458',
        status: 'Available',
        currentAssignment: 'Neonatal-003'
    },
    { 
        id: 4, 
        name: 'Lisa Chen', 
        experience: '3 years', 
        location: 'East District', 
        contact: '+1 234-567-8904',
        email: 'lisa.chen@ambulance.com',
        license: 'DL-123459',
        status: 'On Duty',
        currentAssignment: 'ALS-004'
    },
    { 
        id: 5, 
        name: 'David Rodriguez', 
        experience: '7 years', 
        location: 'West District', 
        contact: '+1 234-567-8905',
        email: 'david.rodriguez@ambulance.com',
        license: 'DL-123460',
        status: 'Transporting',
        currentAssignment: 'BLS-005'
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

    // Animate search filter section
    gsap.from('.search-filter-section', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        delay: 0.2,
        ease: 'power2.out'
    });

    // Animate table rows
    gsap.from('.data-table tbody tr', {
        duration: 0.5,
        x: -100,
        opacity: 0,
        stagger: 0.1,
        delay: 0.4,
        ease: 'power2.out'
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        
        // GSAP animation for modal
        gsap.fromTo(modal.querySelector('.modal-content'), 
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
        );
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        // GSAP animation for closing modal
        gsap.to(modal.querySelector('.modal-content'), {
            scale: 0.8,
            opacity: 0,
            duration: 0.2,
            ease: 'power2.in',
            onComplete: () => {
                modal.style.display = 'none';
            }
        });
    }
}

// Table Population
function populateDriversTable() {
    if (!driversTableBody) return;
    
    driversTableBody.innerHTML = '';
    
    drivers.forEach(driver => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${driver.id}</td>
            <td>
                <div class="driver-info">
                    <strong>${driver.name}</strong>
                    <small>${driver.email}</small>
                </div>
            </td>
            <td><span class="badge badge-info">${driver.experience}</span></td>
            <td>${driver.location}</td>
            <td>${driver.contact}</td>
            <td><span class="status-badge status-${driver.status.toLowerCase().replace(' ', '-')}">${driver.status}</span></td>
            <td>${driver.currentAssignment || 'Unassigned'}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="editDriver(${driver.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteDriver(${driver.id})">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="btn btn-sm btn-warning" onclick="viewDriverSchedule(${driver.id})">
                    <i class="fas fa-calendar"></i>
                </button>
            </td>
        `;
        
        driversTableBody.appendChild(row);
    });
    
    // Animate new rows
    gsap.from('.data-table tbody tr', {
        duration: 0.5,
        x: -100,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
}

// Search and Filter Functions
function filterDrivers() {
    const searchTerm = driverSearch.value.toLowerCase();
    const statusFilter = driverStatusFilter.value;
    const experienceFilter = driverExperienceFilter.value;
    
    const filtered = drivers.filter(driver => {
        const matchesSearch = driver.name.toLowerCase().includes(searchTerm) ||
                            driver.email.toLowerCase().includes(searchTerm) ||
                            driver.location.toLowerCase().includes(searchTerm) ||
                            driver.id.toString().includes(searchTerm);
        const matchesStatus = !statusFilter || driver.status === statusFilter;
        const matchesExperience = !experienceFilter || matchesExperienceRange(driver.experience, experienceFilter);
        
        return matchesSearch && matchesStatus && matchesExperience;
    });
    
    displayFilteredDrivers(filtered);
}

function matchesExperienceRange(experience, filter) {
    const years = parseInt(experience);
    switch(filter) {
        case '0-2': return years >= 0 && years <= 2;
        case '3-5': return years >= 3 && years <= 5;
        case '6-10': return years >= 6 && years <= 10;
        case '10+': return years > 10;
        default: return true;
    }
}

function displayFilteredDrivers(filteredDrivers) {
    if (!driversTableBody) return;
    
    driversTableBody.innerHTML = '';
    
    filteredDrivers.forEach(driver => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${driver.id}</td>
            <td>
                <div class="driver-info">
                    <strong>${driver.name}</strong>
                    <small>${driver.email}</small>
                </div>
            </td>
            <td><span class="badge badge-info">${driver.experience}</span></td>
            <td>${driver.location}</td>
            <td>${driver.contact}</td>
            <td><span class="status-badge status-${driver.status.toLowerCase().replace(' ', '-')}">${driver.status}</span></td>
            <td>${driver.currentAssignment || 'Unassigned'}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="editDriver(${driver.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteDriver(${driver.id})">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="btn btn-sm btn-warning" onclick="viewDriverSchedule(${driver.id})">
                    <i class="fas fa-calendar"></i>
                </button>
            </td>
        `;
        
        driversTableBody.appendChild(row);
    });
    
    // Animate filtered rows
    gsap.from('.data-table tbody tr', {
        duration: 0.3,
        y: 20,
        opacity: 0,
        stagger: 0.05,
        ease: 'power2.out'
    });
}

// CRUD Operations
function editDriver(driverId) {
    const driver = drivers.find(d => d.id === driverId);
    if (!driver) return;
    
    // Populate edit form
    document.getElementById('editDriverId').value = driver.id;
    document.getElementById('editDriverName').value = driver.name;
    document.getElementById('editDriverExperience').value = driver.experience;
    document.getElementById('editDriverLocation').value = driver.location;
    document.getElementById('editDriverContact').value = driver.contact;
    document.getElementById('editDriverEmail').value = driver.email;
    document.getElementById('editDriverLicense').value = driver.license;
    document.getElementById('editDriverStatus').value = driver.status;
    
    openModal('editDriverModal');
}

function deleteDriver(driverId) {
    if (confirm('Are you sure you want to delete this driver?')) {
        // In real app, this would be an API call
        drivers = drivers.filter(d => d.id !== driverId);
        
        // Animate row removal
        const row = document.querySelector(`tr[data-id="${driverId}"]`);
        if (row) {
            gsap.to(row, {
                x: 100,
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    populateDriversTable();
                }
            });
        } else {
            populateDriversTable();
        }
        
        showNotification('Driver deleted successfully', 'success');
    }
}

function viewDriverSchedule(driverId) {
    // In real app, this would open a schedule modal or navigate to schedule page
    showNotification('Driver schedule feature coming soon', 'info');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // GSAP animation for notification
    gsap.fromTo(notification,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }
    );
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        gsap.to(notification, {
            y: -100,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations
    initializeAnimations();
    
    // Populate table
    populateDriversTable();
    
    // Set up search and filter
    if (driverSearch) {
        driverSearch.addEventListener('input', filterDrivers);
    }
    
    if (driverStatusFilter) {
        driverStatusFilter.addEventListener('change', filterDrivers);
    }
    
    if (driverExperienceFilter) {
        driverExperienceFilter.addEventListener('change', filterDrivers);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            const modalId = event.target.id;
            closeModal(modalId);
        }
    });
    
    // Close modal with escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            const openModal = document.querySelector('.modal[style*="display: block"]');
            if (openModal) {
                closeModal(openModal.id);
            }
        }
    });
    
    console.log('Admin Drivers page initialized successfully!');
});

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.editDriver = editDriver;
window.deleteDriver = deleteDriver;
window.viewDriverSchedule = viewDriverSchedule;