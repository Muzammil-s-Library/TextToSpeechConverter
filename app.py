import os
import logging
import uuid
import time
from flask import Flask, render_template, request, jsonify, send_file, session
from gtts import gTTS
from io import BytesIO
import tempfile
import shutil

# Set up logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "dev-secret-key")

# Create a temporary directory to store audio files
TEMP_DIR = tempfile.mkdtemp()
logger.debug(f"Created temporary directory: {TEMP_DIR}")

# Store user files in memory for quick access
audio_files = {}

# Clean up temporary files older than 30 minutes
def cleanup_old_files():
    """Clean up files older than 30 minutes to prevent storage issues"""
    current_time = time.time()
    for file_id, file_info in list(audio_files.items()):
        if current_time - file_info['created_at'] > 1800:  # 30 minutes
            try:
                file_path = file_info['file_path']
                if os.path.exists(file_path):
                    os.remove(file_path)
                del audio_files[file_id]
                logger.debug(f"Removed old file: {file_id}")
            except Exception as e:
                logger.error(f"Error removing file {file_id}: {e}")

@app.route('/')
def index():
    """Render the main page"""
    return render_template('index.html')

@app.route('/convert', methods=['POST'])
def convert_text():
    """Convert text to speech and return the audio file ID"""
    try:
        # Clean up old files
        cleanup_old_files()
        
        # Get the input text and language from the form
        text = request.form.get('text', '').strip()
        language = request.form.get('language', 'en')
        slow_speed = request.form.get('slow', 'false') == 'true'
        
        # Validate input
        if not text:
            return jsonify({'error': 'No text provided'}), 400
            
        # Generate a unique file ID
        file_id = str(uuid.uuid4())
        
        # Create a temporary file path
        file_path = os.path.join(TEMP_DIR, f"{file_id}.mp3")
        
        logger.debug(f"Converting text to speech: {text[:30]}...")
        
        # Convert text to speech
        tts = gTTS(text=text, lang=language, slow=slow_speed)
        tts.save(file_path)
        
        # Store the file info
        audio_files[file_id] = {
            'file_path': file_path,
            'file_name': f"text_to_speech_{int(time.time())}.mp3",
            'created_at': time.time()
        }
        
        return jsonify({
            'success': True,
            'file_id': file_id
        })
        
    except Exception as e:
        logger.error(f"Error converting text: {str(e)}")
        return jsonify({'error': f"Error: {str(e)}"}), 500

@app.route('/audio/<file_id>')
def get_audio(file_id):
    """Stream the audio file for playback"""
    if file_id in audio_files:
        file_path = audio_files[file_id]['file_path']
        try:
            return send_file(
                file_path, 
                mimetype='audio/mp3',
                as_attachment=False
            )
        except Exception as e:
            logger.error(f"Error serving audio file {file_id}: {str(e)}")
            return jsonify({'error': 'Error serving audio file'}), 500
    else:
        return jsonify({'error': 'File not found'}), 404

@app.route('/download/<file_id>')
def download_audio(file_id):
    """Download the audio file"""
    if file_id in audio_files:
        file_info = audio_files[file_id]
        file_path = file_info['file_path']
        file_name = file_info['file_name']
        try:
            return send_file(
                file_path, 
                mimetype='audio/mp3',
                as_attachment=True,
                download_name=file_name
            )
        except Exception as e:
            logger.error(f"Error downloading file {file_id}: {str(e)}")
            return jsonify({'error': 'Error downloading file'}), 500
    else:
        return jsonify({'error': 'File not found'}), 404

@app.teardown_appcontext
def cleanup_temp_dir(error):
    """Clean up the temporary directory when the app shuts down"""
    try:
        shutil.rmtree(TEMP_DIR)
        logger.debug(f"Removed temporary directory: {TEMP_DIR}")
    except Exception as e:
        logger.error(f"Error removing temporary directory: {str(e)}")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
