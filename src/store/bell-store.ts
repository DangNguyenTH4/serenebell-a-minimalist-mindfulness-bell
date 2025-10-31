import { create } from 'zustand';
export const sounds = [
  { name: 'Tibetan Bowl', url: 'https://cdn.freesound.org/previews/517/517448_11289675-lq.mp3' },
  { name: 'Zen Temple Bell', url: 'https://cdn.freesound.org/previews/153/153692_2648366-lq.mp3' },
  { name: 'Singing Bowl', url: 'https://cdn.freesound.org/previews/423/423137_8324832-lq.mp3' },
  { name: 'Peaceful Bell', url: 'https://cdn.freesound.org/previews/35/35346_359-lq.mp3' },
];
interface BellState {
  duration: number; // in minutes
  remainingSeconds: number;
  isRunning: boolean;
  selectedSound: string;
  volume: number;
  setDuration: (minutes: number) => void;
  setSelectedSound: (url: string) => void;
  setVolume: (volume: number) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tick: () => void;
  isFinished: boolean;
  setIsFinished: (finished: boolean) => void;
}
export const useBellStore = create<BellState>((set, get) => ({
  duration: 10,
  remainingSeconds: 10 * 60,
  isRunning: false,
  selectedSound: sounds[0].url,
  volume: 0.75,
  isFinished: false,
  setDuration: (minutes) => {
    set({
      duration: minutes,
      remainingSeconds: minutes * 60,
      isRunning: false,
      isFinished: false,
    });
  },
  setSelectedSound: (url) => set({ selectedSound: url }),
  setVolume: (volume) => set({ volume }),
  startTimer: () => set({ isRunning: true, isFinished: false }),
  pauseTimer: () => set({ isRunning: false }),
  resetTimer: () => {
    set({
      remainingSeconds: get().duration * 60,
      isRunning: false,
      isFinished: false,
    });
  },
  tick: () => {
    set((state) => {
      if (state.remainingSeconds > 0) {
        return { remainingSeconds: state.remainingSeconds - 1 };
      }
      return { isRunning: false, isFinished: true };
    });
  },
  setIsFinished: (finished) => set({ isFinished: finished }),
}));