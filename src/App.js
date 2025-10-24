import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Visualizer from './components/Visualizer';
import Controls from './components/Controls';
import SongSuggestions from './components/SongSuggestions';
import SongUploader from './components/SongUploader';
import SimpleFaceOverlay from './components/SimpleFaceOverlay';
import useFaceApiEmotionDetection from './hooks/useFaceApiEmotionDetection';
import useAudioAnalyzer from './hooks/useAudioAnalyzer';

function App() {
  const {
    emotion,
    isModelLoaded,
    isCameraActive,
    videoRef,
    startCamera,
    stopCamera,
  } = useFaceApiEmotionDetection();

  const {
    isPlaying,
    audioData,
    audioElementRef,
    uploadedSongs,
    currentSongIndex,
    initAudio,
    play,
    pause,
    loadAudio,
    loadMultipleAudios,
    switchSongByEmotion,
  } = useAudioAnalyzer();

  useEffect(() => {
    // Initialize audio element
    const audioElement = document.getElementById('audio-player');
    if (audioElement) {
      initAudio(audioElement);
    }
  }, [initAudio]);

  // Auto-switch songs based on emotion change
  useEffect(() => {
    if (emotion) {
      console.log(`🎭 Emotion detected: ${emotion}`);
      if (uploadedSongs.length > 0 && isPlaying) {
        switchSongByEmotion(emotion);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emotion]);

  // Debug camera state
  useEffect(() => {
    console.log('📹 Camera state changed:', { isCameraActive, isModelLoaded });
  }, [isCameraActive, isModelLoaded]);

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      {/* Camera Preview - Always render video element */}
      <div
        style={{
          position: 'fixed',
          top: '2rem',
          right: '2rem',
          width: '400px',
          height: '300px',
          borderRadius: '15px',
          border: isCameraActive ? '2px solid rgba(0, 255, 0, 0.5)' : '2px solid rgba(255, 255, 255, 0.2)',
          boxShadow: isCameraActive ? '0 8px 32px rgba(0, 255, 0, 0.3)' : '0 8px 32px rgba(0, 0, 0, 0.5)',
          overflow: 'hidden',
          zIndex: 10000,
          background: '#000',
          display: isCameraActive ? 'block' : 'none',
        }}
      >
        <video
          ref={videoRef}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scaleX(-1)',
          }}
          autoPlay
          playsInline
          muted
        />
        <SimpleFaceOverlay emotion={emotion} isCameraActive={isCameraActive} />
        
        {/* Debug info */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          background: 'rgba(0,0,0,0.9)',
          color: 'white',
          padding: '5px 10px',
          fontSize: '11px',
          fontFamily: 'monospace',
        }}>
          <div>{isCameraActive ? '✅ Camera ON' : '❌ Camera OFF'}</div>
          <div>Video: {videoRef.current?.videoWidth || 0}x{videoRef.current?.videoHeight || 0}</div>
          <div>Ready: {videoRef.current?.readyState || 0}/4</div>
          <div>Emotion: {emotion || 'null'}</div>
        </div>
      </div>

      {/* Hidden audio element */}
      <audio id="audio-player" style={{ display: 'none' }} />

      {/* Loading Screen */}
      <AnimatePresence>
        {!isModelLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 9999,
              color: 'white',
            }}
          >
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                width: '80px',
                height: '80px',
                border: '4px solid rgba(255, 255, 255, 0.1)',
                borderTop: '4px solid #3498DB',
                borderRadius: '50%',
                marginBottom: '2rem',
              }}
            />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              Loading ML Model
            </h2>
            <p style={{ fontSize: '1rem', opacity: 0.7 }}>
              Initializing TensorFlow.js and Face Detection...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Visualizer */}
      {isModelLoaded && (
        <>
          <Visualizer emotion={emotion} audioData={audioData} isPlaying={isPlaying} />

          {/* Controls */}
          <Controls
            isPlaying={isPlaying}
            isCameraActive={isCameraActive}
            isModelLoaded={isModelLoaded}
            emotion={emotion}
            onPlay={play}
            onPause={pause}
            onLoadAudio={loadAudio}
            onLoadMultiple={loadMultipleAudios}
            onStartCamera={startCamera}
            onStopCamera={stopCamera}
          />

          {/* Info Panel */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            style={{
              position: 'fixed',
              top: '2rem',
              left: '2rem',
              padding: '1.5rem',
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(10px)',
              borderRadius: '15px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'white',
              maxWidth: '300px',
              zIndex: 1000,
            }}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              🎵 Emotion Music Visualizer
            </h3>
            <div style={{ fontSize: '0.9rem', lineHeight: '1.6', opacity: 0.9 }}>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Status:</strong> {isCameraActive ? '📹 Camera Active' : '📷 Camera Off'}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Music:</strong> {isPlaying ? '🎵 Playing' : '⏸️ Paused'}
              </p>
              <p style={{ marginBottom: '0.5rem' }}>
                <strong>Emotion:</strong> {emotion}
              </p>
              {uploadedSongs.length > 0 && (
                <>
                  <p style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <strong>Now Playing:</strong><br />
                    {uploadedSongs[currentSongIndex]?.name.substring(0, 25)}...
                  </p>
                  <p style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                    <strong>Playlist:</strong> {uploadedSongs.length} songs
                  </p>
                </>
              )}
              <div style={{ marginTop: '1rem', fontSize: '0.8rem', opacity: 0.7 }}>
                <p>• Upload multiple songs</p>
                <p>• Enable camera for emotion detection</p>
                <p>• Songs auto-switch based on mood!</p>
              </div>
            </div>
          </motion.div>

          {/* Camera Emotion Label */}
          {isCameraActive && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              style={{
                position: 'fixed',
                top: '21rem',
                right: '2rem',
                padding: '0.5rem 1rem',
                background: 'rgba(0, 0, 0, 0.8)',
                backdropFilter: 'blur(10px)',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontSize: '0.85rem',
                color: 'white',
                textAlign: 'center',
                zIndex: 1001,
                fontWeight: 'bold',
              }}
            >
              Detecting: {emotion || 'Waiting...'}
            </motion.div>
          )}

          {/* Audio Info */}
          {isPlaying && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              style={{
                position: 'fixed',
                bottom: '8rem',
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '1rem 2rem',
                background: 'rgba(0, 0, 0, 0.7)',
                backdropFilter: 'blur(10px)',
                borderRadius: '15px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'white',
                display: 'flex',
                gap: '2rem',
                fontSize: '0.9rem',
                zIndex: 1000,
              }}
            >
              <div>
                <strong>Bass:</strong> {Math.round(audioData.bass * 100)}%
              </div>
              <div>
                <strong>Mid:</strong> {Math.round(audioData.mid * 100)}%
              </div>
              <div>
                <strong>Treble:</strong> {Math.round(audioData.treble * 100)}%
              </div>
              <div>
                <strong>Volume:</strong> {Math.round(audioData.volume * 100)}%
              </div>
            </motion.div>
          )}

          {/* Song Suggestions Panel */}
          <SongSuggestions />
          
          {/* Song Uploader */}
          <SongUploader onLoadSongs={loadMultipleAudios} />
        </>
      )}
    </div>
  );
}

export default App;
