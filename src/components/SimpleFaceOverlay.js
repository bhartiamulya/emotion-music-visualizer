import React from 'react';
import { motion } from 'framer-motion';

const SimpleFaceOverlay = ({ emotion, isCameraActive }) => {
  if (!isCameraActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    >
      {/* Green scanning lines */}
      <motion.div
        animate={{
          top: ['0%', '100%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          left: 0,
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #00FF00, transparent)',
          boxShadow: '0 0 10px #00FF00',
        }}
      />

      {/* Corner brackets */}
      <svg
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      >
        {/* Top-left */}
        <path
          d="M 20 10 L 10 10 L 10 20"
          stroke="#00FF00"
          strokeWidth="3"
          fill="none"
        />
        {/* Top-right */}
        <path
          d="M 180 10 L 190 10 L 190 20"
          stroke="#00FF00"
          strokeWidth="3"
          fill="none"
        />
        {/* Bottom-left */}
        <path
          d="M 10 130 L 10 140 L 20 140"
          stroke="#00FF00"
          strokeWidth="3"
          fill="none"
        />
        {/* Bottom-right */}
        <path
          d="M 190 130 L 190 140 L 180 140"
          stroke="#00FF00"
          strokeWidth="3"
          fill="none"
        />
      </svg>

      {/* Status indicator */}
      <div
        style={{
          position: 'absolute',
          top: '5px',
          left: '5px',
          padding: '3px 8px',
          background: 'rgba(0, 255, 0, 0.9)',
          color: '#000',
          fontSize: '10px',
          fontWeight: 'bold',
          borderRadius: '3px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: '#000',
          }}
        />
        TRACKING
      </div>

      {/* Emotion display */}
      <div
        style={{
          position: 'absolute',
          bottom: '5px',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '4px 10px',
          background: 'rgba(0, 0, 0, 0.8)',
          color: '#00FF00',
          fontSize: '11px',
          fontWeight: 'bold',
          borderRadius: '10px',
          border: '1px solid #00FF00',
          textTransform: 'uppercase',
        }}
      >
        {emotion}
      </div>
    </motion.div>
  );
};

export default SimpleFaceOverlay;
