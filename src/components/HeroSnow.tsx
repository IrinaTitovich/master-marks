import { useEffect, useRef } from "react";

type SnowParticle = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  drift: number;
  phase: number;
  opacity: number;
};

interface HeroSnowProps {
  enabled: boolean;
}

const createParticle = (width: number, height: number, startAbove = false): SnowParticle => ({
  x: Math.random() * width,
  y: startAbove ? -Math.random() * height * 0.2 : Math.random() * height,
  radius: 0.7 + Math.random() * 1.8,
  speed: 0.16 + Math.random() * 0.34,
  drift: 0.12 + Math.random() * 0.2,
  phase: Math.random() * Math.PI * 2,
  opacity: 0.16 + Math.random() * 0.34,
});

const HeroSnow = ({ enabled }: HeroSnowProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let particles: SnowParticle[] = [];
    let frameId = 0;
    let isVisible = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#fff";

      particles.forEach((particle) => {
        context.globalAlpha = particle.opacity;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });

      context.globalAlpha = 1;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.min(72, Math.max(28, Math.round((width * height) / 18000)));
      particles = Array.from({ length: particleCount }, () =>
        createParticle(width, height)
      );
      draw();
    };

    const animate = () => {
      if (!enabled || !isVisible || document.hidden) return;

      particles.forEach((particle) => {
        particle.y += particle.speed;
        particle.x += Math.sin(particle.phase + particle.y * 0.008) * particle.drift;

        if (particle.y > height + particle.radius) {
          Object.assign(particle, createParticle(width, height, true));
        }
        if (particle.x > width + 4) particle.x = -4;
        if (particle.x < -4) particle.x = width + 4;
      });

      draw();
      frameId = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      window.cancelAnimationFrame(frameId);
      if (enabled && isVisible && !document.hidden && !reduceMotion) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        draw();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        startAnimation();
      },
      { threshold: 0.01 }
    );
    const handleVisibilityChange = () => startAnimation();

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    resize();
    startAnimation();

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
        enabled ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    />
  );
};

export default HeroSnow;
