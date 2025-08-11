// Admin Communication JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const activeBroadcastsElement = document.getElementById('activeBroadcasts');
const unreadMessagesElement = document.getElementById('unreadMessages');
const pendingAlertsElement = document.getElementById('pendingAlerts');
const onlineUsersElement = document.getElementById('onlineUsers');
const communicationHistoryTableBody = document.getElementById('communicationHistoryTableBody');
const activeCommunicationsGrid = document.getElementById('activeCommunicationsGrid');
const historyTypeFilter = document.getElementById('historyTypeFilter');
const historySearch = document.getElementById('historySearch');
const messageRecipients = document.getElementById('messageRecipients');
const notificationSchedule = document.getElementById('notificationSchedule');
const scheduleTimeGroup = document.getElementById('scheduleTimeGroup');

// Sample Data (In real app, this would come from API)
let communicationHistory = [
    {
        id: 1,
        type: 'broadcast',
        subject: 'System Maintenance Notice',
        recipients: 'All Users',
        status: 'sent',
        sentAt: new Date('2024-01-15T10:30:00'),
        priority: 'normal',
        deliveryMethods: ['in-app', 'email']
    },
    {
        id: 2,
        type: 'message',
        subject: 'Emergency Protocol Update',
        recipients: 'Drivers Only',
        status: 'delivered',
        sentAt: new Date('2024-01-15T09:15:00'),
        priority: 'high',
        deliveryMethods: ['in-app', 'sms']
    },
    {
        id: 3,
        type: 'alert',
        subject: 'Weather Warning - Heavy Rain',
        recipients: 'All Users',
        status: 'active',
        sentAt: new Date('2024-01-15T08:00:00'),
        priority: 'urgent',
        deliveryMethods: ['in-app', 'push', 'sms']
    },
    {
        id: 4,
        type: 'notification',
        subject: 'New Driver Training Available',
        recipients: 'Drivers Only',
        status: 'sent',
        sentAt: new Date('2024-01-14T16:45:00'),
        priority: 'normal',
        deliveryMethods: ['in-app']
    },
    {
        id: 5,
        type: 'broadcast',
        subject: 'Holiday Schedule Changes',
        recipients: 'All Users',
        status: 'sent',
        sentAt: new Date('2024-01-14T14:20:00'),
        priority: 'low',
        deliveryMethods: ['in-app', 'email']
    }
];

let activeCommunications = [
    {
        id: 3,
        type: 'alert',
        title: 'Weather Warning - Heavy Rain',
        status: 'active',
        priority: 'urgent',
        recipients: 'All Users',
        sentAt: new Date('2024-01-15T08:00:00'),
        expiry: new Date('2024-01-16T08:00:00')
    },
    {
        id: 6,
        type: 'broadcast',
        title: 'System Update in Progress',
        status: 'active',
        priority: 'high',
        recipients: 'All Users',
        sentAt: new Date('2024-01-15T11:00:00'),
        expiry: null
    }
];

let availableUsers = [
    { id: 1, name: 'John Driver', role: 'driver', status: 'online' },
    { id: 2, name: 'Sarah EMT', role: 'driver', status: 'online' },
    { id: 3, name: 'Mike Dispatcher', role: 'dispatcher', status: 'online' },
    { id: 4, name: 'Lisa Admin', role: 'admin', status: 'online' },
    { id: 5, name: 'Tom Driver', role: 'driver', status: 'offline' }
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

    // Animate overview cards
    gsap.from('.overview-card', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2
    });

    // Animate tool buttons
    gsap.from('.tool-buttons .btn', {
        duration: 0.5,
        scale: 0.8,
        opacity: 0,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        delay: 0.4
    });

    // Animate section headers
    gsap.from('.section-header', {
        duration: 0.6,
        x: -30,
        opacity: 0,
        stagger: 0.2,
        ease: 'power2.out',
        delay: 0.6
    });

    // Animate settings grid
    gsap.from('.setting-card', {
        duration: 0.5,
        y: 20,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.8
    });
}

// Update Communication Overview
function updateCommunicationOverview() {
    const activeBroadcasts = activeCommunications.filter(c => c.type === 'broadcast' && c.status === 'active').length;
    const unreadMessages = communicationHistory.filter(c => c.type === 'message' && c.status === 'sent').length;
    const pendingAlerts = activeCommunications.filter(c => c.type === 'alert' && c.status === 'active').length;
    const onlineUsers = availableUsers.filter(u => u.status === 'online').length;

    // Animate number changes
    gsap.to(activeBroadcastsElement, {
        duration: 0.5,
        textContent: activeBroadcasts,
        roundProps: 'textContent',
        ease: 'power2.out'
    });

    gsap.to(unreadMessagesElement, {
        duration: 0.5,
        textContent: unreadMessages,
        roundProps: 'textContent',
        ease: 'power2.out'
    });

    gsap.to(pendingAlertsElement, {
        duration: 0.5,
        textContent: pendingAlerts,
        roundProps: 'textContent',
        ease: 'power2.out'
    });

    gsap.to(onlineUsersElement, {
        duration: 0.5,
        textContent: onlineUsers,
        roundProps: 'textContent',
        ease: 'power2.out'
    });
}

// Populate Communication History Table
function populateCommunicationHistoryTable() {
    if (!communicationHistoryTableBody) return;

    communicationHistoryTableBody.innerHTML = '';
    
    communicationHistory.forEach((communication, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <span class="communication-type ${communication.type}">
                    <i class="fas fa-${getCommunicationIcon(communication.type)}"></i>
                    ${capitalizeFirst(communication.type)}
                </span>
            </td>
            <td>${communication.subject}</td>
            <td>${communication.recipients}</td>
            <td>
                <span class="status-badge ${communication.status}">
                    ${capitalizeFirst(communication.status)}
                </span>
            </td>
            <td>${formatTimestamp(communication.sentAt)}</td>
            <td>
                <button class="btn btn-sm btn-outline" onclick="viewCommunicationDetails(${communication.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline" onclick="resendCommunication(${communication.id})">
                    <i class="fas fa-redo"></i>
                </button>
            </td>
        `;

        communicationHistoryTableBody.appendChild(row);

        // Animate row entry
        gsap.from(row, {
            duration: 0.4,
            x: -50,
            opacity: 0,
            ease: 'power2.out',
            delay: index * 0.05
        });
    });
}

// Populate Active Communications Grid
function populateActiveCommunicationsGrid() {
    if (!activeCommunicationsGrid) return;

    activeCommunicationsGrid.innerHTML = '';
    
    activeCommunications.forEach((communication, index) => {
        const card = document.createElement('div');
        card.className = 'active-communication-card';
        card.innerHTML = `
            <div class="card-header">
                <span class="communication-type ${communication.type}">
                    <i class="fas fa-${getCommunicationIcon(communication.type)}"></i>
                    ${capitalizeFirst(communication.type)}
                </span>
                <span class="priority-badge ${communication.priority}">
                    ${capitalizeFirst(communication.priority)}
                </span>
            </div>
            <div class="card-content">
                <h4>${communication.title}</h4>
                <p><strong>Recipients:</strong> ${communication.recipients}</p>
                <p><strong>Sent:</strong> ${formatTimestamp(communication.sentAt)}</p>
                ${communication.expiry ? `<p><strong>Expires:</strong> ${formatTimestamp(communication.expiry)}</p>` : ''}
            </div>
            <div class="card-actions">
                <button class="btn btn-sm btn-outline" onclick="viewCommunicationDetails(${communication.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-outline" onclick="deactivateCommunication(${communication.id})">
                    <i class="fas fa-stop"></i> Stop
                </button>
            </div>
        `;

        activeCommunicationsGrid.appendChild(card);

        // Animate card entry
        gsap.from(card, {
            duration: 0.5,
            y: 30,
            opacity: 0,
            ease: 'power2.out',
            delay: index * 0.1
        });
    });
}

// Populate Message Recipients
function populateMessageRecipients() {
    if (!messageRecipients) return;

    messageRecipients.innerHTML = '';
    availableUsers.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = `${user.name} (${user.role})`;
        messageRecipients.appendChild(option);
    });
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.style.display = 'block';
    
    // GSAP animation for modal opening
    gsap.fromTo(modal.querySelector('.modal-content'), 
        {
            scale: 0.8,
            opacity: 0,
            y: 50
        },
        {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'back.out(1.7)'
        }
    );

    // Handle notification schedule visibility
    if (modalId === 'notificationModal' && notificationSchedule) {
        notificationSchedule.addEventListener('change', function() {
            if (this.value === 'scheduled' || this.value === 'recurring') {
                scheduleTimeGroup.style.display = 'block';
                gsap.fromTo(scheduleTimeGroup, 
                    { opacity: 0, height: 0 },
                    { opacity: 1, height: 'auto', duration: 0.3 }
                );
            } else {
                gsap.to(scheduleTimeGroup, {
                    opacity: 0,
                    height: 0,
                    duration: 0.3,
                    onComplete: () => scheduleTimeGroup.style.display = 'none'
                });
            }
        });
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    // GSAP animation for modal closing
    gsap.to(modal.querySelector('.modal-content'), {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
            modal.style.display = 'none';
        }
    });
}

// Search and Filter Functions
function filterCommunicationHistory() {
    const searchTerm = historySearch.value.toLowerCase();
    const typeFilter = historyTypeFilter.value;

    const filteredHistory = communicationHistory.filter(communication => {
        const matchesSearch = communication.subject.toLowerCase().includes(searchTerm) ||
                            communication.recipients.toLowerCase().includes(searchTerm);
        const matchesType = typeFilter === 'all' || communication.type === typeFilter;
        
        return matchesSearch && matchesType;
    });

    animateFilteredResults(filteredHistory);
}

function animateFilteredResults(filteredHistory) {
    const rows = communicationHistoryTableBody.querySelectorAll('tr');
    
    rows.forEach((row, index) => {
        const communication = filteredHistory[index];
        if (communication) {
            gsap.to(row, {
                duration: 0.3,
                opacity: 1,
                scale: 1,
                ease: 'power2.out',
                delay: index * 0.05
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

// Communication Management Functions
function viewCommunicationDetails(communicationId) {
    const communication = communicationHistory.find(c => c.id === communicationId) ||
                        activeCommunications.find(c => c.id === communicationId);
    
    if (!communication) return;

    const detailsContent = document.getElementById('communicationDetailsContent');
    if (!detailsContent) return;

    detailsContent.innerHTML = `
        <div class="detail-section">
            <h4>Communication Details</h4>
            <div class="detail-grid">
                <div class="detail-item">
                    <strong>Type:</strong>
                    <span class="communication-type ${communication.type}">
                        <i class="fas fa-${getCommunicationIcon(communication.type)}"></i>
                        ${capitalizeFirst(communication.type)}
                    </span>
                </div>
                <div class="detail-item">
                    <strong>Subject:</strong>
                    <span>${communication.subject || communication.title}</span>
                </div>
                <div class="detail-item">
                    <strong>Recipients:</strong>
                    <span>${communication.recipients}</span>
                </div>
                <div class="detail-item">
                    <strong>Status:</strong>
                    <span class="status-badge ${communication.status}">
                        ${capitalizeFirst(communication.status)}
                    </span>
                </div>
                <div class="detail-item">
                    <strong>Priority:</strong>
                    <span class="priority-badge ${communication.priority}">
                        ${capitalizeFirst(communication.priority)}
                    </span>
                </div>
                <div class="detail-item">
                    <strong>Sent At:</strong>
                    <span>${formatTimestamp(communication.sentAt)}</span>
                </div>
                ${communication.expiry ? `
                <div class="detail-item">
                    <strong>Expires:</strong>
                    <span>${formatTimestamp(communication.expiry)}</span>
                </div>
                ` : ''}
                ${communication.deliveryMethods ? `
                <div class="detail-item">
                    <strong>Delivery Methods:</strong>
                    <span>${communication.deliveryMethods.join(', ')}</span>
                </div>
                ` : ''}
            </div>
        </div>
    `;

    openModal('communicationDetailsModal');
}

function resendCommunication(communicationId) {
    const communication = communicationHistory.find(c => c.id === communicationId);
    if (!communication) return;

    // Simulate resending
    showNotification(`Resending ${communication.type} to ${communication.recipients}...`, 'info');
    
    // Update status
    communication.status = 'sent';
    communication.sentAt = new Date();
    
    // Refresh display
    populateCommunicationHistoryTable();
    updateCommunicationOverview();
    
    showNotification(`${capitalizeFirst(communication.type)} resent successfully!`, 'success');
}

function deactivateCommunication(communicationId) {
    const communication = activeCommunications.find(c => c.id === communicationId);
    if (!communication) return;

    // Simulate deactivation
    showNotification(`Deactivating ${communication.type}...`, 'info');
    
    // Update status
    communication.status = 'inactive';
    
    // Remove from active communications
    activeCommunications = activeCommunications.filter(c => c.id !== communicationId);
    
    // Refresh display
    populateActiveCommunicationsGrid();
    updateCommunicationOverview();
    
    showNotification(`${capitalizeFirst(communication.type)} deactivated successfully!`, 'success');
}

// Utility Functions
function refreshActiveCommunications() {
    showNotification('Refreshing active communications...', 'info');
    
    // Simulate refresh delay
    setTimeout(() => {
        populateActiveCommunicationsGrid();
        updateCommunicationOverview();
        showNotification('Active communications refreshed!', 'success');
    }, 1000);
}

function exportCommunicationHistory() {
    showNotification('Exporting communication history...', 'info');
    
    // Simulate export delay
    setTimeout(() => {
        showNotification('Communication history exported successfully!', 'success');
    }, 1500);
}

function getCommunicationIcon(type) {
    const icons = {
        broadcast: 'broadcast-tower',
        message: 'envelope',
        alert: 'exclamation-triangle',
        notification: 'bell'
    };
    return icons[type] || 'comment';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatTimestamp(timestamp) {
    return timestamp.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;

    document.body.appendChild(notification);

    // GSAP animation for notification
    gsap.fromTo(notification,
        {
            x: 300,
            opacity: 0,
            scale: 0.8
        },
        {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.7)'
        }
    );

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            gsap.to(notification, {
                x: 300,
                opacity: 0,
                scale: 0.8,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => notification.remove()
            });
        }
    }, 5000);
}

// Simulate Real-time Updates
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Randomly update online users count
        const onlineCount = Math.floor(Math.random() * 5) + 3;
        gsap.to(onlineUsersElement, {
            duration: 0.5,
            textContent: onlineCount,
            roundProps: 'textContent',
            ease: 'power2.out'
        });

        // Randomly add new communications
        if (Math.random() < 0.1) {
            const newCommunication = {
                id: Date.now(),
                type: ['broadcast', 'message', 'alert', 'notification'][Math.floor(Math.random() * 4)],
                subject: `Auto-generated ${Date.now()}`,
                recipients: 'All Users',
                status: 'sent',
                sentAt: new Date(),
                priority: ['low', 'normal', 'high'][Math.floor(Math.random() * 3)],
                deliveryMethods: ['in-app']
            };

            communicationHistory.unshift(newCommunication);
            populateCommunicationHistoryTable();
            updateCommunicationOverview();
        }
    }, 10000); // Update every 10 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    updateCommunicationOverview();
    populateCommunicationHistoryTable();
    populateActiveCommunicationsGrid();
    populateMessageRecipients();
    simulateRealTimeUpdates();

    // Search and filter event listeners
    if (historySearch) {
        historySearch.addEventListener('input', filterCommunicationHistory);
    }
    if (historyTypeFilter) {
        historyTypeFilter.addEventListener('change', filterCommunicationHistory);
    }

    // Modal close event listeners
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });

    // Close modal with escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal[style*="block"]');
            openModals.forEach(modal => closeModal(modal.id));
        }
    });
});

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.viewCommunicationDetails = viewCommunicationDetails;
window.resendCommunication = resendCommunication;
window.deactivateCommunication = deactivateCommunication;
window.refreshActiveCommunications = refreshActiveCommunications;
window.exportCommunicationHistory = exportCommunicationHistory;