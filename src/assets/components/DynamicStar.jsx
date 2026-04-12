import React, { useMemo } from 'react';
import PropTypes from 'prop-types';

const DynamicStar = ({
  size = 64, // The overall size of the star glow and ray length base
  glowColor = '#FFC107', // The core star color (hex or rgba)
  type = 2, // 1: Only central glow, 2: 4 rays (cross), 3: 8 rays
}) => {
  // Helper to convert hex to rgba with dynamic opacity for gradient stops
  const hexToRgba = useMemo(() => {
    return (hex, opacity) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    };
  }, []);

  // Define the complex radial gradient for the core glow
  const coreRadialGradient = useMemo(() => {
    // 1. Core white hot point
    // 2. Solid color shine (solid middle)
    // 3. Intermediate diffuse shine
    // 4. Outer circular shine (spread out)
    return `radial-gradient(circle, rgba(255, 255, 255, 1) 0%, ${hexToRgba(glowColor, 1)} 15%, ${hexToRgba(glowColor, 0.6)} 30%, ${hexToRgba(glowColor, 0.15)} 50%, transparent 65%)`;
  }, [glowColor, hexToRgba]);

  // Define the linear gradient for a single ray (opaque at center, fading to transparent)
  const rayLinearGradient = useMemo(() => {
    // The line starts at the center and goes outward, so gradient is from center-edge.
    // For a horizontal ray, gradient is from left to right.
    return `linear-gradient(to right, ${hexToRgba(glowColor, 1)} 0%, ${hexToRgba(glowColor, 0)} 100%)`;
  }, [glowColor, hexToRgba]);

  // Create 4 standard rays (cross shape) in absolute positioning
  // Size of the ray container is 4x the core, for prominent rays.
  const renderCrossRays = (containerSize) => (
    <div
      className="absolute inset-0 m-auto"
      style={{ width: `${containerSize * 4}px`, height: `${containerSize * 4}px` }}
    >
      {/* North Ray */}
      <div
        className="absolute top-[25%] left-1/2 -translate-x-1/2 w-1/2 h-px"
        style={{ background: rayLinearGradient, transform: 'translateY(-50%) rotate(-90deg)' }}
      />
      {/* South Ray */}
      <div
        className="absolute top-[75%] left-1/2 -translate-x-1/2 w-1/2 h-px"
        style={{ background: rayLinearGradient, transform: 'translateY(-50%) rotate(90deg)' }}
      />
      {/* East Ray */}
      <div
        className="absolute top-1/2 left-1/2 -translate-y-1/2 w-1/2 h-px"
        style={{ background: rayLinearGradient, transform: 'translateY(-50%)' }}
      />
      {/* West Ray */}
      <div
        className="absolute top-1/2 right-1/2 -translate-y-1/2 w-1/2 h-px"
        style={{ background: rayLinearGradient, transform: 'translateY(-50%) rotate(180deg)' }}
      />
    </div>
  );

  return (
    <div className="relative inline-flex items-center justify-center p-20">
      {/* 1. The Core Shine (Single Div with Radial Gradient) */}
      <div
        className="relative rounded-full"
        style={{
          width: `${size*1.5}px`,
          height: `${size*1.5}px`,
          background: coreRadialGradient,
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: `${size*7}px`,
          height: `${size*7}px`,
          background: coreRadialGradient,
          opacity: 0.2,
        }}
      />

      {/* 2. Directional Rays */}
      {type >= 2 && (
        <>
          {/* Primary Cross Rays */}
          {renderCrossRays(size)}

          {/* Type 3 adds an extra cross rotated by 45 degrees */}
          {type === 3 && (
            <div className="absolute inset-0 rotate-45 opacity-60">
              {renderCrossRays(size/1.5)}
            </div>
          )}
        </>
      )}
    </div>
  );
};

DynamicStar.propTypes = {
  size: PropTypes.number, // Size of the core glow container in pixels
  glowColor: PropTypes.string, // A hex color string (e.g., '#FFC107' or '#00BCD4')
  type: PropTypes.oneOf([1, 2, 3]), // 1: Only core glow, 2: 4 rays, 3: 8 rays
};

export default DynamicStar;