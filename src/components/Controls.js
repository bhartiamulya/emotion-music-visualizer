import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Video, VideoOff, Loader } from 'lucide-react';

const Controls = ({
  isPlaying,
  isCameraActive,
  isModelLoaded,
  emotion,
  onPlay,
  onPause,
  onStartCamera,
  onStopCamera,
}) => {

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '1rem',
        alignItems: 'center',
        padding: '1.5rem 2rem',
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        borderRadius: '50px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        zIndex: 9999,
        pointerEvents: 'auto',
      }}
    >
      {/* Camera Control */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          console.log('Camera button clicked!', { isCameraActive, isModelLoaded });
          if (isCameraActive) {
            onStopCamera();
          } else {
            onStartCamera();
          }
        }}
        disabled={!isModelLoaded}
        style={{
          padding: '0.75rem',
          background: isCameraActive
            ? 'linear-gradient(135deg, #FF6B6B 0%, #FF4444 100%)'
            : 'linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)',
          border: 'none',
          borderRadius: '50%',
          cursor: isModelLoaded ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: isModelLoaded ? 1 : 0.5,
          pointerEvents: 'auto',
          zIndex: 10,
        }}
      >
        {!isModelLoaded ? (
          <Loader size={24} color="white" className="animate-spin" />
        ) : isCameraActive ? (
          <VideoOff size={24} color="white" />
        ) : (
          <Video size={24} color="white" />
        )}
      </motion.button>

      {/* Play/Pause */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.stopPropagation();
          console.log('Play button clicked!');
          if (isPlaying) {
            onPause();
          } else {
            onPlay();
          }
        }}
        style={{
          padding: '1rem',
          background: 'linear-gradient(135deg, #3498DB 0%, #2980B9 100%)',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(52, 152, 219, 0.4)',
          pointerEvents: 'auto',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {isPlaying ? <Pause size={28} color="white" /> : <Play size={28} color="white" />}
      </motion.button>

      {/* Emotion Display */}
      {emotion && (
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            padding: '0.75rem 1.5rem',
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%)',
            borderRadius: '25px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontWeight: 'bold',
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            minWidth: '120px',
            textAlign: 'center',
          }}
        >
          {emotion}
        </motion.div>
      )}
    </motion.div>
  );
};

export default Controls;
