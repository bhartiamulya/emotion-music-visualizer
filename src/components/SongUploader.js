import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Upload, Check, X } from 'lucide-react';

const SongUploader = ({ onLoadSongs }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [songs, setSongs] = useState({
    happy: null,
    sad: null,
    angry: null,
    calm: null,
    excited: null,
    surprised: null,
    neutral: null,
  });

  const fileInputRefs = {
    happy: useRef(null),
    sad: useRef(null),
    angry: useRef(null),
    calm: useRef(null),
    excited: useRef(null),
    surprised: useRef(null),
    neutral: useRef(null),
  };

  const emotionConfig = {
    happy: { emoji: '😊', color: '#FFD700', label: 'Happy' },
    sad: { emoji: '😢', color: '#4A90E2', label: 'Sad' },
    angry: { emoji: '😠', color: '#FF6B6B', label: 'Angry' },
    calm: { emoji: '😌', color: '#95E1D3', label: 'Calm' },
    excited: { emoji: '🤩', color: '#FF6F91', label: 'Excited' },
    surprised: { emoji: '😲', color: '#FFA500', label: 'Surprised' },
    neutral: { emoji: '😐', color: '#A0A0A0', label: 'Neutral' },
  };

  const handleFileSelect = (emotion, e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      setSongs(prev => ({ ...prev, [emotion]: file }));
    }
  };

  const handleRemoveSong = (emotion) => {
    setSongs(prev => ({ ...prev, [emotion]: null }));
    if (fileInputRefs[emotion].current) {
      fileInputRefs[emotion].current.value = '';
    }
  };

  const handleUploadAll = () => {
    const songArray = [
      songs.happy,
      songs.sad,
      songs.angry,
      songs.calm,
      songs.excited,
      songs.surprised,
      songs.neutral,
    ].filter(Boolean);

    if (songArray.length > 0) {
      onLoadSongs(songArray);
      setIsOpen(false);
      console.log(`✅ Uploaded ${songArray.length} songs`);
    } else {
      alert('Please upload at least one song!');
    }
  };

  const uploadedCount = Object.values(songs).filter(Boolean).length;

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          left: '2rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Upload size={24} color="white" />
        {uploadedCount > 0 && (
          <div style={{
            position: 'absolute',
            top: '-5px',
            right: '-5px',
            background: '#00FF00',
            color: '#000',
            borderRadius: '50%',
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: 'bold',
          }}>
            {uploadedCount}
          </div>
        )}
      </motion.button>

      {/* Upload Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            style={{
              position: 'fixed',
              left: '2rem',
              bottom: '6rem',
              width: '350px',
              maxHeight: '70vh',
              background: 'rgba(0, 0, 0, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
              zIndex: 9999,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '1.5rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Music size={24} color="#667eea" />
                <h3 style={{ margin: 0, color: 'white', fontSize: '1.2rem' }}>
                  Upload Songs
                </h3>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  padding: '0.5rem',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Song List */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '1rem',
            }}>
              {Object.entries(emotionConfig).map(([emotion, config]) => (
                <div
                  key={emotion}
                  style={{
                    marginBottom: '1rem',
                    padding: '1rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '10px',
                    border: songs[emotion] ? `2px solid ${config.color}` : '2px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.5rem',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1.5rem' }}>{config.emoji}</span>
                      <span style={{ color: 'white', fontWeight: 'bold' }}>
                        {config.label}
                      </span>
                    </div>
                    {songs[emotion] && (
                      <Check size={20} color={config.color} />
                    )}
                  </div>

                  {songs[emotion] ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.5rem',
                      background: 'rgba(0, 0, 0, 0.3)',
                      borderRadius: '5px',
                    }}>
                      <span style={{
                        color: config.color,
                        fontSize: '0.85rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        flex: 1,
                      }}>
                        {songs[emotion].name}
                      </span>
                      <button
                        onClick={() => handleRemoveSong(emotion)}
                        style={{
                          background: 'rgba(255, 0, 0, 0.2)',
                          border: 'none',
                          borderRadius: '5px',
                          padding: '0.25rem 0.5rem',
                          color: '#FF6B6B',
                          cursor: 'pointer',
                          fontSize: '0.75rem',
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileInputRefs[emotion].current?.click()}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        background: `linear-gradient(135deg, ${config.color}40 0%, ${config.color}20 100%)`,
                        border: `1px solid ${config.color}60`,
                        borderRadius: '8px',
                        color: 'white',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <Upload size={16} />
                      Choose Song
                    </button>
                  )}

                  <input
                    ref={fileInputRefs[emotion]}
                    type="file"
                    accept="audio/*"
                    onChange={(e) => handleFileSelect(emotion, e)}
                    style={{ display: 'none' }}
                  />
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{
              padding: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <button
                onClick={handleUploadAll}
                disabled={uploadedCount === 0}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: uploadedCount > 0
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  cursor: uploadedCount > 0 ? 'pointer' : 'not-allowed',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  opacity: uploadedCount > 0 ? 1 : 0.5,
                }}
              >
                Upload {uploadedCount} Song{uploadedCount !== 1 ? 's' : ''}
              </button>
              <p style={{
                textAlign: 'center',
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: '0.75rem',
                marginTop: '0.5rem',
              }}>
                Upload at least 1 song to continue
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SongUploader;
