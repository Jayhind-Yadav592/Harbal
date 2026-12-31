import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export interface UseRevealOptions {
  /** Intersection ratio threshold (0 to 1). */
  threshold?: number;
  /** Intersection rootMargin string. */
  rootMargin?: string;
  /** Keep element visible after first intersection. */
  once?: boolean;
  /** Trigger immediately on mount instead of waiting for scroll intersection. */
  triggerOnMount?: boolean;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = '0px 0px -24px 0px',
  once = true,
  triggerOnMount = false,
}: UseRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    if (triggerOnMount) {
      const frame = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const checkIfPassedOrVisible = () => {
      const rect = node.getBoundingClientRect();
      // Reveal if already inside viewport or scrolled past (e.g. anchor link / jump scroll)
      if (rect.top <= window.innerHeight * 0.92) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkIfPassedOrVisible() && once) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || (once && entry.boundingClientRect.top < window.innerHeight)) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);

    let frameId = 0;
    const onScroll = () => {
      if (!once) return;
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        if (checkIfPassedOrVisible()) {
          observer.disconnect();
          window.removeEventListener('scroll', onScroll);
        }
      });
    };

    if (once) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [prefersReduced, threshold, rootMargin, once, triggerOnMount]);

  return { ref, isVisible };
}
