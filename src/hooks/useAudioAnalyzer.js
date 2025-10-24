import { useState, useRef, useEffect } from 'react';

const useAudioAnalyzer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [uploadedSongs, setUploadedSongs] = useState([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentEmotion, setCurrentEmotion] = useState('neutral');
  const [audioData, setAudioData] = useState({
    frequency: new Uint8Array(128),
    timeDomain: new Uint8Array(128),
    bass: 0,
    mid: 0,
    treble: 0,
    volume: 0,
  });

  const audioContextRef = useRef(null);
  const analyzerRef = useRef(null);
  const audioElementRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);
  const lastEmotionChangeRef = useRef(Date.now());
  const emotionDebounceMs = 2000; // Wait 2 seconds before switching

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      // Don't close AudioContext - causes errors on re-render
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.suspend();
      }
    };
  }, []);

  const initAudio = (audioElement) => {
    if (!audioElement) return;
    
    audioElementRef.current = audioElement;
    
    try {
      // Only create context once
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      // Only create analyzer once
      if (!analyzerRef.current) {
        analyzerRef.current = audioContextRef.current.createAnalyser();
        analyzerRef.current.fftSize = 256;
      }

      // Only create source once
      if (!sourceRef.current) {
        sourceRef.current = audioContextRef.current.createMediaElementSource(audioElement);
        sourceRef.current.connect(analyzerRef.current);
        analyzerRef.current.connect(audioContextRef.current.destination);
        console.log('✅ Audio initialized');
      }
    } catch (error) {
      console.error('❌ Error initializing audio:', error);
    }
  };

  const analyzeAudio = () => {
    if (!analyzerRef.current) {
      animationRef.current = requestAnimationFrame(analyzeAudio);
      return;
    }

    const bufferLength = analyzerRef.current.frequencyBinCount;
    const frequencyData = new Uint8Array(bufferLength);
    const timeDomainData = new Uint8Array(bufferLength);

    analyzerRef.current.getByteFrequencyData(frequencyData);
    analyzerRef.current.getByteTimeDomainData(timeDomainData);

    // Calculate frequency ranges
    const bass = frequencyData.slice(0, bufferLength / 4).reduce((a, b) => a + b, 0) / (bufferLength / 4);
    const mid = frequencyData.slice(bufferLength / 4, bufferLength / 2).reduce((a, b) => a + b, 0) / (bufferLength / 4);
    const treble = frequencyData.slice(bufferLength / 2).reduce((a, b) => a + b, 0) / (bufferLength / 2);
    const volume = frequencyData.reduce((a, b) => a + b, 0) / bufferLength;

    setAudioData({
      frequency: frequencyData,
      timeDomain: timeDomainData,
      bass: bass / 255,
      mid: mid / 255,
      treble: treble / 255,
      volume: volume / 255,
    });

    animationRef.current = requestAnimationFrame(analyzeAudio);
  };

  const play = () => {
    if (audioElementRef.current) {
      audioElementRef.current.play()
        .then(() => {
          console.log('▶️ Playing');
          setIsPlaying(true);
          if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume();
          }
          analyzeAudio();
        })
        .catch(err => {
          console.error('❌ Play error:', err.message);
          setIsPlaying(false);
        });
    }
  };

  const pause = () => {
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      setIsPlaying(false);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  };

  const loadAudio = (file) => {
    if (audioElementRef.current) {
      const url = URL.createObjectURL(file);
      const songData = { name: file.name, url: url, file: file };
      
      setUploadedSongs(prev => [...prev, songData]);
      audioElementRef.current.src = url;
      
      audioElementRef.current.onloadeddata = () => {
        console.log('🎵 Loaded:', file.name);
        play();
      };
      
      audioElementRef.current.onerror = (e) => {
        console.error('❌ Load error:', file.name);
      };
    }
  };

  const loadMultipleAudios = (files) => {
    const songList = Array.from(files).map(file => ({
      name: file.name,
      url: URL.createObjectURL(file),
      file: file
    }));
    
    setUploadedSongs(songList);
    
    if (songList.length > 0 && audioElementRef.current) {
      audioElementRef.current.src = songList[0].url;
      setCurrentSongIndex(0);
      audioElementRef.current.onloadeddata = () => {
        play();
      };
    }
  };

  const switchSongByEmotion = (emotion) => {
    if (uploadedSongs.length === 0) return;
    
    // Map emotions to song indices
    const emotionMap = {
      happy: 0,
      sad: 1,
      angry: 2,
      calm: 3,
      excited: 4,
      surprised: 5,
      neutral: 6,
    };
    
    const targetIndex = emotionMap[emotion] % uploadedSongs.length;
    
    // Switch immediately if emotion changed
    if (targetIndex !== currentSongIndex && audioElementRef.current) {
      console.log(`🎵 SWITCHING: ${emotion} → Song ${targetIndex + 1}`);
      setCurrentEmotion(emotion);
      
      const wasPlaying = isPlaying;
      audioElementRef.current.src = uploadedSongs[targetIndex].url;
      setCurrentSongIndex(targetIndex);
      
      if (wasPlaying) {
        audioElementRef.current.onloadeddata = () => {
          play();
        };
      }
    }
  };

  return {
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
  };
};

export default useAudioAnalyzer;
