import { useState, useCallback } from 'react';

export const SPEEDS = [
  { label: '🐢 느리게', value: 'slow',   duration: 1.4 },
  { label: '😺 보통',   value: 'normal', duration: 0.7 },
  { label: '🔥 빠르게', value: 'fast',   duration: 0.35 },
];

export function useAnimation(initialState = true) {
  const [isPlaying, setIsPlaying] = useState(initialState);
  const [speedIndex, setSpeedIndex] = useState(1);

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const setSpeed = useCallback((index) => {
    setSpeedIndex(index);
  }, []);

  return { isPlaying, toggle, speedIndex, setSpeed, speed: SPEEDS[speedIndex] };
}
