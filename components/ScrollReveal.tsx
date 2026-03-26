import React, { useRef, useEffect, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  enableBlur?: boolean;
  enableZoom?: boolean;
  staggerIndex?: number;
  delay?: number;
  threshold?: number;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  enableBlur = true,
  enableZoom = false,
  staggerIndex = 0,
  delay = 0,
  threshold = 0.15
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );
    observer.observe(element);
    return () => { if (element) observer.unobserve(element); };
  }, [threshold]);

  let baseClasses = 'reveal-base';
  if (direction === 'up') baseClasses += ' reveal-up';
  if (direction === 'down') baseClasses += ' reveal-down';
  if (direction === 'left') baseClasses += ' reveal-left';
  if (direction === 'right') baseClasses += ' reveal-right';
  if (enableBlur) baseClasses += ' reveal-blur';
  if (enableZoom) baseClasses += ' reveal-zoom';
  if (isVisible) baseClasses += ' reveal-active';

  return (
    <div ref={ref} className={`${baseClasses} ${className}`} style={{ transitionDelay: `${delay + staggerIndex * 100}ms` }}>
      {children}
    </div>
  );
};

export default ScrollReveal;
