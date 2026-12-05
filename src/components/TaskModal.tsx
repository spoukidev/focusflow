import { X } from 'lucide-react';
import { useState } from 'react';
import { COLUMNS, type ColumnId, type Priority, type Task } from '../types/task';

interface TaskModalProps {
  initialTask: Task | null;
  defaultColumn: ColumnId;
  onClose: () => void;
  onSave: (data: Omit<Task, 'id' | 'createdAt' | 'completedPomodoros'>) => void;
}

export function TaskModal({ initialTask, defaultColumn, onClose, onSave }: TaskModalProps) {
  const [title, setTitle] = useState(initialTask?.title ?? '');
  const [description, setDescription] = useState(initialTask?.description ?? '');
  const [column, setColumn] = useState<ColumnId>(initialTask?.column ?? defaultColumn);
  const [priority, setPriority] = useState<Priority>(initialTask?.priority ?? 'medium');
  const [tagsInput, setTagsInput] = useState(initialTask?.tags.join(', ') ?? '');
  const [estimatedPomodoros, setEstimatedPomodoros] = useState(
    initialTask?.estimatedPomodoros ?? 2
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const tags = tagsInput
      .split(',')
      .map((tag) => tag.trim().toLowerCase())
      .filter(Boolean);

    onSave({
      title: trimmed,
      description: description.trim(),
      column,
      priority,
      tags: Array.from(new Set(tags)),
      estimatedPomodoros: Math.max(1, Math.min(20, estimatedPomodoros)),
    });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-panel">
        <div className="modal-header">
          <h2 id="modal-title">{initialTask ? 'Edit Task' : 'Create Task'}</h2>
          <button type="button" className="mini-btn" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <label className="field">
            <span>Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Ship authentication middleware"
              required
              autoFocus
            />
          </label>

          <label className="field">
            <span>Description</span>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional acceptance criteria or notes..."
            />
          </label>

          <div className="field-row">
            <label className="field">
              <span>Column</span>
              <select value={column} onChange={(e) => setColumn(e.target.value as ColumnId)}>
                {COLUMNS.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Priority</span>
              <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </label>

            <label className="field">
              <span>Est. Pomodoros</span>
              <input
                type="number"
                min={1}
                max={20}
                value={estimatedPomodoros}
                onChange={(e) => setEstimatedPomodoros(Number(e.target.value) || 1)}
              />
            </label>
          </div>

          <label className="field">
            <span>Tags (comma-separated)</span>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="frontend, api, bugfix"
            />
          </label>

          <div className="modal-actions">
            <button type="button" className="ghost-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              {initialTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
