import { useEffect, useRef } from "react";
import { NeatGradient } from "@firecms/neat";

// Define your config
export const config = {
  colors: [
    {
      color: "#C8F5E0",
      enabled: false,
    },
    {
      color: "#BDF9FF",
      enabled: true,
    },
    {
      color: "#E4D2D8",
      enabled: true,
    },
    {
      color: "#EFEEF3",
      enabled: true,
    },
    {
      color: "#9E9EE6",
      enabled: true,
    },
  ],
  speed: 6,
  horizontalPressure: 3,
  verticalPressure: 6,
  waveFrequencyX: 2,
  waveFrequencyY: 3,
  waveAmplitude: 5,
  shadows: 1,
  highlights: 2,
  colorBrightness: 1,
  colorSaturation: 7,
  wireframe: false,
  colorBlending: 5,
  backgroundColor: "#003FFF",
  backgroundAlpha: 1,
  grainScale: 0,
  grainSparsity: 0,
  grainIntensity: 0.1,
  grainSpeed: 1.8,
  resolution: 0.05,
  yOffset: 1455,
};

const AnimationBg = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create canvas element
    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    containerRef.current.appendChild(canvas);
    canvasRef.current = canvas;

    // Initialize gradient
    const gradient = new NeatGradient({
      ref: canvas,
      ...config,
    });

    // Handle resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      gradient.destroy();
      if (canvasRef.current) {
        containerRef.current.removeChild(canvasRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10"
      style={{ backgroundColor: config.backgroundColor }}
    />
  );
};

export default AnimationBg;
