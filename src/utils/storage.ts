import type { Task } from '../types/task';

export const DEFAULT_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Define sprint architecture',
    description: 'Break down component boundaries, state persistence, and keyboard shortcuts.',
    column: 'done',
    priority: 'medium',
    tags: ['architecture', 'planning'],
    estimatedPomodoros: 2,
    completedPomodoros: 2,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'task-2',
    title: 'Implement drag-and-drop board',
    description: 'Support smooth column transitions and visual drop targets across all workflow stages.',
    column: 'in-progress',
    priority: 'high',
    tags: ['frontend', 'ux'],
    estimatedPomodoros: 4,
    completedPomodoros: 2,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'task-3',
    title: 'Audit accessibility & focus states',
    description: 'Verify contrast ratios, keyboard navigation, and screen reader labels.',
    column: 'review',
    priority: 'high',
    tags: ['a11y', 'qa'],
    estimatedPomodoros: 2,
    completedPomodoros: 1,
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'task-4',
    title: 'Add JSON board export/import',
    description: 'Allow backing up and restoring workspace tasks with schema validation.',
    column: 'backlog',
    priority: 'low',
    tags: ['data', 'feature'],
    estimatedPomodoros: 2,
    completedPomodoros: 0,
    createdAt: new Date().toISOString(),
  },
];

export function parseImportedTasks(raw: string): Task[] | null {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const validColumns = new Set(['backlog', 'in-progress', 'review', 'done']);
    const validPriorities = new Set(['low', 'medium', 'high']);

    const tasks: Task[] = [];
    for (const item of parsed) {
      if (typeof item !== 'object' || item === null) return null;
      const candidate = item as Record<string, unknown>;
      if (
        typeof candidate.id !== 'string' ||
        typeof candidate.title !== 'string' ||
        typeof candidate.column !== 'string' ||
        !validColumns.has(candidate.column) ||
        typeof candidate.priority !== 'string' ||
        !validPriorities.has(candidate.priority)
      ) {
        return null;
      }

      tasks.push({
        id: candidate.id,
        title: candidate.title,
        description: typeof candidate.description === 'string' ? candidate.description : '',
        column: candidate.column as Task['column'],
        priority: candidate.priority as Task['priority'],
        tags: Array.isArray(candidate.tags)
          ? candidate.tags.filter((t): t is string => typeof t === 'string')
          : [],
        estimatedPomodoros:
          typeof candidate.estimatedPomodoros === 'number' && candidate.estimatedPomodoros > 0
            ? candidate.estimatedPomodoros
            : 1,
        completedPomodoros:
          typeof candidate.completedPomodoros === 'number' && candidate.completedPomodoros >= 0
            ? candidate.completedPomodoros
            : 0,
        createdAt:
          typeof candidate.createdAt === 'string'
            ? candidate.createdAt
            : new Date().toISOString(),
      });
    }

    return tasks;
  } catch {
    return null;
  }
}
