import { Download, Moon, Plus, Search, Sun, Upload } from 'lucide-react';
import { useRef } from 'react';
import type { Priority } from '../types/task';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  priorityFilter: Priority | 'all';
  onPriorityFilterChange: (value: Priority | 'all') => void;
  theme: Theme;
  onToggleTheme: () => void;
  onNewTask: () => void;
  onExport: () => void;
  onImport: (raw: string) => void;
}

export function Header({
  query,
  onQueryChange,
  priorityFilter,
  onPriorityFilterChange,
  theme,
  onToggleTheme,
  onNewTask,
  onExport,
  onImport,
}: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImport(reader.result);
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-dot" aria-hidden="true" />
        <div>
          <h1>FocusFlow</h1>
          <p className="subtitle">Kanban &amp; Pomodoro Workspace</p>
        </div>
      </div>

      <div className="toolbar">
        <label className="search-box" aria-label="Search tasks">
          <Search size={16} />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search tasks or tags..."
          />
        </label>

        <select
          className="select-control"
          aria-label="Filter by priority"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value as Priority | 'all')}
        >
          <option value="all">All priorities</option>
          <option value="high">High priority</option>
          <option value="medium">Medium priority</option>
          <option value="low">Low priority</option>
        </select>

        <button type="button" className="icon-btn" onClick={onExport} title="Export JSON">
          <Download size={16} />
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={() => fileInputRef.current?.click()}
          title="Import JSON"
        >
          <Upload size={16} />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          onChange={handleFileChange}
          hidden
        />

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          aria-label="Toggle color theme"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button type="button" className="primary-btn" onClick={onNewTask}>
          <Plus size={16} />
          New Task
        </button>
      </div>
    </header>
  );
}
