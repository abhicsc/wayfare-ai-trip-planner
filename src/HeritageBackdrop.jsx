import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';

export const HERITAGE_SCENES = [
  { src: '/images/taj-mahal.jpg', title: 'Taj Mahal', location: 'Agra, India' },
  { src: '/images/red-fort.jpg', title: 'Red Fort', location: 'Delhi, India' },
  { src: '/images/india-gate.jpg', title: 'India Gate', location: 'New Delhi, India' },
  { src: '/images/hawa-mahal.jpg', title: 'Hawa Mahal', location: 'Jaipur, India' },
  { src: '/images/himalaya.jpg', title: 'Himalayas', location: 'Northern India' }
];

export default function HeritageBackdrop({ showBadge = true }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0, panX: 0, panY: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERITAGE_SCENES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      setTilt({
        x: (-ny * 6).toFixed(2),
        y: (nx * 8).toFixed(2),
        panX: (-nx * 24).toFixed(1),
        panY: (-ny * 18).toFixed(1)
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const current = HERITAGE_SCENES[activeIndex];

  return (
    <>
      <div
        className="heritage-backdrop no-print"
        aria-hidden="true"
        style={{
          '--tilt-x': `${tilt.x}deg`,
          '--tilt-y': `${tilt.y}deg`,
          '--pan-x': `${tilt.panX}px`,
          '--pan-y': `${tilt.panY}px`
        }}
      >
        <div className="heritage-stage">
          {HERITAGE_SCENES.map((scene, index) => (
            <div
              key={scene.src}
              className={`heritage-slide ${index === activeIndex ? 'is-active' : ''}`}
              style={{ backgroundImage: `url("${scene.src}")` }}
            />
          ))}
        </div>
        <div className="heritage-depth-glow" />
        <div className="heritage-scrim" />
      </div>

      {showBadge && (
        <div className="heritage-caption no-print" aria-label="Current background landmark">
          <MapPin className="w-3.5 h-3.5" />
          <span className="heritage-caption-text">
            <strong>{current.title}</strong> · {current.location}
          </span>
          <div className="heritage-dots" role="tablist" aria-label="Choose background landmark">
            {HERITAGE_SCENES.map((scene, index) => (
              <button
                key={scene.src}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Show ${scene.title}`}
                className={`heritage-dot ${index === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
