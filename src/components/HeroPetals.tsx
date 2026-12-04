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

const BUD_COLORS = [
  "rgb(253 224 71)",
  "rgb(250 204 21)",
  "rgb(254 240 138)",
  "rgb(255 247 214)",
];

const createParticle = (
  width: number,
  height: number,
  startAbove = false
): PetalParticle => ({
  x: Math.random() * width,
  y: startAbove ? -20 - Math.random() * height * 0.18 : Math.random() * height,
  size: 3.5 + Math.random() * 3.2,
  speed: 0.14 + Math.random() * 0.24,
  sway: 0.2 + Math.random() * 0.34,
  phase: Math.random() * Math.PI * 2,
  rotation: Math.random() * Math.PI * 2,
  rotationSpeed: (Math.random() - 0.5) * 0.012,
  opacity: 0.32 + Math.random() * 0.34,
  color: BUD_COLORS[Math.floor(Math.random() * BUD_COLORS.length)],
  isBud: Math.random() < 0.32,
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

        context.strokeStyle = "rgb(163 190 135 / 0.78)";
        context.lineWidth = 0.8;
        context.beginPath();
        context.moveTo(-particle.size * 0.9, particle.size * 0.9);
        context.lineTo(particle.size * 0.65, -particle.size * 0.65);
        context.stroke();

        if (particle.isBud) {
          context.fillStyle = "rgb(132 166 105 / 0.85)";
          context.beginPath();
          context.moveTo(-particle.size * 0.35, particle.size * 0.18);
          context.lineTo(0, particle.size * 0.7);
          context.lineTo(particle.size * 0.35, particle.size * 0.18);
          context.closePath();
          context.fill();
          context.fillStyle = particle.color;
          context.shadowColor = "rgb(253 224 71 / 0.35)";
          context.shadowBlur = 3;
          context.beginPath();
          context.arc(0, 0, particle.size * 0.58, 0, Math.PI * 2);
          context.fill();
        } else {
          const blossoms = [
            [-0.48, -0.3, 0.43],
            [0.12, -0.62, 0.48],
            [0.62, -0.08, 0.4],
            [0.08, 0.3, 0.45],
          ];

          context.fillStyle = particle.color;
          context.shadowColor = "rgb(253 224 71 / 0.38)";
          context.shadowBlur = 3;
          blossoms.forEach(([x, y, radius]) => {
            context.beginPath();
            context.arc(
              x * particle.size,
              y * particle.size,
              radius * particle.size,
              0,
              Math.PI * 2
            );
            context.fill();
          });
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
        40,
        Math.max(16, Math.round((width * height) / 32000))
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
