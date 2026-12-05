import { useCallback, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { KanbanBoard } from './components/KanbanBoard';
import { PomodoroBar } from './components/PomodoroBar';
import { TaskModal } from './components/TaskModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePomodoro } from './hooks/usePomodoro';
import { useTheme } from './hooks/useTheme';
import type { ColumnId, Priority, Task } from './types/task';
import { DEFAULT_TASKS, parseImportedTasks } from './utils/storage';
import { filterTasks } from './utils/time';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [tasks, setTasks] = useLocalStorage<Task[]>('focusflow-tasks', DEFAULT_TASKS);
  const [activeTaskId, setActiveTaskId] = useLocalStorage<string | null>(
    'focusflow-active-task',
    DEFAULT_TASKS[1]?.id ?? null
  );

  const [query, setQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultColumn, setDefaultColumn] = useState<ColumnId>('backlog');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setStatusNotice(message);
    window.setTimeout(() => setStatusNotice(null), 3200);
  }, []);

  const handleFocusComplete = useCallback(() => {
    if (!activeTaskId) return;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === activeTaskId
          ? { ...task, completedPomodoros: task.completedPomodoros + 1 }
          : task
      )
    );
    notify('Focus session complete — logged +1 Pomodoro.');
  }, [activeTaskId, notify, setTasks]);

  const pomodoro = usePomodoro({ onFocusComplete: handleFocusComplete });

  const filteredTasks = useMemo(
    () => filterTasks(tasks, query, priorityFilter),
    [tasks, query, priorityFilter]
  );

  const activeTask = useMemo(
    () => tasks.find((task) => task.id === activeTaskId),
    [tasks, activeTaskId]
  );

  const handleMoveTask = (taskId: string, column: ColumnId) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, column } : t)));
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (activeTaskId === taskId) setActiveTaskId(null);
  };

  const handleOpenCreate = (column: ColumnId = 'backlog') => {
    setEditingTask(null);
    setDefaultColumn(column);
    setModalOpen(true);
  };

  const handleOpenEdit = (task: Task) => {
    setEditingTask(task);
    setDefaultColumn(task.column);
    setModalOpen(true);
  };

  const handleSaveTask = (data: Omit<Task, 'id' | 'createdAt' | 'completedPomodoros'>) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...data } : t))
      );
    } else {
      const next: Task = {
        ...data,
        id: `task-${crypto.randomUUID().slice(0, 8)}`,
        completedPomodoros: 0,
        createdAt: new Date().toISOString(),
      };
      setTasks((prev) => [next, ...prev]);
    }
    setModalOpen(false);
    setEditingTask(null);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `focusflow-board-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify('Exported board to JSON.');
  };

  const handleImport = (raw: string) => {
    const parsed = parseImportedTasks(raw);
    if (!parsed) {
      notify('Import failed: invalid FocusFlow JSON format.');
      return;
    }
    setTasks(parsed);
    notify(`Imported ${parsed.length} tasks.`);
  };

  return (
    <div className="app-shell">
      <Header
        query={query}
        onQueryChange={setQuery}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewTask={() => handleOpenCreate('backlog')}
        onExport={handleExport}
        onImport={handleImport}
      />

      {statusNotice && (
        <div className="toast" role="status">
          {statusNotice}
        </div>
      )}

      <PomodoroBar
        mode={pomodoro.mode}
        secondsLeft={pomodoro.secondsLeft}
        totalSeconds={pomodoro.totalSeconds}
        isRunning={pomodoro.isRunning}
        sessionsCompleted={pomodoro.sessionsCompleted}
        activeTask={activeTask}
        onSwitchMode={pomodoro.switchMode}
        onToggle={pomodoro.toggle}
        onReset={pomodoro.reset}
      />

      <KanbanBoard
        tasks={filteredTasks}
        activeTaskId={activeTaskId}
        onMoveTask={handleMoveTask}
        onFocusTask={(id) => setActiveTaskId((prev) => (prev === id ? null : id))}
        onEditTask={handleOpenEdit}
        onDeleteTask={handleDeleteTask}
        onQuickAdd={handleOpenCreate}
      />

      {modalOpen && (
        <TaskModal
          initialTask={editingTask}
          defaultColumn={defaultColumn}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={handleSaveTask}
        />
      )}
    </div>
  );
}

export default App;
