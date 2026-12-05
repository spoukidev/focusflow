import { describe, expect, it } from 'vitest';
import { calculateProgress, filterTasks, formatSeconds, getColumnSummary } from './time';
import type { Task } from '../types/task';

const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Design system tokens',
    description: 'Finalize color variables and typography scale',
    column: 'in-progress',
    priority: 'high',
    tags: ['design', 'ui'],
    estimatedPomodoros: 3,
    completedPomodoros: 1,
    createdAt: '2026-01-01T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'Write unit tests',
    description: 'Cover utility helpers and state transitions',
    column: 'backlog',
    priority: 'medium',
    tags: ['testing'],
    estimatedPomodoros: 2,
    completedPomodoros: 0,
    createdAt: '2026-01-01T11:00:00.000Z',
  },
];

describe('time and board utilities', () => {
  it('formats seconds as mm:ss', () => {
    expect(formatSeconds(1500)).toBe('25:00');
    expect(formatSeconds(65)).toBe('01:05');
    expect(formatSeconds(0)).toBe('00:00');
    expect(formatSeconds(-10)).toBe('00:00');
  });

  it('calculates timer completion percentage accurately', () => {
    expect(calculateProgress(1500, 1500)).toBe(0);
    expect(calculateProgress(750, 1500)).toBe(50);
    expect(calculateProgress(0, 1500)).toBe(100);
    expect(calculateProgress(10, 0)).toBe(0);
  });

  it('filters tasks by query and priority', () => {
    expect(filterTasks(sampleTasks, 'tokens', 'all')).toHaveLength(1);
    expect(filterTasks(sampleTasks, 'testing', 'medium')).toHaveLength(1);
    expect(filterTasks(sampleTasks, 'testing', 'high')).toHaveLength(0);
    expect(filterTasks(sampleTasks, '', 'all')).toHaveLength(2);
  });

  it('summarizes counts per column', () => {
    expect(getColumnSummary(sampleTasks)).toEqual({
      backlog: 1,
      'in-progress': 1,
      review: 0,
      done: 0,
    });
  });
});
