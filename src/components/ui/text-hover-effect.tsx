import { useRef, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface TextHoverEffectProps {
  text: string;
  duration?: number;
  automatic?: boolean;
}

export const TextHoverEffect = ({
  text,
  duration,
}: TextHoverEffectProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState<{ x: number | null; y: number | null }>({ x: null, y: null });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`,
      });
    }
  }, [cursor]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 360 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) {
          setCursor({ x: touch.clientX, y: touch.clientY });
          setHovered(true);
        }
      }}
      onTouchEnd={() => setHovered(false)}
      className="select-none overflow-visible w-full h-full"
      aria-label={text}
      role="img"
    >
      <defs>
        <linearGradient
          id="editorialTextGradient"
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#590907" />
              <stop offset="25%" stopColor="#7A1612" />
              <stop offset="50%" stopColor="#E8D2B5" />
              <stop offset="75%" stopColor="#590907" />
              <stop offset="100%" stopColor="#1C1917" />
            </>
          )}
        </linearGradient>

        <motion.radialGradient
          id="editorialRevealMask"
          gradientUnits="userSpaceOnUse"
          r="26%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>
        <mask id="editorialTextMask">
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill="url(#editorialRevealMask)"
          />
        </mask>
      </defs>

      {/* Resting subtle Deep Charcoal outline - always readable */}
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke="rgba(28, 25, 23, 0.24)"
        strokeWidth="0.75"
        className="fill-transparent text-[68px] font-normal"
        style={{
          fontFamily: 'var(--font-display, "Instrument Serif", Georgia, serif)',
          letterSpacing: "0.08em",
        }}
      >
        {text}
      </text>

      {/* Animated stroke reveal on entrance when motion is enabled */}
      {!shouldReduceMotion && (
        <motion.text
          x="50%"
          y="54%"
          textAnchor="middle"
          dominantBaseline="middle"
          stroke="rgba(89, 9, 7, 0.35)"
          strokeWidth="0.75"
          className="fill-transparent text-[68px] font-normal"
          style={{
            fontFamily: 'var(--font-display, "Instrument Serif", Georgia, serif)',
            letterSpacing: "0.08em",
          }}
          initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
          animate={{
            strokeDashoffset: 0,
            strokeDasharray: 1000,
          }}
          transition={{
            duration: 3,
            ease: "easeInOut",
          }}
        >
          {text}
        </motion.text>
      )}

      {/* Hover spotlight reveal text using brand gradient & radial mask */}
      {!shouldReduceMotion && (
        <text
          x="50%"
          y="54%"
          textAnchor="middle"
          dominantBaseline="middle"
          stroke="url(#editorialTextGradient)"
          strokeWidth="0.85"
          mask="url(#editorialTextMask)"
          className="fill-transparent text-[68px] font-normal"
          style={{
            fontFamily: 'var(--font-display, "Instrument Serif", Georgia, serif)',
            letterSpacing: "0.08em",
          }}
        >
          {text}
        </text>
      )}
    </svg>
  );
};
