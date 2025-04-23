/**
 * AudioController class for managing the audio player UI states
 */
class AudioController {
    /**
     * Constructor to initialize the audio controller
     * @param {HTMLElement} playerContainer - The container for the audio player
     * @param {HTMLElement} emptyState - Element shown when no audio is available
     * @param {HTMLElement} loadingState - Element shown during loading
     * @param {HTMLElement} errorState - Element shown when errors occur
     * @param {HTMLElement} errorMessage - Element to display error messages
     * @param {HTMLAudioElement} audioPlayer - The audio player element
     * @param {HTMLElement} downloadLink - The download button element
     */
    constructor(playerContainer, emptyState, loadingState, errorState, errorMessage, audioPlayer, downloadLink) {
        this.playerContainer = playerContainer;
        this.emptyState = emptyState;
        this.loadingState = loadingState;
        this.errorState = errorState;
        this.errorMessage = errorMessage;
        this.audioPlayer = audioPlayer;
        this.downloadLink = downloadLink;
        this.currentFileId = null;
    }

    /**
     * Reset the UI state
     */
    resetState() {
        this.playerContainer.classList.add('d-none');
        this.emptyState.classList.add('d-none');
        this.loadingState.classList.add('d-none');
        this.errorState.classList.add('d-none');
        this.downloadLink.classList.add('d-none');
    }

    /**
     * Show the empty state
     */
    showEmpty() {
        this.resetState();
        this.emptyState.classList.remove('d-none');
    }

    /**
     * Show the loading state
     */
    showLoading() {
        this.resetState();
        this.loadingState.classList.remove('d-none');
    }

    /**
     * Show the player with audio
     */
    showPlayer() {
        this.resetState();
        this.playerContainer.classList.remove('d-none');
        this.downloadLink.classList.remove('d-none');
    }

    /**
     * Show an error message
     * @param {string} message - The error message to display
     */
    showError(message) {
        this.resetState();
        this.errorMessage.textContent = message || 'An error occurred. Please try again.';
        this.errorState.classList.remove('d-none');
    }

    /**
     * Set up the audio player with a file ID
     * @param {string} fileId - The ID of the audio file
     */
    setupAudio(fileId) {
        if (!fileId) {
            this.showError('Invalid file ID.');
            return;
        }

        this.currentFileId = fileId;
        
        // Set the audio source with a cache-busting parameter to prevent caching issues
        const audioUrl = `/audio/${fileId}?t=${Date.now()}`;
        this.audioPlayer.src = audioUrl;
        
        // Set up the download link
        this.downloadLink.href = `/download/${fileId}`;
        
        // Show the player
        this.showPlayer();
        
        // Add event listeners for audio playback
        this.setupAudioEvents();
        
        // We won't autoplay - let the user click play instead
        // Just show a message to indicate audio is ready
        const waveEl = document.querySelector('.audio-wave');
        if (waveEl) {
            waveEl.innerHTML = '<i class="fas fa-music fa-4x text-primary"></i>';
        }
    }

    /**
     * Set up event listeners for the audio player
     */
    setupAudioEvents() {
        // Clear any existing event listeners
        const newAudioPlayer = this.audioPlayer.cloneNode(true);
        this.audioPlayer.parentNode.replaceChild(newAudioPlayer, this.audioPlayer);
        this.audioPlayer = newAudioPlayer;
        
        // Add playing/pause events to control wave animation
        this.audioPlayer.addEventListener('play', () => {
            const waveEl = document.querySelector('.audio-wave');
            if (waveEl) {
                waveEl.style.animationPlayState = 'running';
            }
        });
        
        this.audioPlayer.addEventListener('pause', () => {
            const waveEl = document.querySelector('.audio-wave');
            if (waveEl) {
                waveEl.style.animationPlayState = 'paused';
            }
        });
        
        // Add error handling
        this.audioPlayer.addEventListener('error', () => {
            this.showError('Error playing audio. Please try again.');
        });
    }
}
