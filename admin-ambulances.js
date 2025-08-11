// Admin Ambulances JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const addAmbulanceModal = document.getElementById('addAmbulanceModal');
const editAmbulanceModal = document.getElementById('editAmbulanceModal');
const closeButtons = document.querySelectorAll('.close');
const ambulancesTableBody = document.getElementById('ambulancesTableBody');
const ambulanceSearch = document.getElementById('ambulanceSearch');
const ambulanceTypeFilter = document.getElementById('ambulanceTypeFilter');
const ambulanceStatusFilter = document.getElementById('ambulanceStatusFilter');

// Sample Data (In real app, this would come from API)
let ambulances = [
    { 
        id: 1, 
        type: 'BLS', 
        status: 'Available', 
        location: 'Downtown', 
        driver: 'John Smith',
        lastUpdated: '2024-01-15 10:30:00'
    },
    { 
        id: 2, 
        type: 'ALS', 
        status: 'En Route', 
        location: 'North District', 
        driver: 'Sarah Johnson',
        lastUpdated: '2024-01-15 10:25:00'
    },
    { 
        id: 3, 
        type: 'Neonatal', 
        status: 'Available', 
        location: 'South District', 
        driver: 'Mike Wilson',
        lastUpdated: '2024-01-15 10:20:00'
    },
    { 
        id: 4, 
        type: 'ALS', 
        status: 'On Scene', 
        location: 'East District', 
        driver: 'Lisa Chen',
        lastUpdated: '2024-01-15 10:15:00'
    },
    { 
        id: 5, 
        type: 'BLS', 
        status: 'Transporting', 
        location: 'West District', 
        driver: 'David Rodriguez',
        lastUpdated: '2024-01-15 10:10:00'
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
function populateAmbulancesTable() {
    if (!ambulancesTableBody) return;
    
    ambulancesTableBody.innerHTML = '';
    
    ambulances.forEach(ambulance => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${ambulance.id}</td>
            <td><span class="badge badge-${getBadgeClass(ambulance.type)}">${ambulance.type}</span></td>
            <td><span class="status-badge status-${ambulance.status.toLowerCase().replace(' ', '-')}">${ambulance.status}</span></td>
            <td>${ambulance.location}</td>
            <td>${ambulance.driver || 'Unassigned'}</td>
            <td>${ambulance.lastUpdated}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="editAmbulance(${ambulance.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteAmbulance(${ambulance.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        ambulancesTableBody.appendChild(row);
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

// Badge Classes
function getBadgeClass(type) {
    switch(type) {
        case 'BLS': return 'primary';
        case 'ALS': return 'success';
        case 'Neonatal': return 'warning';
        case 'Specialty': return 'info';
        default: return 'secondary';
    }
}

// Search and Filter Functions
function filterAmbulances() {
    const searchTerm = ambulanceSearch.value.toLowerCase();
    const typeFilter = ambulanceTypeFilter.value;
    const statusFilter = ambulanceStatusFilter.value;
    
    const filtered = ambulances.filter(ambulance => {
        const matchesSearch = ambulance.driver?.toLowerCase().includes(searchTerm) ||
                            ambulance.location.toLowerCase().includes(searchTerm) ||
                            ambulance.id.toString().includes(searchTerm);
        const matchesType = !typeFilter || ambulance.type === typeFilter;
        const matchesStatus = !statusFilter || ambulance.status === statusFilter;
        
        return matchesSearch && matchesType && matchesStatus;
    });
    
    displayFilteredAmbulances(filtered);
}

function displayFilteredAmbulances(filteredAmbulances) {
    if (!ambulancesTableBody) return;
    
    ambulancesTableBody.innerHTML = '';
    
    filteredAmbulances.forEach(ambulance => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${ambulance.id}</td>
            <td><span class="badge badge-${getBadgeClass(ambulance.type)}">${ambulance.type}</span></td>
            <td><span class="status-badge status-${ambulance.status.toLowerCase().replace(' ', '-')}">${ambulance.status}</span></td>
            <td>${ambulance.location}</td>
            <td>${ambulance.driver || 'Unassigned'}</td>
            <td>${ambulance.lastUpdated}</td>
            <td>
                <button class="btn btn-sm btn-info" onclick="editAmbulance(${ambulance.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteAmbulance(${ambulance.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        ambulancesTableBody.appendChild(row);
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
function editAmbulance(ambulanceId) {
    const ambulance = ambulances.find(a => a.id === ambulanceId);
    if (!ambulance) return;
    
    // Populate edit form
    document.getElementById('editAmbulanceId').value = ambulance.id;
    document.getElementById('editAmbulanceType').value = ambulance.type;
    document.getElementById('editAmbulanceStatus').value = ambulance.status;
    document.getElementById('editAmbulanceLocation').value = ambulance.location;
    document.getElementById('editAmbulanceDriver').value = ambulance.driver || '';
    
    openModal('editAmbulanceModal');
}

function deleteAmbulance(ambulanceId) {
    if (confirm('Are you sure you want to delete this ambulance?')) {
        // In real app, this would be an API call
        ambulances = ambulances.filter(a => a.id !== ambulanceId);
        
        // Animate row removal
        const row = document.querySelector(`tr[data-id="${ambulanceId}"]`);
        if (row) {
            gsap.to(row, {
                x: 100,
                opacity: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    populateAmbulancesTable();
                }
            });
        } else {
            populateAmbulancesTable();
        }
        
        showNotification('Ambulance deleted successfully', 'success');
    }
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
    populateAmbulancesTable();
    
    // Set up search and filter
    if (ambulanceSearch) {
        ambulanceSearch.addEventListener('input', filterAmbulances);
    }
    
    if (ambulanceTypeFilter) {
        ambulanceTypeFilter.addEventListener('change', filterAmbulances);
    }
    
    if (ambulanceStatusFilter) {
        ambulanceStatusFilter.addEventListener('change', filterAmbulances);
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
    
    console.log('Admin Ambulances page initialized successfully!');
});

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.editAmbulance = editAmbulance;
window.deleteAmbulance = deleteAmbulance;