import { useEffect, useRef } from 'react';
import './ParticleBackground.css';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const paletteDark = ['14, 116, 144', '91, 33, 182', '131, 24, 77'];
    const paletteLight = ['15, 23, 42', '55, 48, 163', '17, 94, 89'];

    const particles = [];
    const mouse = { x: null, y: null, radius: 140 };

    const getTargetCount = () => {
      const cap = width < 768 ? 36 : 72;
      return Math.min(cap, Math.max(18, Math.floor((width * height) / 19000)));
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseSize = Math.random() * 1.8 + 0.9;
        this.size = this.baseSize;
        this.speedX = (Math.random() - 0.5) * 0.45;
        this.speedY = (Math.random() - 0.5) * 0.45;
        this.colorIndex = Math.floor(Math.random() * 3);
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance > 0 && distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x += (dx / distance) * force * 0.9;
            this.y += (dy / distance) * force * 0.9;
            this.size = this.baseSize * (1 + force * 1.3);
          } else if (this.size > this.baseSize) {
            this.size = Math.max(this.baseSize, this.size - 0.08);
          }
        }
      }

      draw(theme) {
        const palette = theme === 'dark' ? paletteDark : paletteLight;
        const alpha = theme === 'dark' ? 0.28 : 0.42;
        ctx.fillStyle = `rgba(${palette[this.colorIndex]}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles.length = 0;
      const count = getTargetCount();
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }
    };

    const renderFrame = (animateMotion) => {
      ctx.clearRect(0, 0, width, height);
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      const lineColor = theme === 'dark' ? '76, 29, 149' : '55, 48, 163';
      const maxLinkDist = width < 768 ? 95 : 125;

      for (let i = 0; i < particles.length; i++) {
        if (animateMotion) particles[i].update();
        particles[i].draw(theme);

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxLinkDist) {
            const alpha = ((maxLinkDist - distance) / maxLinkDist) * (theme === 'dark' ? 0.09 : 0.14);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      if (animateMotion) {
        animationFrameId = requestAnimationFrame(() => renderFrame(true));
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setCanvasSize();
        init();
        if (prefersReducedMotion) renderFrame(false);
      }, 150);
    };

    setCanvasSize();
    init();

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      window.addEventListener('pointermove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      renderFrame(true);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('pointermove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
};

export default ParticleBackground;
