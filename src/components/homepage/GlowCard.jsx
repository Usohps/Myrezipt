import React, { useRef, useState, useEffect } from "react";

const GlowCard = ({ title, description, iconSrc }) => {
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
      className="group relative rounded-2xl p-[2px] transition-transform duration-300 w-[480px] mx-auto lg:ml-auto"
      style={{
        background: `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(56, 183, 255, 0.27), transparent 70%)`,
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
    >
      <div className="relative z-10 rounded-2xl bg-gradient-to-tr from-[#150B31] to-[#5045E6] flex flex-col items-start justify-center p-6 min-h-[200px] w-[480px]">
        <div className="absolute bottom-4 right-4 opacity-70 group-hover:opacity-100 transition-opacity duration-300 text-purple-300 z-[-30] text-3xl">
          <img src={iconSrc} alt="" />
        </div>
        <h3 className="text-white text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 font-semibold text-sm w-[300px]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default GlowCard;
