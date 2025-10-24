import { useState, useEffect, useRef } from 'react';
import * as faceapi from '@vladmandic/face-api';

const useFaceApiEmotionDetection = () => {
  const [emotion, setEmotion] = useState(null);
  const [isModelLoaded, setIsModelLoaded] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef(null);
  const animationRef = useRef(null);
  const lastEmotionChangeRef = useRef(Date.now());
  const pendingEmotionRef = useRef(null);

  // Load face-api models
  useEffect(() => {
    const loadModels = async () => {
      try {
        console.log('🔄 Loading face-api.js models...');
        const MODEL_URL = '/models';
        
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        
        console.log('✅ Face-api models loaded!');
        setIsModelLoaded(true);
      } catch (error) {
        console.error('❌ Error loading models:', error);
        console.log('⚠️ Trying alternative: loading from CDN...');
        
        try {
          const CDN_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';
          await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(CDN_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(CDN_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(CDN_URL),
          ]);
          console.log('✅ Models loaded from CDN!');
          setIsModelLoaded(true);
        } catch (cdnError) {
          console.error('❌ CDN loading failed:', cdnError);
        }
      }
    };

    loadModels();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Start camera
  const startCamera = async () => {
    try {
      console.log('📹 Starting camera...');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user' 
        }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        setIsCameraActive(true);
        console.log('✅ Camera active');
        
        setTimeout(() => {
          detectEmotion();
        }, 1000);
      }
    } catch (error) {
      console.error('❌ Camera error:', error);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      setIsCameraActive(false);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }
  };

  // Map face-api expressions to our emotions
  const mapExpressionToEmotion = (expressions) => {
    const emotions = {
      happy: expressions.happy,
      sad: expressions.sad,
      angry: expressions.angry,
      neutral: expressions.neutral,
      surprised: expressions.surprised,
    };

    // Find dominant emotion
    let maxEmotion = 'neutral';
    let maxValue = 0;

    for (const [emotion, value] of Object.entries(emotions)) {
      if (value > maxValue) {
        maxValue = value;
        maxEmotion = emotion;
      }
    }

    // Map to our emotion set
    if (maxEmotion === 'happy' && maxValue > 0.6) {
      return maxValue > 0.8 ? 'excited' : 'happy';
    } else if (maxEmotion === 'neutral' && expressions.happy > 0.3) {
      return 'calm';
    }

    return maxEmotion;
  };

  // Detect emotion from video
  const detectEmotion = async () => {
    if (!videoRef.current || videoRef.current.readyState < 2) {
      animationRef.current = requestAnimationFrame(detectEmotion);
      return;
    }

    try {
      const detections = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceExpressions();

      if (detections) {
        console.log('✅ FACE DETECTED!');
        console.log('Expressions:', detections.expressions);
        
        const detectedEmotion = mapExpressionToEmotion(detections.expressions);
        
        // Only change emotion if it's been stable for 2 seconds
        if (detectedEmotion !== emotion) {
          const now = Date.now();
          
          // If this is a new emotion, start the timer
          if (pendingEmotionRef.current !== detectedEmotion) {
            pendingEmotionRef.current = detectedEmotion;
            lastEmotionChangeRef.current = now;
            console.log(`⏱️ Emotion changing to ${detectedEmotion}, waiting 2 seconds...`);
          } 
          // If emotion has been stable for 2 seconds, apply it
          else if (now - lastEmotionChangeRef.current >= 2000) {
            console.log(`🔄 ${emotion || 'none'} → ${detectedEmotion}`);
            setEmotion(detectedEmotion);
            pendingEmotionRef.current = null;
          }
        } else {
          // Reset pending if we're back to current emotion
          pendingEmotionRef.current = null;
        }
      } else {
        if (Math.random() < 0.02) {
          console.log('⚠️ No face detected');
        }
      }
    } catch (error) {
      console.error('❌ Detection error:', error);
    }

    animationRef.current = requestAnimationFrame(detectEmotion);
  };

  return {
    emotion,
    isModelLoaded,
    isCameraActive,
    videoRef,
    startCamera,
    stopCamera,
  };
};

export default useFaceApiEmotionDetection;
