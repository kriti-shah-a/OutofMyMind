import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#F897A8', '#CD2A2B', '#E4D0CF', '#FAF0EF'];

function Particle({ delay, x, color, size }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: '-10px',
        width: size,
        height: size,
        background: color,
        border: '2px solid #CD2A2B',
      }}
      initial={{ y: 0, opacity: 1, rotate: 0 }}
      animate={{
        y: '100vh',
        opacity: 0,
        rotate: 360,
        transition: { duration: 2 + Math.random(), delay },
      }}
    />
  );
}

export function Confetti({ show, onDone }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (!show) return;
    const count = 40;
    const next = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 6 + Math.random() * 8,
      delay: Math.random() * 0.3,
    }));
    setParticles(next);
    const t = setTimeout(() => {
      onDone?.();
    }, 2500);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!show) return null;

  return (
    <div className="confetti-wrap">
      <AnimatePresence>
        {particles.map((p) => (
          <Particle
            key={p.id}
            delay={p.delay}
            x={p.x}
            color={p.color}
            size={p.size}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
