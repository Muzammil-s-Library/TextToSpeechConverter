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
     * @param {HTMLElement} downloadLink - The download button element
     */
    constructor(playerContainer, emptyState, loadingState, errorState, errorMessage, downloadLink) {
        this.playerContainer = playerContainer;
        this.emptyState = emptyState;
        this.loadingState = loadingState;
        this.errorState = errorState;
        this.errorMessage = errorMessage;
        this.downloadLink = downloadLink;
        this.currentFileId = null;
        this.audioUrl = null;
        
        // Create a hidden audio element for playback
        this.hiddenAudio = new Audio();
        
        // Set up play button event listener
        this.playButton = document.getElementById('play-button');
        if (this.playButton) {
            this.playButton.addEventListener('click', () => this.playAudio());
        }
    }

    /**
     * Reset the UI state
     */
    resetState() {
        this.playerContainer.classList.add('d-none');
        this.emptyState.classList.add('d-none');
        this.loadingState.classList.add('d-none');
        this.errorState.classList.add('d-none');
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
        this.audioUrl = `/audio/${fileId}?t=${Date.now()}`;
        
        // Set up the download link
        this.downloadLink.href = `/download/${fileId}`;
        
        // Show the player
        this.showPlayer();
        
        // Set up audio event listeners
        this.setupAudioEvents();
        
        // Update the UI to indicate audio is ready
        const waveEl = document.querySelector('.audio-wave');
        if (waveEl) {
            waveEl.innerHTML = '<i class="fas fa-music fa-4x text-primary"></i>';
        }
        
        // Update play button
        if (this.playButton) {
            this.playButton.innerHTML = '<i class="fas fa-play me-2"></i>Play Audio';
            this.playButton.disabled = false;
        }
    }
    
    /**
     * Play the audio
     */
    playAudio() {
        if (!this.audioUrl) {
            this.showError('No audio available to play.');
            return;
        }
        
        try {
            // Set the source and load the audio
            this.hiddenAudio.src = this.audioUrl;
            this.hiddenAudio.load();
            
            // Play the audio
            const playPromise = this.hiddenAudio.play();
            
            if (playPromise) {
                playPromise.then(() => {
                    // Audio is playing
                    if (this.playButton) {
                        this.playButton.innerHTML = '<i class="fas fa-pause me-2"></i>Pause Audio';
                    }
                    
                    // Start animation
                    const waveEl = document.querySelector('.audio-wave');
                    if (waveEl) {
                        waveEl.style.animationPlayState = 'running';
                    }
                }).catch(error => {
                    console.error('Error playing audio:', error);
                    this.showError('Error playing audio. Please try downloading instead.');
                });
            }
        } catch (error) {
            console.error('Error setting up audio:', error);
            this.showError('Error playing audio. Please try downloading instead.');
        }
    }

    /**
     * Set up event listeners for the audio player
     */
    setupAudioEvents() {
        // Clear any existing event listeners
        this.hiddenAudio.pause();
        this.hiddenAudio = new Audio();
        
        // Add event listeners
        this.hiddenAudio.addEventListener('ended', () => {
            // Reset play button when audio ends
            if (this.playButton) {
                this.playButton.innerHTML = '<i class="fas fa-play me-2"></i>Play Audio';
            }
            
            // Stop animation
            const waveEl = document.querySelector('.audio-wave');
            if (waveEl) {
                waveEl.style.animationPlayState = 'paused';
            }
        });
        
        this.hiddenAudio.addEventListener('pause', () => {
            // Update button when audio is paused
            if (this.playButton) {
                this.playButton.innerHTML = '<i class="fas fa-play me-2"></i>Play Audio';
            }
            
            // Stop animation
            const waveEl = document.querySelector('.audio-wave');
            if (waveEl) {
                waveEl.style.animationPlayState = 'paused';
            }
        });
        
        this.hiddenAudio.addEventListener('play', () => {
            // Update button when audio is playing
            if (this.playButton) {
                this.playButton.innerHTML = '<i class="fas fa-pause me-2"></i>Pause Audio';
            }
            
            // Start animation
            const waveEl = document.querySelector('.audio-wave');
            if (waveEl) {
                waveEl.style.animationPlayState = 'running';
            }
        });
        
        this.hiddenAudio.addEventListener('error', () => {
            this.showError('Error playing audio. Please try downloading instead.');
        });
        
        // Set up play button to toggle play/pause
        if (this.playButton) {
            this.playButton.addEventListener('click', () => {
                if (this.hiddenAudio.paused) {
                    this.hiddenAudio.play().catch(error => {
                        console.error('Error playing audio:', error);
                        this.showError('Error playing audio. Please try downloading instead.');
                    });
                } else {
                    this.hiddenAudio.pause();
                }
            });
        }
    }
}
