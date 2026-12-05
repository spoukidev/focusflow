import { Pause, Play, RotateCcw, Target } from 'lucide-react';
import type { Task, TimerMode } from '../types/task';
import { calculateProgress, formatSeconds } from '../utils/time';

interface PomodoroBarProps {
  mode: TimerMode;
  secondsLeft: number;
  totalSeconds: number;
  isRunning: boolean;
  sessionsCompleted: number;
  activeTask: Task | undefined;
  onSwitchMode: (mode: TimerMode) => void;
  onToggle: () => void;
  onReset: () => void;
}

const MODES: { id: TimerMode; label: string }[] = [
  { id: 'focus', label: 'Focus 25m' },
  { id: 'short-break', label: 'Short Break 5m' },
  { id: 'long-break', label: 'Long Break 15m' },
];

export function PomodoroBar({
  mode,
  secondsLeft,
  totalSeconds,
  isRunning,
  sessionsCompleted,
  activeTask,
  onSwitchMode,
  onToggle,
  onReset,
}: PomodoroBarProps) {
  const progress = calculateProgress(secondsLeft, totalSeconds);

  return (
    <section className="pomodoro-card" aria-label="Pomodoro timer">
      <div className="pomodoro-left">
        <div className="mode-tabs" role="tablist" aria-label="Timer mode">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={`mode-tab ${mode === item.id ? 'active' : ''}`}
              onClick={() => onSwitchMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="active-focus">
          <Target size={15} />
          <span>
            {activeTask ? (
              <>
                Focusing on <strong>{activeTask.title}</strong> ({activeTask.completedPomodoros}/
                {activeTask.estimatedPomodoros})
              </>
            ) : (
              'Click the target button on any task card to link your focus session'
            )}
          </span>
        </div>
      </div>

      <div className="pomodoro-right">
        <div className="timer-display" aria-live="polite">
          {formatSeconds(secondsLeft)}
        </div>

        <div className="timer-actions">
          <button type="button" className="primary-btn" onClick={onToggle}>
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button type="button" className="icon-btn" onClick={onReset} title="Reset timer">
            <RotateCcw size={16} />
          </button>
        </div>

        <div className="session-pill" title="Completed focus sessions today">
          {sessionsCompleted} {sessionsCompleted === 1 ? 'session' : 'sessions'}
        </div>
      </div>

      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </section>
  );
}
