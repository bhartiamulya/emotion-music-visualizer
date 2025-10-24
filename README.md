#  Emotion-Based Music Visualizer

A real-time music visualizer that uses facial expression recognition to detect emotions and automatically switches songs to match your mood. Features dynamic audio-reactive visualizations with a VLC-style circular waveform.

## Features

- **Facial Expression Recognition**: Uses face-api.js to detect emotions in real-time
- **Automatic Song Switching**: Changes music based on detected emotion (with 2-second stability delay)
- **7 Emotion Detection**: Happy, Sad, Angry, Surprised, Calm, Excited, Neutral
- **VLC-Style Circular Waveform**: Classic circular audio visualization
- **Real-Time Audio Analysis**: Web Audio API for frequency and volume detection
- **Individual Song Upload**: Upload separate songs for each emotion
- **Privacy-First**: All processing happens locally in your browser

##  Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Modern web browser with camera access
- Audio files for visualization

### Installation

1. Navigate to the project directory:
```bash
cd emotion-music-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

##  How to Use

1. **Start the app**: `npm start`
2. **Upload songs**: Click the purple upload button (bottom-left) to upload audio files for each emotion
3. **Enable camera**: Click the camera button to start emotion detection
4. **Play music**: Click the play button
5. **Change expressions**: Smile, frown, or show surprise - songs will automatically switch after holding the expression for 2 seconds

##  How It Works

The app uses **face-api.js** to detect facial expressions and map them to emotions. The Web Audio API analyzes audio in real-time to create frequency-based visualizations. Songs are automatically switched when your emotion changes and remains stable for 2 seconds.

##  Technologies Used

- **React 18**: Modern UI framework
- **face-api.js**: Facial expression recognition
- **Web Audio API**: Real-time audio analysis
- **Framer Motion**: Smooth animations
- **Canvas API**: High-performance graphics
- **Lucide React**: Beautiful icons


