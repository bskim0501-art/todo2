import type { FilterType } from '../types'

const LABELS: Record<FilterType, string> = {
  all: '전체',
  active: '진행 중',
  completed: '완료',
}

interface Props {
  filter: FilterType
  onFilterChange: (f: FilterType) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

export function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: Props) {
  return (
    <div className="todo-footer">
      <span className="todo-count">
        <strong>{activeCount}</strong>개 남음
      </span>
      <div className="filter-group">
        {(Object.keys(LABELS) as FilterType[]).map(f => (
          <button
            key={f}
            className={`filter-btn${filter === f ? ' active' : ''}`}
            onClick={() => onFilterChange(f)}
          >
            {LABELS[f]}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button className="clear-btn" onClick={onClearCompleted}>
          완료 항목 삭제
        </button>
      )}
    </div>
  )
}
