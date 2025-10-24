import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, ChevronDown } from 'lucide-react';
import { musicLibrary } from '../data/musicLibrary';

const SongSuggestions = () => {
  const [isOpen, setIsOpen] = useState(false);

  const emotionEmojis = {
    happy: '😊',
    sad: '😢',
    angry: '😠',
    calm: '😌',
    excited: '🤩',
    surprised: '😲',
    neutral: '😐',
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          padding: '1rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none',
          borderRadius: '50%',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
          marginLeft: 'auto',
        }}
      >
        {isOpen ? <ChevronDown size={24} color="white" /> : <Music size={24} color="white" />}
      </motion.button>

      {/* Suggestions Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            style={{
              position: 'absolute',
              bottom: '5rem',
              right: 0,
              width: '400px',
              maxHeight: '70vh',
              overflowY: 'auto',
              background: 'rgba(0, 0, 0, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.8)',
              padding: '1.5rem',
            }}
          >
            <h3 style={{ 
              color: 'white', 
              marginBottom: '1rem', 
              fontSize: '1.3rem',
              fontWeight: 'bold',
              textAlign: 'center',
            }}>
              🎵 Suggested Songs by Emotion
            </h3>
            
            <p style={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '0.85rem',
              marginBottom: '1.5rem',
              textAlign: 'center',
            }}>
              Download these songs and upload them to the app!
            </p>

            {Object.entries(musicLibrary).map(([emotion, songs]) => (
              <div key={emotion} style={{ marginBottom: '1.5rem' }}>
                <h4 style={{
                  color: 'white',
                  fontSize: '1.1rem',
                  marginBottom: '0.75rem',
                  textTransform: 'capitalize',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}>
                  <span style={{ fontSize: '1.5rem' }}>{emotionEmojis[emotion]}</span>
                  {emotion}
                </h4>
                
                {songs.map((song, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      padding: '0.75rem',
                      borderRadius: '10px',
                      marginBottom: '0.5rem',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <div style={{
                      color: 'white',
                      fontSize: '0.9rem',
                      fontWeight: 'bold',
                      marginBottom: '0.25rem',
                    }}>
                      {song.name}
                    </div>
                    <div style={{
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontSize: '0.75rem',
                    }}>
                      {song.artist} • {song.genre}
                    </div>
                    <div style={{
                      color: 'rgba(255, 255, 255, 0.5)',
                      fontSize: '0.7rem',
                      marginTop: '0.25rem',
                      fontStyle: 'italic',
                    }}>
                      {song.description}
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}

            <div style={{
              marginTop: '1.5rem',
              padding: '1rem',
              background: 'rgba(102, 126, 234, 0.2)',
              borderRadius: '10px',
              border: '1px solid rgba(102, 126, 234, 0.3)',
            }}>
              <p style={{
                color: 'white',
                fontSize: '0.85rem',
                lineHeight: '1.5',
                margin: 0,
              }}>
                💡 <strong>Tip:</strong> Download these songs from Spotify, YouTube Music, or Apple Music, 
                then upload them to the app. The app will automatically switch songs based on your detected emotion!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SongSuggestions;
