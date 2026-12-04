import { useEffect, useRef } from "react";

type PetalParticle = {
  x: number;
  y: number;
  size: number;
  speed: number;
  sway: number;
  phase: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  color: string;
  isBud: boolean;
};

interface HeroPetalsProps {
  enabled: boolean;
}

const PETAL_COLORS = [
  "rgb(255 218 225)",
  "rgb(255 241 229)",
  "rgb(244 248 224)",
];

const createParticle = (
  width: number,
  height: number,
  startAbove = false
): PetalParticle => ({
  x: Math.random() * width,
  y: startAbove ? -20 - Math.random() * height * 0.18 : Math.random() * height,
  size: 2.5 + Math.random() * 3.8,
  speed: 0.18 + Math.random() * 0.28,
  sway: 0.25 + Math.random() * 0.42,
  phase: Math.random() * Math.PI * 2,
  rotation: Math.random() * Math.PI * 2,
  rotationSpeed: (Math.random() - 0.5) * 0.012,
  opacity: 0.24 + Math.random() * 0.32,
  color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
  isBud: Math.random() < 0.18,
});

const HeroPetals = ({ enabled }: HeroPetalsProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let particles: PetalParticle[] = [];
    let frameId = 0;
    let isVisible = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      context.clearRect(0, 0, width, height);

      particles.forEach((particle) => {
        context.save();
        context.globalAlpha = particle.opacity;
        context.translate(particle.x, particle.y);
        context.rotate(particle.rotation);

        if (particle.isBud) {
          context.fillStyle = "rgb(190 216 163)";
          context.fillRect(-0.45, particle.size * 0.35, 0.9, particle.size * 1.15);
          context.fillStyle = particle.color;
          context.beginPath();
          context.arc(0, 0, particle.size * 0.72, 0, Math.PI * 2);
          context.fill();
        } else {
          context.fillStyle = particle.color;
          context.beginPath();
          context.ellipse(
            0,
            0,
            particle.size,
            particle.size * 0.48,
            0,
            0,
            Math.PI * 2
          );
          context.fill();
        }

        context.restore();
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

      const particleCount = Math.min(
        55,
        Math.max(22, Math.round((width * height) / 24000))
      );
      particles = Array.from({ length: particleCount }, () =>
        createParticle(width, height)
      );
      draw();
    };

    const animate = () => {
      if (!enabled || !isVisible || document.hidden) return;

      particles.forEach((particle) => {
        particle.y += particle.speed;
        particle.x +=
          Math.sin(particle.phase + particle.y * 0.009) * particle.sway;
        particle.rotation += particle.rotationSpeed;

        if (particle.y > height + particle.size * 2) {
          Object.assign(particle, createParticle(width, height, true));
        }
        if (particle.x > width + 10) particle.x = -10;
        if (particle.x < -10) particle.x = width + 10;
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

export default HeroPetals;
