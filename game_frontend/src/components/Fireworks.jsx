import React, { useEffect, useState } from 'react';
import './Fireworks.css';

// PUBLIC_INTERFACE
/**
 * Fireworks component displays a celebratory firework animation overlay.
 * @param {Object} props
 * @param {boolean} props.show - Whether to show the fireworks animation.
 * @param {() => void} props.onComplete - Callback when animation completes.
 * @param {string} props.winner - The winning player ('X' or 'O').
 */
export default function Fireworks({ show, onComplete, winner }) {
  /** Renders firework animation overlay with auto-dismiss. */
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setIsVisible(true);
      // Auto-dismiss after animation completes
      const timer = setTimeout(() => {
        setIsVisible(false);
        onComplete && onComplete();
      }, 3000); // 3 seconds total animation duration

      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fireworks-overlay" onClick={() => {
      setIsVisible(false);
      onComplete && onComplete();
    }}>
      <div className="fireworks-container">
        {/* Multiple firework bursts at different positions and delays */}
        <div className="firework firework-1">
          <div className="explosion">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={`particle particle-${i + 1}`}></div>
            ))}
          </div>
        </div>
        
        <div className="firework firework-2">
          <div className="explosion">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={`particle particle-${i + 1}`}></div>
            ))}
          </div>
        </div>
        
        <div className="firework firework-3">
          <div className="explosion">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={`particle particle-${i + 1}`}></div>
            ))}
          </div>
        </div>
        
        <div className="firework firework-4">
          <div className="explosion">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={`particle particle-${i + 1}`}></div>
            ))}
          </div>
        </div>
        
        <div className="firework firework-5">
          <div className="explosion">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={`particle particle-${i + 1}`}></div>
            ))}
          </div>
        </div>

        {/* Winner announcement */}
        <div className="winner-announcement">
          <h2 className="winner-text">🎉 Player {winner} Wins! 🎉</h2>
          <p className="tap-to-close">Tap anywhere to continue</p>
        </div>
      </div>
    </div>
  );
}
