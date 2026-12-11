import { useEffect, useRef, useState } from 'react';

const VARIANT_CLASS = {
  up: 'tvk-reveal-up',
  left: 'tvk-reveal-left',
  right: 'tvk-reveal-right',
  scale: 'tvk-reveal-scale',
};

/**
 * Lightweight 60fps IntersectionObserver reveal (GPU transform + opacity only, zero lag).
 */
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const variantClass = VARIANT_CLASS[variant] || VARIANT_CLASS.up;

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`tvk-reveal ${variantClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
