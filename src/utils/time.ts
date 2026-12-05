import type { ColumnId, Priority, Task } from '../types/task';

export function formatSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function calculateProgress(remainingSeconds: number, totalSeconds: number): number {
  if (totalSeconds <= 0) return 0;
  const elapsed = Math.min(totalSeconds, Math.max(0, totalSeconds - remainingSeconds));
  return Math.round((elapsed / totalSeconds) * 100);
}

export function filterTasks(
  tasks: Task[],
  query: string,
  priorityFilter: Priority | 'all'
): Task[] {
  const normalizedQuery = query.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    if (!matchesPriority) return false;
    if (!normalizedQuery) return true;

    const inTitle = task.title.toLowerCase().includes(normalizedQuery);
    const inDesc = task.description.toLowerCase().includes(normalizedQuery);
    const inTags = task.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery));
    return inTitle || inDesc || inTags;
  });
}

export function getColumnSummary(tasks: Task[]): Record<ColumnId, number> {
  return tasks.reduce<Record<ColumnId, number>>(
    (acc, task) => {
      acc[task.column] += 1;
      return acc;
    },
    { backlog: 0, 'in-progress': 0, review: 0, done: 0 }
  );
}

export function playCompletionChime(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.14 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.14);
      osc.stop(ctx.currentTime + idx * 0.14 + 0.36);
    });
  } catch {
    // Audio playback is optional and ignored if blocked by browser autoplay policy.
  }
}
