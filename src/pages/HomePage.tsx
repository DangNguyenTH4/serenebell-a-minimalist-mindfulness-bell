import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Bell, Volume2, ChevronDown } from 'lucide-react';
import { useBellStore, sounds } from '@/store/bell-store';
import { useAudioPlayer } from '@/hooks/use-audio-player';
import { MinimalLayout } from '@/components/layout/MinimalLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};
export function HomePage() {
  const duration = useBellStore((s) => s.duration);
  const setDuration = useBellStore((s) => s.setDuration);
  const remainingSeconds = useBellStore((s) => s.remainingSeconds);
  const isRunning = useBellStore((s) => s.isRunning);
  const selectedSound = useBellStore((s) => s.selectedSound);
  const setSelectedSound = useBellStore((s) => s.setSelectedSound);
  const startTimer = useBellStore((s) => s.startTimer);
  const pauseTimer = useBellStore((s) => s.pauseTimer);
  const resetTimer = useBellStore((s) => s.resetTimer);
  const tick = useBellStore((s) => s.tick);
  const isFinished = useBellStore((s) => s.isFinished);
  const setIsFinished = useBellStore((s) => s.setIsFinished);
  const volume = useBellStore((s) => s.volume);
  const setVolume = useBellStore((s) => s.setVolume);
  const { play: playBellSound } = useAudioPlayer(selectedSound, volume);
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      tick();
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);
  useEffect(() => {
    if (isFinished) {
      playBellSound();
      setIsFinished(false); // Reset finished state after playing sound
    }
  }, [isFinished, playBellSound, setIsFinished]);
  const totalSeconds = useMemo(() => duration * 60, [duration]);
  const progress = useMemo(() => (totalSeconds - remainingSeconds) / totalSeconds, [totalSeconds, remainingSeconds]);
  const handleDurationChange = (value: number[]) => {
    setDuration(value[0]);
  };
  const toggleTimer = () => {
    if (isRunning) {
      pauseTimer();
    } else {
      startTimer();
    }
  };
  return (
    <MinimalLayout>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <Card className="w-full max-w-md mx-auto shadow-xl border-border/50 bg-card/80 backdrop-blur-lg">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Bell className="w-6 h-6 text-primary" />
              <CardTitle className="text-2xl font-display">SereneBell</CardTitle>
            </div>
            <p className="text-muted-foreground">Your minimalist mindfulness timer.</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center space-y-8 pt-4">
            <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
              <motion.svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" className="stroke-muted/20" strokeWidth="5" fill="transparent" />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  className="stroke-primary"
                  strokeWidth="5"
                  fill="transparent"
                  strokeLinecap="round"
                  transform="rotate(-90 50 50)"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress }}
                  transition={{ duration: 1, ease: 'linear' }}
                />
              </motion.svg>
              <AnimatePresence mode="wait">
                <motion.div
                  key={remainingSeconds}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-5xl md:text-6xl font-mono text-foreground tabular-nums"
                >
                  {formatTime(remainingSeconds)}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="w-full max-w-xs space-y-6">
              <div className="space-y-2">
                <label htmlFor="duration" className="text-sm font-medium text-muted-foreground">
                  Duration: {duration} minutes
                </label>
                <Slider
                  id="duration"
                  min={1}
                  max={60}
                  step={1}
                  value={[duration]}
                  onValueChange={handleDurationChange}
                  disabled={isRunning}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="sound" className="text-sm font-medium text-muted-foreground">
                  Bell Sound
                </label>
                <Select value={selectedSound} onValueChange={setSelectedSound} disabled={isRunning}>
                  <SelectTrigger id="sound" className="w-full">
                    <SelectValue placeholder="Select a sound" />
                  </SelectTrigger>
                  <SelectContent>
                    {sounds.map((sound) => (
                      <SelectItem key={sound.url} value={sound.url}>
                        {sound.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label htmlFor="volume" className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Volume2 className="w-4 h-4" /> Volume
                </label>
                <Slider
                  id="volume"
                  min={0}
                  max={1}
                  step={0.1}
                  value={[volume]}
                  onValueChange={(value) => setVolume(value[0])}
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-center gap-4 pt-6">
            <Button
              onClick={toggleTimer}
              size="lg"
              className={cn(
                "w-32 transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95",
                isRunning ? "bg-amber-500 hover:bg-amber-600" : "bg-primary hover:bg-primary/90"
              )}
            >
              <AnimatePresence mode="wait">
                {isRunning ? (
                  <motion.span
                    key="pause"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <Pause className="w-5 h-5" /> Pause
                  </motion.span>
                ) : (
                  <motion.span
                    key="start"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <Play className="w-5 h-5" /> Start
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
            <Button
              onClick={resetTimer}
              variant="outline"
              size="lg"
              className="transition-transform transform hover:scale-105 active:scale-95"
              disabled={!isRunning && remainingSeconds === totalSeconds}
            >
              <RotateCcw className="w-5 h-5" />
              <span className="sr-only">Reset</span>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </MinimalLayout>
  );
}