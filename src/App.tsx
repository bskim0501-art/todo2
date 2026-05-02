import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoItem } from './components/TodoItem'
import { TodoFilter } from './components/TodoFilter'
import './App.css'

export default function App() {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
    allCompleted,
  } = useTodos()

  return (
    <div className="app">
      <header>
        <h1 className="app-title">todos</h1>
      </header>

      <div className="todo-card">
        <TodoInput
          onAdd={addTodo}
          onToggleAll={toggleAll}
          hasItems={allTodos.length > 0}
          allCompleted={allCompleted}
        />

        {todos.length > 0 && (
          <ul className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </ul>
        )}

        {todos.length === 0 && allTodos.length > 0 && (
          <p className="empty-filter">해당하는 항목이 없습니다.</p>
        )}

        {allTodos.length === 0 && (
          <p className="empty-state">할 일을 입력해서 시작하세요 ✓</p>
        )}

        {allTodos.length > 0 && (
          <TodoFilter
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}
      </div>

      <p className="app-hint">더블 클릭으로 수정 · Enter로 저장 · Esc로 취소</p>
    </div>
  )
}
