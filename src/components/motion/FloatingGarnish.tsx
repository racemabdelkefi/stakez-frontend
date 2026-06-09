import { motion, useScroll, useTransform, type MotionStyle } from 'framer-motion';

interface FloatingGarnishProps {
  src: string;
  /** Tailwind positioning classes, e.g. "top-24 left-[8%]". */
  className?: string;
  size?: number;
  /** Extra parallax drift (px) over the full page scroll. */
  drift?: number;
  rotate?: number;
  opacity?: number;
  blur?: boolean;
}

/**
 * A transparent food cutout that idles with a gentle float and drifts on scroll —
 * the decorative parallax layer that gives the page depth.
 */
export function FloatingGarnish({
  src,
  className = '',
  size = 120,
  drift = 140,
  rotate = 0,
  opacity = 0.92,
  blur = false,
}: FloatingGarnishProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, drift]);

  const style: MotionStyle = {
    y,
    width: size,
    opacity,
    // CSS var consumed by the floaty keyframes for the idle rotation baseline.
    ['--rot' as keyof MotionStyle]: `${rotate}deg`,
  };

  return (
    <motion.img
      src={src}
      aria-hidden
      draggable={false}
      style={style}
      className={`animate-floaty pointer-events-none absolute select-none drop-shadow-2xl ${
        blur ? 'blur-[1px]' : ''
      } ${className}`}
    />
  );
}
