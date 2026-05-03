import { useInView } from "react-intersection-observer";

/**
 * useScrollReveal — returns a ref and a boolean `inView`
 * for triggering scroll-based Framer Motion animations.
 *
 * @param {number} threshold - 0–1, how much of element must be visible
 */
export function useScrollReveal(threshold = 0.15) {
  const { ref, inView } = useInView({
    threshold,
    triggerOnce: true, // fire once and stay triggered
  });
  return { ref, inView };
}
