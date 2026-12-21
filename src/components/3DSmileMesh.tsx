"use client";

import { useEffect, useRef } from "react";

interface Point3D {
  x: number;
  y: number;
  z: number;
  origX: number;
  origY: number;
  origZ: number;
}

export default function SmileMesh3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      height = canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };

    window.addEventListener("resize", handleResize);

    // Generate a 3D Dental/Face Alignment Arch Mesh
    const points: Point3D[] = [];
    const rows = 12; // vertical lines
    const cols = 20; // horizontal points along the parabola

    const scaleX = 140;
    const scaleY = 70;
    const scaleZ = 120;

    for (let r = 0; r < rows; r++) {
      // y goes from -0.5 to 0.5
      const yNorm = r / (rows - 1) - 0.5;
      const y = yNorm * scaleY;

      for (let c = 0; c < cols; c++) {
        // t goes from -1 to 1 (left to right)
        const t = (c / (cols - 1) - 0.5) * 2;
        
        // Parabolic arch formula: z = t^2, x = t
        const x = t * scaleX;
        // Add a slight curve to z
        const z = (t * t - 0.6) * scaleZ;

        points.push({
          x,
          y,
          z,
          origX: x,
          origY: y,
          origZ: z,
        });
      }
    }

    // Interactive mouse movement tracker
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseRef.current.targetX = x * 0.003;
      mouseRef.current.targetY = y * 0.003;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left - rect.width / 2;
      const y = e.touches[0].clientY - rect.top - rect.height / 2;
      mouseRef.current.targetX = x * 0.003;
      mouseRef.current.targetY = y * 0.003;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });

    let angleY = 0;
    let angleX = 0;
    const perspective = 400;

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation (spring feel)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Slow continuous base rotation plus mouse control
      angleY += 0.003 + mouseRef.current.x * 0.1;
      angleX = 0.2 + mouseRef.current.y * 0.8;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Project 3D points to 2D
      const projected = points.map((p) => {
        // Rotate Y (horizontal spin)
        let x1 = p.origX * cosY - p.origZ * sinY;
        let z1 = p.origX * sinY + p.origZ * cosY;

        // Rotate X (vertical tilt)
        let y2 = p.origY * cosX - z1 * sinX;
        let z2 = p.origY * sinX + z1 * cosX;

        // Push forward in Z to prevent clipping
        const finalZ = z2 + 250;

        // Perspective projection formula
        const projScale = perspective / finalZ;
        const projX = x1 * projScale + width / 2;
        const projY = y2 * projScale + height / 2;

        return {
          x: projX,
          y: projY,
          z: finalZ,
          rawZ: z2, // Used for coloring and depth cueing
        };
      });

      // Draw horizontal alignment lines (columns along the arch)
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const p = projected[idx];
          if (c === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        // Depth-based line styling
        const firstPoint = projected[r * cols + Math.floor(cols / 2)];
        const opacity = Math.max(0.05, Math.min(0.4, (200 - firstPoint.rawZ) / 300));
        ctx.strokeStyle = `rgba(197, 168, 128, ${opacity})`; // Champagne gold
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw vertical alignment lines (rows connecting arches)
      for (let c = 0; c < cols; c += 2) { // draw every 2nd vertical line for airiness
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const idx = r * cols + c;
          const p = projected[idx];
          if (r === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        const firstPoint = projected[Math.floor(rows / 2) * cols + c];
        const opacity = Math.max(0.03, Math.min(0.25, (200 - firstPoint.rawZ) / 300));
        ctx.strokeStyle = `rgba(197, 168, 128, ${opacity})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw Glowing Particles (Points)
      projected.forEach((p) => {
        // Skip some points randomly for organic digital look
        if ((p.x + p.y) % 3 === 0) return;

        const size = Math.max(1, Math.min(4, 3 * (perspective / p.z)));
        const opacity = Math.max(0.1, Math.min(0.8, (200 - p.rawZ) / 250));

        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        // Golden champagne radial glow
        ctx.fillStyle = `rgba(212, 175, 55, ${opacity})`; // Rich gold
        ctx.fill();

        // Subtle outer aura for front particles
        if (p.rawZ < -20) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 175, 55, ${opacity * 0.25})`;
          ctx.fill();
        }
      });

      // Render a subtle overlay text or circle indicators for tech scanner feel
      ctx.strokeStyle = "rgba(197, 168, 128, 0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.4, 0, Math.PI * 2);
      ctx.stroke();

      // Scanner ticks
      const radius = Math.min(width, height) * 0.4;
      const tickCount = 8;
      for (let i = 0; i < tickCount; i++) {
        const angle = (i * Math.PI * 2) / tickCount + angleY * 0.2;
        const xStart = width / 2 + Math.cos(angle) * (radius - 8);
        const yStart = height / 2 + Math.sin(angle) * (radius - 8);
        const xEnd = width / 2 + Math.cos(angle) * (radius + 8);
        const yEnd = height / 2 + Math.sin(angle) * (radius + 8);
        ctx.beginPath();
        ctx.moveTo(xStart, yStart);
        ctx.lineTo(xEnd, yEnd);
        ctx.strokeStyle = "rgba(197, 168, 128, 0.15)";
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("touchmove", handleTouchMove);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-[350px] md:h-[500px] flex items-center justify-center">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.04)_0%,transparent_70%)] pointer-events-none" />
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
