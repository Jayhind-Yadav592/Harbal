import { useEffect, useState } from 'react';

export interface ScrollHeaderState {
  isScrolled: boolean;
  direction: 'up' | 'down';
  scrollY: number;
}

export function useScrollHeader(threshold = 24): ScrollHeaderState {
  const [state, setState] = useState<ScrollHeaderState>({
    isScrolled: false,
    direction: 'up',
    scrollY: 0,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentY = window.scrollY;
      setState({
        isScrolled: currentY > threshold,
        direction: currentY > lastY && currentY > threshold ? 'down' : 'up',
        scrollY: currentY,
      });
      lastY = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return state;
}
