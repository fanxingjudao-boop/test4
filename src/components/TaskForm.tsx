import { useState } from 'react';
import React from 'react';
import { Task, Priority, generateId } from '../types'

interface TaskFormProps {
  onAdd: (task: Omit<Task, 'id' | 'createdAt'>) => void
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    
    onAdd({
      title,
      priority,
      completed: false,
    })
    
    setTitle('')
    setPriority('medium')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 bg-white rounded-lg shadow p-4">
      <div className="space-y-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="タスクを入力..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        
        <div className="flex gap-2">
          {(['high', 'medium', 'low'] as Priority[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`px-3 py-1 text-sm rounded ${
                priority === p 
                  ? p === 'high' ? 'bg-red-500 text-white' 
                  : p === 'medium' ? 'bg-blue-500 text-white' 
                  : 'bg-green-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {p === 'high' && '高'}
              {p === 'medium' && '中'}
              {p === 'low' && '低'}
            </button>
          ))}
        </div>

        <button
          type="submit"
          disabled={!title.trim()}
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          追加
        </button>
      </div>
    </form>
  )
}
