import { RotateCcw } from 'lucide-react';
import Button from './Button';

export default function FilterPanel({ groups, values, onChange, onReset }) {
  return (
    <aside className="glass-card filter-panel" aria-label="Filters">
      <div className="flex-between">
        <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Filters</h3>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw size={14} /> Reset
        </Button>
      </div>

      {groups.map((group) => (
        <div key={group.key}>
          <div className="filter-group-title">{group.label}</div>
          <select
            className="form-control"
            value={values[group.key] || 'All'}
            onChange={(e) => onChange(group.key, e.target.value)}
            aria-label={group.label}
          >
            {group.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ))}
    </aside>
  );
}
