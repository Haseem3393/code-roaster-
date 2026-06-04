import { useEffect, useRef, useState, useCallback } from "react";

export function useInView() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

export function useTypewriter(text, speed = 60, delay = 300) {
  // Use a key-based reset approach instead of refs during render
  const [state, setState] = useState({ index: 0, text });

  // Reset when text prop changes - using setState in render pattern (allowed in React 19)
  if (state.text !== text) {
    setState({ index: 0, text });
  }

  useEffect(() => {
    const startTyping = () => {
      const id = setInterval(() => {
        setState((prev) => {
          if (prev.index >= text.length) {
            clearInterval(id);
            return prev;
          }
          return { ...prev, index: prev.index + 1 };
        });
      }, speed);
      return id;
    };

    const timeout = setTimeout(() => {
      const id = startTyping();
      timeoutId = id;
    }, delay);

    let timeoutId;

    return () => {
      clearTimeout(timeout);
      if (timeoutId) clearInterval(timeoutId);
    };
  }, [text, speed, delay]);

  const displayed = text.slice(0, state.index);
  const done = state.index >= text.length;

  return { displayed, done };
}

export function useCountUp(target, duration = 1500, startOnVisible = true) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(!startOnVisible);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!started) return;

    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    }

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, started]);

  return [count, useCallback(() => setStarted(true), [])];
}
