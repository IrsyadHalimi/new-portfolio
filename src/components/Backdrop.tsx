import { useEffect, useRef } from 'react';
import { useScrollDrift } from '../hooks/useScrollDrift';
import { useTheme } from '../hooks/useTheme';
import { startParticleField } from './particleField';

// Blurred clouds that shift with the scroll, under a drifting particle stream.
export function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const clouds = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  useScrollDrift(clouds);

  // Restarted on theme change to pick up the new particle colour.
  useEffect(() => (canvas.current ? startParticleField(canvas.current) : undefined), [theme]);

  return (
    <div className="backdrop" aria-hidden="true">
      {/* data-drift: travel over the whole page, "x y", as shares of the viewport */}
      <div ref={clouds}>
        <span className="cloud cloud-high" data-drift="-0.14 -0.16" />
        <span className="cloud cloud-side" data-drift="0.2 -0.36" />
        <span className="cloud cloud-low" data-drift="-0.24 -0.26" />
      </div>
      <canvas ref={canvas} className="particles" />
    </div>
  );
}
