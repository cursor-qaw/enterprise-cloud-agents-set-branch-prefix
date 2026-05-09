import { useState } from 'react'
import './App.css'

export default function App() {
  const [items, setItems] = useState([])
  const [draft, setDraft] = useState('')

  function addItem(e) {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setItems((prev) => [...prev, { id: crypto.randomUUID(), text }])
    setDraft('')
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function logTesting() {
    console.log('Testing')
  }

  return (
    <main className="app">
      <h1>To-do</h1>

      <form className="add" onSubmit={addItem}>
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="New task"
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <button
        type="button"
        onClick={logTesting}
        style={{
          marginBottom: '1.25rem',
          padding: '0.5rem 0.85rem',
          font: 'inherit',
          fontWeight: 500,
          color: '#08060d',
          background: 'yellow',
          border: '1px solid #d4b106',
          borderRadius: 6,
          cursor: 'pointer',
        }}
      >
        Test
      </button>

      {items.length === 0 ? (
        <p className="empty">No tasks yet.</p>
      ) : (
        <ul className="list">
          {items.map((item) => (
            <li key={item.id}>
              <span className="text">{item.text}</span>
              <button type="button" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
