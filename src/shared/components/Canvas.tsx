import { useEffect, useRef } from "react";
import bgGrassField from "../assets/game/backgrounds/bg-grass-field.png";

const canvasHeight = 280;

function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const bgImage = new Image();
    bgImage.src = bgGrassField;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bgImage, 0, 0, canvas.width, canvas.height);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = canvasHeight;
      draw();
    };

    bgImage.onload = () => {
      resize();
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      css={{ display: "block", width: "100%", height: `${canvasHeight}px` }}
    />
  );
}

export default Canvas;
