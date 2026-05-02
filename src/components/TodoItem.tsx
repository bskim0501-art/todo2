import { useState, useRef, useEffect, type KeyboardEvent } from 'react'
import type { Todo } from '../types'

interface Props {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  const startEdit = () => {
    setEditing(true)
    setEditText(todo.text)
  }

  const commitEdit = () => {
    setEditing(false)
    onEdit(todo.id, editText)
  }

  const cancelEdit = () => {
    setEditing(false)
    setEditText(todo.text)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit()
    else if (e.key === 'Escape') cancelEdit()
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}${editing ? ' editing' : ''}`}>
      {editing ? (
        <input
          ref={inputRef}
          className="todo-edit-input"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <div className="todo-view">
          <input
            type="checkbox"
            className="todo-check"
            id={`todo-${todo.id}`}
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
          <label
            htmlFor={`todo-${todo.id}`}
            className="todo-label"
            onDoubleClick={startEdit}
          >
            {todo.text}
          </label>
          <button
            className="todo-delete-btn"
            onClick={() => onDelete(todo.id)}
            aria-label="삭제"
          >
            ✕
          </button>
        </div>
      )}
    </li>
  )
}
