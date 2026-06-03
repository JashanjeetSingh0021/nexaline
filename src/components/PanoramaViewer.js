'use client';
import { useEffect, useRef, useState } from 'react';

export default function PanoramaViewer({ view, compact = false }) {
  const [pos, setPos] = useState(50);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef({ startX: 0, startPos: 50 });

  useEffect(() => {
    if (dragging) return;
    const timer = setInterval(() => {
      setPos((current) => {
        const next = current + 0.32;
        return next > 78 ? 22 : next;
      });
    }, 45);
    return () => clearInterval(timer);
  }, [dragging]);

  function start(e) {
    setDragging(true);
    drag.current = { startX: e.clientX, startPos: pos };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function move(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -5, y: px * 8 });
    if (!dragging) return;
    const delta = ((e.clientX - drag.current.startX) / rect.width) * 82;
    setPos(Math.max(6, Math.min(94, drag.current.startPos - delta)));
  }

  function end() {
    setDragging(false);
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div className={`panorama-shell ${compact ? 'compact' : ''}`}>
      <div
        className="panorama-view"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={end}
        style={{ '--pan': `${pos}%`, '--tiltX': `${tilt.x}deg`, '--tiltY': `${tilt.y}deg`, backgroundImage: `url(${view.image})` }}
      >
        <div className="panorama-glass" />
        <div className="panorama-scan" />
        <div className="panorama-topline">
          <span>{view.badge}</span>
          <strong>Live infrastructure view</strong>
        </div>
        <div className="panorama-card">
          <p>{view.title}</p>
          <div>{view.points.map((point) => <span key={point}>{point}</span>)}</div>
        </div>
      </div>
    </div>
  );
}
