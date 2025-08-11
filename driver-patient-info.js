// Driver Patient Information JavaScript
// Emergency Ambulance Dispatch System

// DOM Elements
const totalPatientsElement = document.getElementById('totalPatients');
const activePatientsElement = document.getElementById('activePatients');
const criticalPatientsElement = document.getElementById('criticalPatients');
const dischargedPatientsElement = document.getElementById('dischargedPatients');
const patientGridElement = document.getElementById('patientGrid');
const patientSearch = document.getElementById('patientSearch');
const statusFilter = document.getElementById('statusFilter');
const priorityFilter = document.getElementById('priorityFilter');

// Sample Data (In real app, this would come from API)
let patients = [
    {
        id: 1,
        name: 'Alice Brown',
        age: 45,
        status: 'active',
        priority: 'high',
        location: 'Downtown Medical Center',
        lastUpdate: '2 hours ago',
        notes: 'Cardiac patient, requires monitoring'
    },
    {
        id: 2,
        name: 'John Smith',
        age: 32,
        status: 'discharged',
        priority: 'medium',
        location: 'City General Hospital',
        lastUpdate: '1 day ago',
        notes: 'Trauma patient, stable condition'
    },
    {
        id: 3,
        name: 'Maria Garcia',
        age: 28,
        status: 'critical',
        priority: 'high',
        location: 'Emergency Room',
        lastUpdate: '30 minutes ago',
        notes: 'Respiratory distress, intubated'
    },
    {
        id: 4,
        name: 'David Wilson',
        age: 55,
        status: 'active',
        priority: 'medium',
        location: 'ICU Ward',
        lastUpdate: '4 hours ago',
        notes: 'Post-surgery recovery'
    },
    {
        id: 5,
        name: 'Sarah Johnson',
        age: 39,
        status: 'active',
        priority: 'low',
        location: 'Recovery Room',
        lastUpdate: '6 hours ago',
        notes: 'Minor injury, stable'
    }
];

let filteredPatients = [...patients];

// GSAP Animations
function initializeAnimations() {
    // Animate page header
    gsap.from('.page-header', {
        duration: 0.8,
        y: -50,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate stats cards
    gsap.from('.stat-card', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });

    // Animate search section
    gsap.from('.patient-search-section', {
        duration: 0.7,
        x: -30,
        opacity: 0,
        ease: 'power2.out'
    });

    // Animate patient grid
    gsap.from('.patient-card', {
        duration: 0.5,
        scale: 0.9,
        opacity: 0,
        stagger: 0.05,
        ease: 'back.out(1.7)'
    });
}

// Update Patient Statistics
function updatePatientStatistics() {
    const total = patients.length;
    const active = patients.filter(p => p.status === 'active').length;
    const critical = patients.filter(p => p.status === 'critical').length;
    const discharged = patients.filter(p => p.status === 'discharged').length;

    // Animate number changes
    gsap.to(totalPatientsElement, {
        duration: 0.5,
        textContent: total,
        snap: { textContent: 1 },
        ease: 'power2.out'
    });

    gsap.to(activePatientsElement, {
        duration: 0.5,
        textContent: active,
        snap: { textContent: 1 },
        ease: 'power2.out'
    });

    gsap.to(criticalPatientsElement, {
        duration: 0.5,
        textContent: critical,
        snap: { textContent: 1 },
        ease: 'power2.out'
    });

    gsap.to(dischargedPatientsElement, {
        duration: 0.5,
        textContent: discharged,
        snap: { textContent: 1 },
        ease: 'power2.out'
    });
}

// Populate Patient Grid
function populatePatientGrid() {
    patientGridElement.innerHTML = '';
    
    filteredPatients.forEach((patient, index) => {
        const patientCard = createPatientCard(patient);
        patientGridElement.appendChild(patientCard);
        
        // Animate card entrance
        gsap.from(patientCard, {
            duration: 0.4,
            y: 20,
            opacity: 0,
            delay: index * 0.05,
            ease: 'power2.out'
        });
    });
}

// Create Patient Card
function createPatientCard(patient) {
    const card = document.createElement('div');
    card.className = 'patient-card';
    card.innerHTML = `
        <div class="patient-header">
            <h3>${patient.name}</h3>
            <span class="patient-age">${patient.age} years</span>
        </div>
        <div class="patient-status">
            <span class="status-badge ${patient.status}">${capitalizeFirst(patient.status)}</span>
            <span class="priority-badge ${patient.priority}">${capitalizeFirst(patient.priority)}</span>
        </div>
        <div class="patient-location">
            <i class="fas fa-map-marker-alt"></i>
            <span>${patient.location}</span>
        </div>
        <div class="patient-notes">
            <p>${patient.notes}</p>
        </div>
        <div class="patient-footer">
            <span class="last-update">${patient.lastUpdate}</span>
            <div class="patient-actions">
                <button onclick="viewPatientDetails(${patient.id})" class="btn btn-secondary btn-sm">
                    <i class="fas fa-eye"></i> View
                </button>
                <button onclick="openEditPatientModal(${patient.id})" class="btn btn-primary btn-sm">
                    <i class="fas fa-edit"></i> Edit
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Filter Patients
function filterPatients() {
    const searchTerm = patientSearch.value.toLowerCase();
    const statusValue = statusFilter.value;
    const priorityValue = priorityFilter.value;

    filteredPatients = patients.filter(patient => {
        const matchesSearch = patient.name.toLowerCase().includes(searchTerm) ||
                            patient.location.toLowerCase().includes(searchTerm) ||
                            patient.notes.toLowerCase().includes(searchTerm);
        const matchesStatus = statusValue === '' || patient.status === statusValue;
        const matchesPriority = priorityValue === '' || patient.priority === priorityValue;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    populatePatientGrid();
    showNotification(`Found ${filteredPatients.length} patients`, 'info');
}

// View Patient Details
function viewPatientDetails(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    // Populate modal
    document.getElementById('patientDetailsName').textContent = patient.name;
    document.getElementById('patientDetailsAge').textContent = patient.age;
    document.getElementById('patientDetailsStatus').textContent = capitalizeFirst(patient.status);
    document.getElementById('patientDetailsPriority').textContent = capitalizeFirst(patient.priority);
    document.getElementById('patientDetailsLocation').textContent = patient.location;
    document.getElementById('patientDetailsNotes').textContent = patient.notes;
    document.getElementById('patientDetailsLastUpdate').textContent = patient.lastUpdate;

    openModal('patientDetailsModal');
}

// Open Edit Patient Modal
function openEditPatientModal(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    // Populate form
    document.getElementById('editPatientId').value = patient.id;
    document.getElementById('editPatientName').value = patient.name;
    document.getElementById('editPatientAge').value = patient.age;
    document.getElementById('editPatientStatus').value = patient.status;
    document.getElementById('editPatientPriority').value = patient.priority;
    document.getElementById('editPatientLocation').value = patient.location;
    document.getElementById('editPatientNotes').value = patient.notes;

    openModal('editPatientModal');
}

// Open Add Patient Note Modal
function openAddNoteModal(patientId) {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;

    document.getElementById('notePatientId').value = patient.id;
    document.getElementById('notePatientName').textContent = patient.name;
    openModal('addNoteModal');
}

// Open Bulk Update Modal
function openBulkUpdateModal() {
    openModal('bulkUpdateModal');
}

// Add New Patient
function addNewPatient() {
    openModal('addPatientModal');
}

// Export Patient Data
function exportPatientData() {
    const dataStr = JSON.stringify(filteredPatients, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'patient_data.json';
    link.click();
    URL.revokeObjectURL(url);
    
    showNotification('Patient data exported successfully', 'success');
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
        // Randomly update patient status
        if (Math.random() < 0.1) {
            const randomPatient = patients[Math.floor(Math.random() * patients.length)];
            if (randomPatient) {
                const statuses = ['active', 'critical', 'discharged'];
                randomPatient.status = statuses[Math.floor(Math.random() * statuses.length)];
                randomPatient.lastUpdate = 'Just now';
                
                updatePatientStatistics();
                populatePatientGrid();
                showNotification(`Patient ${randomPatient.name} status updated`, 'info');
            }
        }
    }, 10000); // Every 10 seconds
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
    updatePatientStatistics();
    populatePatientGrid();
    simulateRealTimeUpdates();

    // Search and filter event listeners
    patientSearch.addEventListener('input', filterPatients);
    statusFilter.addEventListener('change', filterPatients);
    priorityFilter.addEventListener('change', filterPatients);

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
window.viewPatientDetails = viewPatientDetails;
window.openEditPatientModal = openEditPatientModal;
window.openAddNoteModal = openAddNoteModal;
window.openBulkUpdateModal = openBulkUpdateModal;
window.addNewPatient = addNewPatient;
window.exportPatientData = exportPatientData;
window.openModal = openModal;
window.closeModal = closeModal;