import { useRef, useState, useEffect } from "react";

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
      setCoords({ x: px * 100, y: py * 100 });
      setTilt({ rotateX: (py - 0.5) * -12, rotateY: (px - 0.5) * 12 });
    };

    const handleMouseMove = (e) => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(() => updateTransform(e));
    };

    const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

    const el = cardRef.current;
    if (el) {
      el.addEventListener("mousemove", handleMouseMove);
      el.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (el) {
        el.removeEventListener("mousemove", handleMouseMove);
        el.removeEventListener("mouseleave", handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative rounded-2xl p-[2px] w-full transition-transform duration-300"
      style={{
        background: `radial-gradient(circle at ${coords.x}% ${coords.y}%, rgba(56, 183, 255, 0.27), transparent 70%)`,
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
      }}
    >
      <div className="relative z-10 rounded-2xl bg-gradient-to-tr from-[#150B31] to-[#5045E6] flex flex-col items-start justify-center p-6 min-h-[180px] w-full">
        <div className="absolute bottom-4 right-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300 z-[-1]">
          <img src={iconSrc} alt="" aria-hidden="true" />
        </div>
        <h3 className="text-white text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{description}</p>
      </div>
    </div>
  );
};

export default GlowCard;

