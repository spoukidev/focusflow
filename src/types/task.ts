export type ColumnId = 'backlog' | 'in-progress' | 'review' | 'done';

export type Priority = 'low' | 'medium' | 'high';

export type TimerMode = 'focus' | 'short-break' | 'long-break';

export interface Task {
  id: string;
  title: string;
  description: string;
  column: ColumnId;
  priority: Priority;
  tags: string[];
  estimatedPomodoros: number;
  completedPomodoros: number;
  createdAt: string;
}

export interface ColumnDefinition {
  id: ColumnId;
  title: string;
  accent: string;
}

export const COLUMNS: ColumnDefinition[] = [
  { id: 'backlog', title: 'Backlog', accent: '#64748b' },
  { id: 'in-progress', title: 'In Progress', accent: '#3b82f6' },
  { id: 'review', title: 'Review', accent: '#f59e0b' },
  { id: 'done', title: 'Done', accent: '#10b981' },
];

export const TIMER_DURATIONS: Record<TimerMode, number> = {
  focus: 25 * 60,
  'short-break': 5 * 60,
  'long-break': 15 * 60,
};
