import React, { useEffect, useRef, useState } from 'react';
import { Eraser } from 'lucide-react';

interface BackgroundCanvasProps {
  color: string;
}

export default function BackgroundCanvas({ color }: BackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const [hasDrawing, setHasDrawing] = useState(false);
  const lastXRef = useRef(0);
  const lastYRef = useRef(0);

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if(!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawing(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateContext = () => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      updateContext();
      setHasDrawing(false);
    };

    resizeCanvas();
    updateContext(); // Call whenever color changes too
    window.addEventListener('resize', resizeCanvas);

    const getCoords = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      if ('touches' in e) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top
        };
      }
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };

    const handleStart = (e: MouseEvent | TouchEvent) => {
      // Don't start drawing if we're clicking an interactive element (button, link, sidebar item)
      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('a') || target.closest('input')) {
        return;
      }

      isDrawingRef.current = true;
      const { x, y } = getCoords(e);
      ctx.beginPath();
      ctx.moveTo(x, y);

      lastXRef.current = x;
      lastYRef.current = y;
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawingRef.current) return;
      const { x, y } = getCoords(e);

      const dx = x - lastXRef.current;
      const dy = y - lastYRef.current;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 2) {
        // Set state ke true begitu goresan pertama divalidasi berhasil digambar
        setHasDrawing(true);
      }

      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
      
    };

    const handleEnd = () => {
      isDrawingRef.current = false;
    };

    window.addEventListener('mousedown', handleStart);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchstart', handleStart);
    window.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', handleEnd);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousedown', handleStart);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchstart', handleStart);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [color]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[100] pointer-events-none opacity-40"
      />
      {hasDrawing && (
        <button
          onClick={handleClearCanvas}
          className="fixed bottom-8 cursor-pointer right-8 z-[101] px-4 py-2 text-white rounded-lg shadow-md transition-all active:scale-95 text-sm font-medium" style={{ backgroundColor:color}}
        >
          <Eraser />
        </button>
      )}
    </>
  );
}
