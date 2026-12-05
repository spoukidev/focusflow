import { Plus } from 'lucide-react';
import { useState } from 'react';
import { COLUMNS, type ColumnId, type Task } from '../types/task';
import { TaskCard } from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  activeTaskId: string | null;
  onMoveTask: (taskId: string, column: ColumnId) => void;
  onFocusTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onQuickAdd: (column: ColumnId) => void;
}

export function KanbanBoard({
  tasks,
  activeTaskId,
  onMoveTask,
  onFocusTask,
  onEditTask,
  onDeleteTask,
  onQuickAdd,
}: KanbanBoardProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<ColumnId | null>(null);

  return (
    <main className="board" aria-label="Kanban task board">
      {COLUMNS.map((col) => {
        const columnTasks = tasks.filter((t) => t.column === col.id);
        const isOver = overColumn === col.id;

        return (
          <section
            key={col.id}
            className={`column ${isOver ? 'drag-over' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              if (overColumn !== col.id) setOverColumn(col.id);
            }}
            onDragLeave={() => setOverColumn(null)}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData('text/plain') || draggedId;
              if (id) onMoveTask(id, col.id);
              setDraggedId(null);
              setOverColumn(null);
            }}
          >
            <header className="column-header">
              <div className="column-title-group">
                <span className="column-dot" style={{ backgroundColor: col.accent }} />
                <h2>{col.title}</h2>
                <span className="count-badge">{columnTasks.length}</span>
              </div>
              <button
                type="button"
                className="mini-btn"
                onClick={() => onQuickAdd(col.id)}
                title={`Add task to ${col.title}`}
                aria-label={`Add task to ${col.title}`}
              >
                <Plus size={15} />
              </button>
            </header>

            <div className="column-body">
              {columnTasks.length === 0 ? (
                <div className="empty-column">Drop tasks here</div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isFocused={task.id === activeTaskId}
                    onDragStart={setDraggedId}
                    onFocus={onFocusTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </main>
  );
}
