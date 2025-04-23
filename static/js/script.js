document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const textForm = document.getElementById('text-form');
    const textInput = document.getElementById('text-input');
    const languageSelect = document.getElementById('language-select');
    const convertBtn = document.getElementById('convert-btn');
    const playerContainer = document.getElementById('player-container');
    const emptyState = document.getElementById('empty-state');
    const loadingState = document.getElementById('loading-state');
    const errorState = document.getElementById('error-state');
    const errorMessage = document.getElementById('error-message');
    const audioPlayer = document.getElementById('audio-player');
    const downloadLink = document.getElementById('download-link');

    // Initialize the audio controller
    const audioController = new AudioController(
        playerContainer,
        emptyState,
        loadingState,
        errorState,
        errorMessage,
        audioPlayer,
        downloadLink
    );

    // Event listener for form submission
    textForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Validate input
        const text = textInput.value.trim();
        if (!text) {
            audioController.showError('Please enter some text to convert.');
            textInput.focus();
            return;
        }
        
        // Get selected language
        const language = languageSelect.value;
        
        // Get selected speed
        const slowSpeed = document.getElementById('slow-speed').checked;
        
        // Show loading state
        audioController.showLoading();
        
        // Disable submit button
        convertBtn.disabled = true;
        
        try {
            // Create form data
            const formData = new FormData();
            formData.append('text', text);
            formData.append('language', language);
            formData.append('slow', slowSpeed);
            
            // Send request to server
            const response = await fetch('/convert', {
                method: 'POST',
                body: formData
            });
            
            // Parse response
            const data = await response.json();
            
            if (response.ok && data.success) {
                // Show success and setup audio player
                audioController.setupAudio(data.file_id);
            } else {
                // Show error message
                const errorMsg = data.error || 'An error occurred during conversion. Please try again.';
                audioController.showError(errorMsg);
            }
        } catch (error) {
            console.error('Error:', error);
            audioController.showError('Network error. Please check your connection and try again.');
        } finally {
            // Re-enable submit button
            convertBtn.disabled = false;
        }
    });

    // Character count display for text input
    textInput.addEventListener('input', function() {
        const text = this.value.trim();
        // Update UI if needed based on text length
        if (text.length > 5000) {
            this.classList.add('is-invalid');
        } else {
            this.classList.remove('is-invalid');
        }
    });

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});
