import React, { useRef, useState, useEffect } from "react";

const GlowCard = ({ title, description, icon: Icon }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    let animationFrameId;

    const updateTransform = (e) => {
      const bounds = cardRef.current?.getBoundingClientRect();
      if (!bounds) return;

      const x = e.clientX - bounds.left;
      const y = e.clientY - bounds.top;

      const px = x / bounds.width;
      const py = y / bounds.height;

      // Glow position
      setCoords({ x: px * 100, y: py * 100 });

      // Tilt position
      const rotateX = (py - 0.5) * -15; // invert y tilt
      const rotateY = (px - 0.5) * 15;

      setTilt({ rotateX, rotateY });
    };

    const handleMouseMove = (e) => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => updateTransform(e));
    };

    const handleMouseLeave = () => {
      setTilt({ rotateX: 0, rotateY: 0 });
    };

    const cardEl = cardRef.current;
    if (cardEl) {
      cardEl.addEventListener("mousemove", handleMouseMove);
      cardEl.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (cardEl) {
        cardEl.removeEventListener("mousemove", handleMouseMove);
        cardEl.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative rounded-2xl p-[2px] transition-transform duration-300"
      style={{
        background: `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(168, 85, 247, 0.4), transparent 70%)`,
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
    >
      <div className="relative z-10 rounded-2xl bg-[#141427] p-6 h-full">
        <div className="absolute bottom-4 right-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300 text-purple-300 text-3xl">
          <Icon />
        </div>
        <h3 className="text-white text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default GlowCard;
