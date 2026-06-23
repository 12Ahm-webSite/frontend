import { useEffect, useRef } from "react";
import { SPOTLIGHT_R } from "../constants/images";

type Props = {
  image: string;
  cursorX: number;
  cursorY: number;
};

export default function RevealLayer({ image, cursorX, cursorY }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const revealRef = useRef<HTMLDivElement | null>(null);

  // Resize the hidden canvas to the viewport so the mask covers the full hero.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Rebuild the radial-gradient mask every render so it follows the cursor.
  useEffect(() => {
    const canvas = canvasRef.current;
    const revealEl = revealRef.current;
    if (!canvas || !revealEl) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = cursorX;
    const cy = cursorY;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, SPOTLIGHT_R);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.4, "rgba(255,255,255,1)");
    grad.addColorStop(0.6, "rgba(255,255,255,0.75)");
    grad.addColorStop(0.75, "rgba(255,255,255,0.4)");
    grad.addColorStop(0.88, "rgba(255,255,255,0.12)");
    grad.addColorStop(1, "rgba(255,255,255,0)");

    ctx.beginPath();
    ctx.arc(cx, cy, SPOTLIGHT_R, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    const url = canvas.toDataURL();
    revealEl.style.webkitMaskImage = `url("${url}")`;
    revealEl.style.maskImage = `url("${url}")`;
    revealEl.style.webkitMaskSize = "100% 100%";
    revealEl.style.maskSize = "100% 100%";
    revealEl.style.webkitMaskRepeat = "no-repeat";
    revealEl.style.maskRepeat = "no-repeat";
  }, [cursorX, cursorY]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ display: "none" }}
      />
      <div
        ref={revealRef}
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none"
        style={{ backgroundImage: `url(${image})` }}
      />
    </>
  );
}