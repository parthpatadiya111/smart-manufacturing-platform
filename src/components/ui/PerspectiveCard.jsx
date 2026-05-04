import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const PerspectiveCard = ({ children, className = '', tiltMax = 10, glareOpacity = 0.2, delay = 0, ...props }) => {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse position values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring configuration
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [tiltMax, -tiltMax]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-tiltMax, tiltMax]), springConfig);

  // Glare effect
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], [-50, 150]), springConfig);
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], [-50, 150]), springConfig);

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    // Normalize mouse position between -0.5 and 0.5
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      initial={{ x: -100, opacity: 0, rotateY: -45 }}
      whileInView={{ x: 0, opacity: 1, rotateY: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      {...props}
      style={{
        perspective: 1000,
        rotateX: rotateX,
        rotateY: rotateY,
        ...props.style
      }}
      className={`relative ${className}`}
    >
      {/* Glare Effect Overlay */}
      {isHovered && (
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,${glareOpacity}), transparent 80%)`,
            pointerEvents: 'none',
            zIndex: 10,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
          className="rounded-[inherit]"
        />
      )}
      
      {/* Content wrapper */}
      <div className="h-full w-full relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default PerspectiveCard;
