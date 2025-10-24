import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import CircularWaveform from './CircularWaveform';

const Visualizer = ({ emotion, audioData, isPlaying }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Emotion color schemes
  const emotionColors = {
    happy: { primary: '#FFD700', secondary: '#FF6B6B', tertiary: '#4ECDC4' },
    sad: { primary: '#4A90E2', secondary: '#7B68EE', tertiary: '#9370DB' },
    angry: { primary: '#FF4444', secondary: '#FF6B35', tertiary: '#FFA500' },
    surprised: { primary: '#FF69B4', secondary: '#FFD700', tertiary: '#00CED1' },
    calm: { primary: '#87CEEB', secondary: '#98D8C8', tertiary: '#B0E0E6' },
    excited: { primary: '#FF1493', secondary: '#FF4500', tertiary: '#FFD700' },
    neutral: { primary: '#9B59B6', secondary: '#3498DB', tertiary: '#1ABC9C' },
  };

  const colors = emotionColors[emotion] || emotionColors.neutral;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50; // Reduced from 100 for better performance

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        radius: Math.random() * 3 + 1,
        color: i % 3 === 0 ? colors.primary : i % 3 === 1 ? colors.secondary : colors.tertiary,
      });
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const { frequency, bass, mid, treble, volume } = audioData;

      // Draw frequency bars
      if (isPlaying) {
        const barWidth = canvas.width / frequency.length;
        for (let i = 0; i < frequency.length; i++) {
          const barHeight = (frequency[i] / 255) * canvas.height * 0.5;
          const x = i * barWidth;
          const y = canvas.height - barHeight;

          const gradient = ctx.createLinearGradient(x, y, x, canvas.height);
          gradient.addColorStop(0, colors.primary);
          gradient.addColorStop(0.5, colors.secondary);
          gradient.addColorStop(1, colors.tertiary);

          ctx.fillStyle = gradient;
          ctx.fillRect(x, y, barWidth - 2, barHeight);
        }
      }

      // Update and draw particles based on emotion and audio
      particles.forEach((particle, index) => {
        // Emotion-based movement
        let speedMultiplier = 1;
        switch (emotion) {
          case 'happy':
          case 'excited':
            speedMultiplier = 2 + volume * 3;
            break;
          case 'calm':
            speedMultiplier = 0.5 + volume;
            break;
          case 'angry':
            speedMultiplier = 3 + bass * 4;
            break;
          case 'sad':
            speedMultiplier = 0.3 + volume * 0.5;
            break;
          case 'surprised':
            speedMultiplier = 1.5 + treble * 3;
            break;
          default:
            speedMultiplier = 1 + volume * 2;
        }

        particle.x += particle.vx * speedMultiplier;
        particle.y += particle.vy * speedMultiplier;

        // Audio reactivity
        if (isPlaying) {
          const freqIndex = Math.floor((index / particleCount) * frequency.length);
          const audioInfluence = frequency[freqIndex] / 255;
          particle.radius = 1 + audioInfluence * 5;
        }

        // Bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        // Keep particles in bounds
        particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y));

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = particle.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw connections between nearby particles
        particles.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x;
            const dy = particle.y - otherParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
              ctx.beginPath();
              ctx.moveTo(particle.x, particle.y);
              ctx.lineTo(otherParticle.x, otherParticle.y);
              ctx.strokeStyle = `rgba(255, 255, 255, ${0.2 * (1 - distance / 100)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        });
      });

      // Draw central visualization based on emotion
      drawCentralVisualization(ctx, canvas, emotion, audioData, isPlaying);

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [emotion, audioData, isPlaying, colors]);

  const drawCentralVisualization = (ctx, canvas, emotion, audioData, isPlaying) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const { bass, mid, treble, volume } = audioData;

    ctx.save();
    ctx.translate(centerX, centerY);

    // Draw emotion-specific central shape
    switch (emotion) {
      case 'happy':
        drawSunburst(ctx, 100 + volume * 100, colors, bass);
        break;
      case 'sad':
        drawRipples(ctx, 80 + volume * 80, colors, mid);
        break;
      case 'angry':
        drawSpikes(ctx, 120 + bass * 150, colors, bass);
        break;
      case 'surprised':
        drawExplosion(ctx, 100 + treble * 120, colors, treble);
        break;
      case 'calm':
        drawMandala(ctx, 90 + volume * 60, colors, mid);
        break;
      case 'excited':
        drawLightning(ctx, 100 + volume * 100, colors, bass);
        break;
      default:
        drawCircularWave(ctx, 100 + volume * 80, colors, mid);
    }

    ctx.restore();
  };

  const drawSunburst = (ctx, radius, colors, intensity) => {
    const rays = 12;
    for (let i = 0; i < rays; i++) {
      const angle = (Math.PI * 2 * i) / rays;
      const length = radius * (1 + intensity);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(angle) * length, Math.sin(angle) * length);
      ctx.strokeStyle = i % 2 === 0 ? colors.primary : colors.secondary;
      ctx.lineWidth = 3;
      ctx.shadowBlur = 20;
      ctx.shadowColor = colors.primary;
      ctx.stroke();
    }
  };

  const drawRipples = (ctx, radius, colors, intensity) => {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, radius - i * 20, 0, Math.PI * 2);
      ctx.strokeStyle = colors.primary;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.3 - i * 0.05;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };

  const drawSpikes = (ctx, radius, colors, intensity) => {
    const spikes = 8;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const angle = (Math.PI * i) / spikes;
      const length = i % 2 === 0 ? radius * (1 + intensity) : radius * 0.5;
      const x = Math.cos(angle) * length;
      const y = Math.sin(angle) * length;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = colors.primary;
    ctx.shadowBlur = 30;
    ctx.shadowColor = colors.primary;
    ctx.fill();
  };

  const drawExplosion = (ctx, radius, colors, intensity) => {
    const particles = 20;
    for (let i = 0; i < particles; i++) {
      const angle = (Math.PI * 2 * i) / particles;
      const length = radius * (0.5 + Math.random() * intensity);
      const x = Math.cos(angle) * length;
      const y = Math.sin(angle) * length;
      ctx.beginPath();
      ctx.arc(x, y, 3 + intensity * 5, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? colors.primary : i % 3 === 1 ? colors.secondary : colors.tertiary;
      ctx.shadowBlur = 15;
      ctx.shadowColor = colors.secondary;
      ctx.fill();
    }
  };

  const drawMandala = (ctx, radius, colors, intensity) => {
    const petals = 8;
    for (let i = 0; i < petals; i++) {
      const angle = (Math.PI * 2 * i) / petals;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(radius * 0.5, 0, radius * 0.4, radius * 0.2, 0, 0, Math.PI * 2);
      ctx.fillStyle = colors.primary;
      ctx.globalAlpha = 0.6;
      ctx.fill();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };

  const drawLightning = (ctx, radius, colors, intensity) => {
    const bolts = 6;
    for (let i = 0; i < bolts; i++) {
      const angle = (Math.PI * 2 * i) / bolts;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      let x = 0, y = 0;
      for (let j = 0; j < 5; j++) {
        x += Math.cos(angle + (Math.random() - 0.5) * 0.5) * (radius / 5);
        y += Math.sin(angle + (Math.random() - 0.5) * 0.5) * (radius / 5);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = colors.secondary;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 20;
      ctx.shadowColor = colors.secondary;
      ctx.stroke();
    }
  };

  const drawCircularWave = (ctx, radius, colors, intensity) => {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    gradient.addColorStop(0, colors.primary);
    gradient.addColorStop(0.5, colors.secondary);
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fill();
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', pointerEvents: 'none' }}>
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #000000 0%, #1a1a2e 100%)',
          pointerEvents: 'none',
        }}
      />
      
      {/* VLC-Style Circular Waveform */}
      <CircularWaveform audioData={audioData} emotion={emotion} isPlaying={isPlaying} />
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '3rem',
          fontWeight: 'bold',
          color: colors.primary,
          textShadow: `0 0 20px ${colors.primary}, 0 0 40px ${colors.secondary}`,
          pointerEvents: 'none',
          textTransform: 'uppercase',
          letterSpacing: '0.2em',
        }}
      >
        {emotion}
      </motion.div>
    </div>
  );
};

export default Visualizer;
