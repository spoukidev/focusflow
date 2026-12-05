import { useCallback, useEffect, useState } from 'react';
import { TIMER_DURATIONS, type TimerMode } from '../types/task';
import { playCompletionChime } from '../utils/time';

interface UsePomodoroOptions {
  onFocusComplete: () => void;
}

export function usePomodoro({ onFocusComplete }: UsePomodoroOptions) {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState<number>(TIMER_DURATIONS.focus);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [sessionsCompleted, setSessionsCompleted] = useState<number>(0);

  const switchMode = useCallback((nextMode: TimerMode) => {
    setIsRunning(false);
    setMode(nextMode);
    setSecondsLeft(TIMER_DURATIONS[nextMode]);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(TIMER_DURATIONS[mode]);
  }, [mode]);

  const toggle = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          playCompletionChime();
          if (mode === 'focus') {
            setSessionsCompleted((count) => count + 1);
            onFocusComplete();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, mode, onFocusComplete]);

  return {
    mode,
    secondsLeft,
    totalSeconds: TIMER_DURATIONS[mode],
    isRunning,
    sessionsCompleted,
    switchMode,
    toggle,
    reset,
  };
}
