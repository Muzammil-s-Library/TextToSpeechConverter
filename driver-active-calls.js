// Driver Active Calls JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const totalCallsElement = document.getElementById('totalCalls');
const activeCallsElement = document.getElementById('activeCalls');
const enRouteElement = document.getElementById('enRoute');
const completedCallsElement = document.getElementById('completedCalls');
const callsTableBody = document.getElementById('callsTableBody');
const statusFilter = document.getElementById('statusFilter');
const priorityFilter = document.getElementById('priorityFilter');
const searchCalls = document.getElementById('searchCalls');

// Sample Data (In real app, this would come from API)
let emergencyCalls = [
    {
        id: 1,
        patientName: 'Alice Brown',
        patientAge: 45,
        patientGender: 'Female',
        location: '123 Main Street, Downtown',
        emergencyType: 'Cardiac',
        priority: 'high',
        status: 'en-route',
        eta: '8 minutes',
        assignedTo: 'Driver-001',
        description: 'Chest pain and shortness of breath',
        medicalHistory: 'Hypertension, Diabetes',
        created: '2024-01-15 14:30'
    },
    {
        id: 2,
        patientName: 'John Smith',
        patientAge: 32,
        patientGender: 'Male',
        location: '456 Oak Avenue, Westside',
        emergencyType: 'Trauma',
        priority: 'emergency',
        status: 'assigned',
        eta: '15 minutes',
        assignedTo: 'Driver-001',
        description: 'Motor vehicle accident, multiple injuries',
        medicalHistory: 'None known',
        created: '2024-01-15 14:25'
    },
    {
        id: 3,
        patientName: 'Sarah Johnson',
        patientAge: 28,
        patientGender: 'Female',
        location: '789 Pine Road, Eastside',
        emergencyType: 'Respiratory',
        priority: 'medium',
        status: 'new',
        eta: '20 minutes',
        assignedTo: 'Unassigned',
        description: 'Difficulty breathing, asthma attack',
        medicalHistory: 'Asthma',
        created: '2024-01-15 14:20'
    },
    {
        id: 4,
        patientName: 'Michael Davis',
        patientAge: 55,
        patientGender: 'Male',
        location: '321 Elm Street, Northside',
        emergencyType: 'Neurological',
        priority: 'high',
        status: 'completed',
        eta: 'N/A',
        assignedTo: 'Driver-001',
        description: 'Stroke symptoms, left side weakness',
        medicalHistory: 'Hypertension',
        created: '2024-01-15 13:45'
    },
    {
        id: 5,
        patientName: 'Emily Wilson',
        patientAge: 12,
        patientGender: 'Female',
        location: '654 Maple Drive, Southside',
        emergencyType: 'Pediatric',
        priority: 'medium',
        status: 'completed',
        eta: 'N/A',
        assignedTo: 'Driver-002',
        description: 'Fever and severe headache',
        medicalHistory: 'None known',
        created: '2024-01-15 13:30'
    }
];

let filteredCalls = [...emergencyCalls];

// GSAP Animations
function initializeAnimations() {
    // Animate page elements on load
    gsap.from('.page-header', {
        duration: 0.8,
        y: -30,
        opacity: 0,
        ease: 'power2.out'
    });

    gsap.from('.call-stats .stat-card', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.15,
        ease: 'power2.out'
    });

    gsap.from('.call-filters', {
        duration: 0.6,
        x: -30,
        opacity: 0,
        ease: 'power2.out'
    });

    gsap.from('.calls-table-container', {
        duration: 1,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    });

    gsap.from('.quick-actions', {
        duration: 0.7,
        y: 20,
        opacity: 0,
        ease: 'power2.out'
    });
}

// Update Call Statistics
function updateCallStatistics() {
    const total = emergencyCalls.length;
    const active = emergencyCalls.filter(call => call.status !== 'completed').length;
    const enRoute = emergencyCalls.filter(call => call.status === 'en-route').length;
    const completed = emergencyCalls.filter(call => call.status === 'completed').length;

    // Animate statistics updates
    gsap.to(totalCallsElement, {
        duration: 0.5,
        scale: 1.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        onComplete: () => {
            totalCallsElement.textContent = total;
        }
    });

    gsap.to(activeCallsElement, {
        duration: 0.5,
        scale: 1.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        onComplete: () => {
            activeCallsElement.textContent = active;
        }
    });

    gsap.to(enRouteElement, {
        duration: 0.5,
        scale: 1.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        onComplete: () => {
            enRouteElement.textContent = enRoute;
        }
    });

    gsap.to(completedCallsElement, {
        duration: 0.5,
        scale: 1.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        onComplete: () => {
            completedCallsElement.textContent = completed;
        }
    });
}

// Populate Calls Table
function populateCallsTable() {
    callsTableBody.innerHTML = '';
    
    filteredCalls.forEach((call, index) => {
        const row = document.createElement('tr');
        row.className = 'call-row';
        
        row.innerHTML = `
            <td>${call.id}</td>
            <td>${call.patientName}</td>
            <td>${call.location}</td>
            <td>${call.emergencyType}</td>
            <td><span class="priority-badge ${call.priority}">${call.priority.toUpperCase()}</span></td>
            <td><span class="status-badge ${call.status}">${call.status.replace('-', ' ').toUpperCase()}</span></td>
            <td>${call.eta}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="viewCallDetails(${call.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-secondary" onclick="openStatusUpdateModal(${call.id})">
                    <i class="fas fa-edit"></i>
                </button>
            </td>
        `;
        
        callsTableBody.appendChild(row);
        
        // Animate row appearance
        gsap.from(row, {
            duration: 0.4,
            x: -50,
            opacity: 0,
            delay: index * 0.1,
            ease: 'power2.out'
        });
    });
}

// Filter Calls
function filterCalls() {
    const statusValue = statusFilter.value;
    const priorityValue = priorityFilter.value;
    const searchValue = searchCalls.value.toLowerCase();

    filteredCalls = emergencyCalls.filter(call => {
        const statusMatch = !statusValue || call.status === statusValue;
        const priorityMatch = !priorityValue || call.priority === priorityValue;
        const searchMatch = !searchValue || 
            call.patientName.toLowerCase().includes(searchValue) ||
            call.location.toLowerCase().includes(searchValue) ||
            call.emergencyType.toLowerCase().includes(searchValue);

        return statusMatch && priorityMatch && searchMatch;
    });

    // Animate filtered results
    gsap.to('.calls-table-container', {
        duration: 0.3,
        opacity: 0.5,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out',
        onComplete: () => {
            populateCallsTable();
        }
    });
}

// View Call Details
function viewCallDetails(callId) {
    const call = emergencyCalls.find(c => c.id === callId);
    if (!call) return;

    // Populate modal with call details
    document.getElementById('detailPatientName').textContent = call.patientName;
    document.getElementById('detailPatientAge').textContent = call.patientAge;
    document.getElementById('detailPatientGender').textContent = call.patientGender;
    document.getElementById('detailMedicalHistory').textContent = call.medicalHistory;
    document.getElementById('detailEmergencyType').textContent = call.emergencyType;
    document.getElementById('detailPriority').textContent = call.priority;
    document.getElementById('detailDescription').textContent = call.description;
    document.getElementById('detailLocation').textContent = call.location;
    document.getElementById('detailStatus').textContent = call.status;
    document.getElementById('detailAssignedTo').textContent = call.assignedTo;
    document.getElementById('detailETA').textContent = call.eta;
    document.getElementById('detailCreated').textContent = call.created;

    // Open modal
    openModal('callDetailsModal');
}

// Open Status Update Modal
function openStatusUpdateModal(callId) {
    document.getElementById('statusUpdateCallId').value = callId;
    openModal('statusUpdateModal');
}

// Update Call Status
function updateCallStatus(newStatus, callId = null) {
    const targetCallId = callId || parseInt(document.getElementById('statusUpdateCallId').value);
    const call = emergencyCalls.find(c => c.id === targetCallId);
    
    if (!call) return;

    const oldStatus = call.status;
    call.status = newStatus;

    // Update ETA based on status
    if (newStatus === 'en-route') {
        call.eta = 'En Route';
    } else if (newStatus === 'arrived') {
        call.eta = 'At Scene';
    } else if (newStatus === 'transporting') {
        call.eta = 'En Route to Hospital';
    } else if (newStatus === 'at-hospital') {
        call.eta = 'At Hospital';
    } else if (newStatus === 'completed') {
        call.eta = 'N/A';
    }

    // Close modal if open
    closeModal('statusUpdateModal');
    closeModal('callDetailsModal');

    // Refresh table and statistics
    populateCallsTable();
    updateCallStatistics();

    // Show notification
    showNotification(`Call #${targetCallId} status updated to ${newStatus.replace('-', ' ')}`, 'success');

    // Animate the updated row
    const updatedRow = document.querySelector(`tr[data-call-id="${targetCallId}"]`);
    if (updatedRow) {
        gsap.to(updatedRow, {
            duration: 0.5,
            backgroundColor: '#d4edda',
            yoyo: true,
            repeat: 1,
            ease: 'power2.out'
        });
    }
}

// Refresh Calls
function refreshCalls() {
    // Simulate API refresh
    showNotification('Refreshing calls...', 'info');
    
    // Animate refresh button
    const refreshButton = document.querySelector('button[onclick="refreshCalls()"]');
    gsap.to(refreshButton, {
        duration: 0.3,
        rotation: 360,
        ease: 'power2.out'
    });

    // Simulate new data
    setTimeout(() => {
        // Add a new call for demonstration
        const newCall = {
            id: emergencyCalls.length + 1,
            patientName: 'New Patient',
            patientAge: 35,
            patientGender: 'Male',
            location: 'New Location',
            emergencyType: 'Other',
            priority: 'medium',
            status: 'new',
            eta: '25 minutes',
            assignedTo: 'Unassigned',
            description: 'New emergency call',
            medicalHistory: 'None known',
            created: new Date().toLocaleString()
        };

        emergencyCalls.unshift(newCall);
        filteredCalls = [...emergencyCalls];
        
        populateCallsTable();
        updateCallStatistics();
        showNotification('Calls refreshed successfully', 'success');
    }, 1000);
}

// Export Calls
function exportCalls() {
    // Simulate export functionality
    showNotification('Exporting calls data...', 'info');
    
    // Animate export button
    const exportButton = document.querySelector('button[onclick="exportCalls()"]');
    gsap.to(exportButton, {
        duration: 0.3,
        scale: 1.05,
        yoyo: true,
        repeat: 1,
        ease: 'power2.out'
    });

    setTimeout(() => {
        showNotification('Calls data exported successfully', 'success');
    }, 1500);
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
    // Simulate status changes
    setInterval(() => {
        const activeCalls = emergencyCalls.filter(call => 
            call.status === 'en-route' || call.status === 'assigned'
        );
        
        if (activeCalls.length > 0) {
            const randomCall = activeCalls[Math.floor(Math.random() * activeCalls.length)];
            
            // Simulate ETA updates for en-route calls
            if (randomCall.status === 'en-route' && randomCall.eta !== 'En Route') {
                const currentETA = parseInt(randomCall.eta);
                if (currentETA > 1) {
                    randomCall.eta = (currentETA - 1) + ' minutes';
                    
                    // Update table if visible
                    if (filteredCalls.includes(randomCall)) {
                        populateCallsTable();
                    }
                }
            }
        }
    }, 30000); // Update every 30 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    updateCallStatistics();
    populateCallsTable();
    simulateRealTimeUpdates();
    
    // Filter event listeners
    statusFilter.addEventListener('change', filterCalls);
    priorityFilter.addEventListener('change', filterCalls);
    searchCalls.addEventListener('input', filterCalls);
    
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
window.viewCallDetails = viewCallDetails;
window.openStatusUpdateModal = openStatusUpdateModal;
window.updateCallStatus = updateCallStatus;
window.refreshCalls = refreshCalls;
window.exportCalls = exportCalls;
window.openModal = openModal;
window.closeModal = closeModal;