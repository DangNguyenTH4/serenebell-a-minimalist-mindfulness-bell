import { useState, useEffect, useRef, useCallback } from 'react';
export const useAudioPlayer = (url: string, volume: number) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    try {
      const audio = new Audio(url);
      audio.preload = 'auto';
      audio.volume = volume;
      audioRef.current = audio;
      const handleCanPlayThrough = () => {
        setIsReady(true);
      };
      audio.addEventListener('canplaythrough', handleCanPlayThrough);
      return () => {
        if (audio) {
          audio.removeEventListener('canplaythrough', handleCanPlayThrough);
          audio.pause();
          audioRef.current = null;
        }
      };
    } catch (error) {
      console.error("Error creating audio element:", error);
    }
  }, [url]);
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);
  const play = useCallback(() => {
    if (audioRef.current && isReady) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
  }, [isReady]);
  return { play, isReady };
};