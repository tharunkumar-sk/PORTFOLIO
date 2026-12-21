import React, { useRef, useState } from 'react';

/**
 * Interactive 3D perspective tilt wrapper with optional resting tilt angle and specular highlight.
 */
const Tilt3DCard = ({
  children,
  className = '',
  maxTilt = 10,
  baseRotate = 0,
  glareColor = 'rgba(34, 211, 238, 0.16)',
}) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(`perspective(1000px) rotateZ(${baseRotate}deg)`);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(0deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform(`perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(${baseRotate}deg) scale3d(1, 1, 1)`);
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative preserve-3d ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, ${glareColor}, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
};

export default Tilt3DCard;
