import { Pencil, Target, Trash2 } from 'lucide-react';
import type { Task } from '../types/task';

interface TaskCardProps {
  task: Task;
  isFocused: boolean;
  onDragStart: (taskId: string) => void;
  onFocus: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TaskCard({
  task,
  isFocused,
  onDragStart,
  onFocus,
  onEdit,
  onDelete,
}: TaskCardProps) {
  return (
    <article
      className={`task-card ${isFocused ? 'focused' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', task.id);
        onDragStart(task.id);
      }}
    >
      <div className="task-card-header">
        <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
        <div className="card-actions">
          <button
            type="button"
            className={`mini-btn ${isFocused ? 'active' : ''}`}
            onClick={() => onFocus(task.id)}
            title="Set as active focus task"
            aria-label={`Focus on ${task.title}`}
          >
            <Target size={14} />
          </button>
          <button
            type="button"
            className="mini-btn"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label={`Edit ${task.title}`}
          >
            <Pencil size={14} />
          </button>
          <button
            type="button"
            className="mini-btn danger"
            onClick={() => onDelete(task.id)}
            title="Delete task"
            aria-label={`Delete ${task.title}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-footer">
        <div className="tag-list">
          {task.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>
        <span className="pomo-count" title="Completed / estimated Pomodoros">
          {task.completedPomodoros}/{task.estimatedPomodoros}
        </span>
      </div>
    </article>
  );
}
