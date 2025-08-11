// Admin Emergency Requests JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const totalRequestsElement = document.getElementById('totalRequests');
const pendingRequestsElement = document.getElementById('pendingRequests');
const dispatchedRequestsElement = document.getElementById('dispatchedRequests');
const completedRequestsElement = document.getElementById('completedRequests');
const requestsTableBody = document.getElementById('requestsTableBody');
const requestSearch = document.getElementById('requestSearch');
const requestStatusFilter = document.getElementById('requestStatusFilter');
const requestPriorityFilter = document.getElementById('requestPriorityFilter');
const requestTypeFilter = document.getElementById('requestTypeFilter');

// Sample Data (In real app, this would come from API)
let emergencyRequests = [
    {
        id: 'ER-2024-001',
        type: 'Cardiac',
        priority: 'Critical',
        location: '123 Main St, Downtown',
        status: 'Dispatched',
        assignedAmbulance: 'A-012',
        eta: '8 min',
        callerName: 'John Smith',
        callerPhone: '555-0101',
        description: 'Chest pain, difficulty breathing',
        patientCount: 1,
        timestamp: '2024-01-15 14:30:00'
    },
    {
        id: 'ER-2024-002',
        type: 'Trauma',
        priority: 'High',
        location: '456 Oak Ave, Westside',
        status: 'Pending',
        assignedAmbulance: '',
        eta: '',
        callerName: 'Mary Johnson',
        callerPhone: '555-0102',
        description: 'Car accident, multiple injuries',
        patientCount: 3,
        timestamp: '2024-01-15 14:25:00'
    },
    {
        id: 'ER-2024-003',
        type: 'Medical',
        priority: 'Medium',
        location: '789 Pine Rd, Eastside',
        status: 'In Progress',
        assignedAmbulance: 'A-008',
        eta: '5 min',
        callerName: 'Robert Davis',
        callerPhone: '555-0103',
        description: 'Fever, severe headache',
        patientCount: 1,
        timestamp: '2024-01-15 14:20:00'
    },
    {
        id: 'ER-2024-004',
        type: 'Respiratory',
        priority: 'High',
        location: '321 Elm St, Northside',
        status: 'Completed',
        assignedAmbulance: 'A-015',
        eta: 'Arrived',
        callerName: 'Lisa Wilson',
        callerPhone: '555-0104',
        description: 'Severe asthma attack',
        patientCount: 1,
        timestamp: '2024-01-15 14:15:00'
    }
];

let availableAmbulances = [
    { id: 'A-008', type: 'ALS', status: 'Available', location: 'Central Station' },
    { id: 'A-010', type: 'BLS', status: 'Available', location: 'West Station' },
    { id: 'A-013', type: 'ALS', status: 'Available', location: 'East Station' }
];

let availableDrivers = [
    { id: 'D-001', name: 'Sarah Johnson', status: 'Available', experience: '8 years' },
    { id: 'D-003', name: 'Mike Wilson', status: 'Available', experience: '5 years' },
    { id: 'D-005', name: 'Emily Brown', status: 'Available', experience: '3 years' }
];

// GSAP Animations
function initializeAnimations() {
    // Animate page header
    gsap.from('.page-header', {
        duration: 1,
        y: -50,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate stat cards
    gsap.from('.request-stats .stat-card', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 0.3
    });

    // Animate search and filter section
    gsap.from('.search-filter-section', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.6
    });

    // Animate table
    gsap.from('.table-container', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out',
        delay: 0.9
    });
}

// Update Request Statistics
function updateRequestStats() {
    const total = emergencyRequests.length;
    const pending = emergencyRequests.filter(req => req.status === 'Pending').length;
    const dispatched = emergencyRequests.filter(req => req.status === 'Dispatched').length;
    const completed = emergencyRequests.filter(req => req.status === 'Completed').length;

    if (totalRequestsElement) {
        gsap.to(totalRequestsElement, {
            duration: 0.5,
            textContent: total,
            snap: { textContent: 1 }
        });
    }
    
    if (pendingRequestsElement) {
        gsap.to(pendingRequestsElement, {
            duration: 0.5,
            textContent: pending,
            snap: { textContent: 1 }
        });
    }
    
    if (dispatchedRequestsElement) {
        gsap.to(dispatchedRequestsElement, {
            duration: 0.5,
            textContent: dispatched,
            snap: { textContent: 1 }
        });
    }
    
    if (completedRequestsElement) {
        gsap.to(completedRequestsElement, {
            duration: 0.5,
            textContent: completed,
            snap: { textContent: 1 }
        });
    }
}

// Populate Requests Table
function populateRequestsTable() {
    if (!requestsTableBody) return;
    
    requestsTableBody.innerHTML = '';
    
    emergencyRequests.forEach((request, index) => {
        const row = document.createElement('tr');
        row.style.opacity = '0';
        row.style.transform = 'translateY(20px)';
        
        row.innerHTML = `
            <td><span class="request-id">${request.id}</span></td>
            <td><span class="request-type ${request.type.toLowerCase()}">${request.type}</span></td>
            <td><span class="priority-badge priority-${request.priority.toLowerCase()}">${request.priority}</span></td>
            <td>${request.location}</td>
            <td><span class="status-badge status-${request.status.toLowerCase().replace(' ', '-')}">${request.status}</span></td>
            <td>${request.assignedAmbulance || '-'}</td>
            <td>${request.eta || '-'}</td>
            <td class="actions">
                <button class="btn btn-sm btn-info" onclick="viewRequestDetails('${request.id}')" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                ${request.status === 'Pending' ? `
                    <button class="btn btn-sm btn-warning" onclick="openDispatchModal('${request.id}')" title="Dispatch">
                        <i class="fas fa-route"></i>
                    </button>
                ` : ''}
                ${request.status === 'Dispatched' ? `
                    <button class="btn btn-sm btn-success" onclick="updateStatus('${request.id}', 'In Progress')" title="Mark In Progress">
                        <i class="fas fa-play"></i>
                    </button>
                ` : ''}
                ${request.status === 'In Progress' ? `
                    <button class="btn btn-sm btn-success" onclick="updateStatus('${request.id}', 'Completed')" title="Mark Completed">
                        <i class="fas fa-check"></i>
                    </button>
                ` : ''}
            </td>
        `;
        
        requestsTableBody.appendChild(row);
        
        // Animate row appearance
        gsap.to(row, {
            duration: 0.5,
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            delay: 1.2 + (index * 0.1)
        });
    });
}

// Search and Filter Functions
function filterRequests() {
    const searchTerm = requestSearch ? requestSearch.value.toLowerCase() : '';
    const statusFilter = requestStatusFilter ? requestStatusFilter.value : '';
    const priorityFilter = requestPriorityFilter ? requestPriorityFilter.value : '';
    const typeFilter = requestTypeFilter ? requestTypeFilter.value : '';
    
    const filteredRequests = emergencyRequests.filter(request => {
        const matchesSearch = !searchTerm || 
            request.id.toLowerCase().includes(searchTerm) ||
            request.location.toLowerCase().includes(searchTerm) ||
            request.callerName.toLowerCase().includes(searchTerm);
        
        const matchesStatus = !statusFilter || request.status === statusFilter;
        const matchesPriority = !priorityFilter || request.priority === priorityFilter;
        const matchesType = !typeFilter || request.type === typeFilter;
        
        return matchesSearch && matchesStatus && matchesPriority && matchesType;
    });
    
    // Animate filtered results
    animateFilteredResults(filteredRequests);
}

function animateFilteredResults(filteredRequests) {
    const rows = requestsTableBody.querySelectorAll('tr');
    
    rows.forEach((row, index) => {
        const requestId = row.querySelector('.request-id').textContent;
        const isVisible = filteredRequests.some(req => req.id === requestId);
        
        if (isVisible) {
            gsap.to(row, {
                duration: 0.3,
                opacity: 1,
                scale: 1,
                ease: 'power2.out'
            });
        } else {
            gsap.to(row, {
                duration: 0.3,
                opacity: 0.3,
                scale: 0.95,
                ease: 'power2.out'
            });
        }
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

// Request Management Functions
function viewRequestDetails(requestId) {
    const request = emergencyRequests.find(req => req.id === requestId);
    if (!request) return;
    
    const detailsContent = document.getElementById('requestDetailsContent');
    if (detailsContent) {
        detailsContent.innerHTML = `
            <div class="request-details">
                <div class="detail-row">
                    <strong>Request ID:</strong> ${request.id}
                </div>
                <div class="detail-row">
                    <strong>Caller:</strong> ${request.callerName} (${request.callerPhone})
                </div>
                <div class="detail-row">
                    <strong>Emergency Type:</strong> <span class="request-type ${request.type.toLowerCase()}">${request.type}</span>
                </div>
                <div class="detail-row">
                    <strong>Priority:</strong> <span class="priority-badge priority-${request.priority.toLowerCase()}">${request.priority}</span>
                </div>
                <div class="detail-row">
                    <strong>Location:</strong> ${request.location}
                </div>
                <div class="detail-row">
                    <strong>Description:</strong> ${request.description}
                </div>
                <div class="detail-row">
                    <strong>Patients:</strong> ${request.patientCount}
                </div>
                <div class="detail-row">
                    <strong>Status:</strong> <span class="status-badge status-${request.status.toLowerCase().replace(' ', '-')}">${request.status}</span>
                </div>
                <div class="detail-row">
                    <strong>Assigned Ambulance:</strong> ${request.assignedAmbulance || 'None'}
                </div>
                <div class="detail-row">
                    <strong>ETA:</strong> ${request.eta || 'Not set'}
                </div>
                <div class="detail-row">
                    <strong>Timestamp:</strong> ${request.timestamp}
                </div>
            </div>
        `;
    }
    
    openModal('requestDetailsModal');
}

function openDispatchModal(requestId) {
    const request = emergencyRequests.find(req => req.id === requestId);
    if (!request) return;
    
    // Populate available ambulances
    const ambulanceSelect = document.getElementById('dispatchAmbulance');
    if (ambulanceSelect) {
        ambulanceSelect.innerHTML = '<option value="">Select Available Ambulance</option>';
        availableAmbulances.forEach(ambulance => {
            const option = document.createElement('option');
            option.value = ambulance.id;
            option.textContent = `${ambulance.id} (${ambulance.type}) - ${ambulance.location}`;
            ambulanceSelect.appendChild(option);
        });
    }
    
    // Populate available drivers
    const driverSelect = document.getElementById('dispatchDriver');
    if (driverSelect) {
        driverSelect.innerHTML = '<option value="">Select Available Driver</option>';
        availableDrivers.forEach(driver => {
            const option = document.createElement('option');
            option.value = driver.id;
            option.textContent = `${driver.name} (${driver.experience})`;
            driverSelect.appendChild(option);
        });
    }
    
    // Set request ID
    const requestIdInput = document.getElementById('dispatchRequestId');
    if (requestIdInput) {
        requestIdInput.value = requestId;
    }
    
    openModal('dispatchModal');
}

function updateStatus(requestId, newStatus) {
    const request = emergencyRequests.find(req => req.id === requestId);
    if (request) {
        request.status = newStatus;
        
        if (newStatus === 'In Progress') {
            request.eta = 'On Scene';
        } else if (newStatus === 'Completed') {
            request.eta = 'Completed';
        }
        
        // Animate status update
        const row = requestsTableBody.querySelector(`tr:has(.request-id:contains('${requestId}'))`);
        if (row) {
            gsap.to(row, {
                duration: 0.3,
                backgroundColor: '#e8f5e8',
                ease: 'power2.out',
                onComplete: () => {
                    gsap.to(row, {
                        duration: 0.3,
                        backgroundColor: 'transparent'
                    });
                }
            });
        }
        
        populateRequestsTable();
        updateRequestStats();
        showNotification(`Request ${requestId} status updated to ${newStatus}`, 'success');
    }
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
        // Randomly update ETAs for dispatched requests
        emergencyRequests.forEach(request => {
            if (request.status === 'Dispatched' && request.eta !== 'Arrived') {
                if (Math.random() > 0.8) {
                    const currentEta = parseInt(request.eta);
                    if (currentEta > 1) {
                        request.eta = `${currentEta - 1} min`;
                    } else {
                        request.eta = 'Arrived';
                        request.status = 'In Progress';
                    }
                    populateRequestsTable();
                    updateRequestStats();
                }
            }
        });
    }, 30000); // Update every 30 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    updateRequestStats();
    populateRequestsTable();
    simulateRealTimeUpdates();
    
    // Search and filter event listeners
    if (requestSearch) requestSearch.addEventListener('input', filterRequests);
    if (requestStatusFilter) requestStatusFilter.addEventListener('change', filterRequests);
    if (requestPriorityFilter) requestPriorityFilter.addEventListener('change', filterRequests);
    if (requestTypeFilter) requestTypeFilter.addEventListener('change', filterRequests);
    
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
window.viewRequestDetails = viewRequestDetails;
window.openDispatchModal = openDispatchModal;
window.updateStatus = updateStatus;