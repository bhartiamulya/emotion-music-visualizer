import React, { useEffect, useRef } from 'react';

const CircularWaveform = ({ audioData, emotion, isPlaying }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const rotationRef = useRef(0);

  // Emotion color schemes
  const emotionColors = {
    happy: ['#FFD700', '#FF6B6B', '#4ECDC4', '#FFA500'],
    sad: ['#4A90E2', '#7B68EE', '#9370DB', '#6495ED'],
    angry: ['#FF4444', '#FF6B35', '#FFA500', '#DC143C'],
    surprised: ['#FF69B4', '#FFD700', '#00CED1', '#FF1493'],
    calm: ['#87CEEB', '#98D8C8', '#B0E0E6', '#ADD8E6'],
    excited: ['#FF1493', '#FF4500', '#FFD700', '#FF69B4'],
    neutral: ['#9B59B6', '#3498DB', '#1ABC9C', '#E74C3C'],
  };

  const colors = emotionColors[emotion] || emotionColors.neutral;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const baseRadius = Math.min(centerX, centerY) * 0.3;

    const draw = () => {
      // Clear canvas with fade effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (!isPlaying) {
        // Draw static circle when not playing
        ctx.beginPath();
        ctx.arc(centerX, centerY, baseRadius, 0, Math.PI * 2);
        ctx.strokeStyle = colors[0];
        ctx.lineWidth = 2;
        ctx.stroke();
        return;
      }

      const { frequency } = audioData;
      const barCount = 64; // Reduced from 128 for better performance
      
      // Update rotation
      rotationRef.current += 0.01;

      // Draw multiple circular waveforms (VLC style)
      for (let layer = 0; layer < 3; layer++) {
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(rotationRef.current + layer * 0.5);

        const layerRadius = baseRadius + layer * 30;
        const colorIndex = layer % colors.length;

        for (let i = 0; i < barCount; i++) {
          const angle = (Math.PI * 2 * i) / barCount;
          const freqIndex = Math.floor((i / barCount) * frequency.length);
          const amplitude = frequency[freqIndex] / 255;
          
          // Calculate bar length based on audio
          const barLength = amplitude * 50 * (1 + layer * 0.3);
          
          // Start point on circle
          const x1 = Math.cos(angle) * layerRadius;
          const y1 = Math.sin(angle) * layerRadius;
          
          // End point extending outward
          const x2 = Math.cos(angle) * (layerRadius + barLength);
          const y2 = Math.sin(angle) * (layerRadius + barLength);

          // Draw line
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          
          // Create gradient for each bar
          const gradient = ctx.createLinearGradient(x1, y1, x2, y2);
          gradient.addColorStop(0, colors[colorIndex]);
          gradient.addColorStop(1, colors[(colorIndex + 1) % colors.length]);
          
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.shadowBlur = 10;
          ctx.shadowColor = colors[colorIndex];
          ctx.stroke();
        }

        ctx.restore();
      }

      // Draw center glow
      const glowSize = baseRadius * 0.5 + (audioData.volume * 30);
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowSize);
      gradient.addColorStop(0, colors[0] + '80');
      gradient.addColorStop(0.5, colors[1] + '40');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, glowSize, 0, Math.PI * 2);
      ctx.fill();

      // Draw connecting circles
      for (let i = 0; i < 3; i++) {
        const radius = baseRadius + i * 30 + audioData.bass * 20;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = colors[i % colors.length] + '40';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [audioData, emotion, isPlaying, colors]);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={600}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }}
    />
  );
};

export default CircularWaveform;
