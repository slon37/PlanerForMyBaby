import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface ConfettiProps {
  show: boolean;
  onDone?: () => void;
}

const COLORS = ['#D6336C', '#FF4081', '#FFB6C1', '#E8D5F2', '#FFF5F8'];

export function Confetti({ show, onDone }: ConfettiProps) {
  useEffect(() => {
    if (show) {
      const t = setTimeout(() => onDone?.(), 3000);
      return () => clearTimeout(t);
    }
  }, [show, onDone]);

  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[i % COLORS.length],
    delay: Math.random() * 0.5,
  }));

  return (
    <AnimatePresence>
      {show && (
        <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
          {pieces.map((p) => (
            <motion.div
              key={p.id}
              initial={{ y: -20, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
              animate={{ y: '110vh', rotate: 720, opacity: 0 }}
              transition={{ duration: 2.5, delay: p.delay, ease: 'easeIn' }}
              className="absolute h-3 w-3 rounded-sm"
              style={{ backgroundColor: p.color, left: `${p.x}%` }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
