import { useState } from 'react';
import React from 'react';
import { Task, Priority, sortTasksByPriority, filterTasks, loadTasks, saveTasks, FilterType, generateId } from './types'
import { TaskForm } from './components/TaskForm'
import { TaskItem } from './components/TaskItem'

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [filter, setFilter] = useState<FilterType>('all')

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>): void => {
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [...prev, newTask])
    saveTasks([...tasks, newTask])
  }

  const handleToggleComplete = (id: string): void => {
    setTasks((prev) => prev.map((task) => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
    saveTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleDelete = (id: string): void => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
    saveTasks(tasks.filter(task => task.id !== id))
  }

  const filteredTasks = filterTasks(tasks, filter)
  const sortedTasks = sortTasksByPriority(filteredTasks)

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div style={{ maxWidth: '640px', width: '100%' }}>
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">タスク管理アプリ</h1>
          <p className="text-gray-500 text-sm">チームの日次タスクを管理しましょう</p>
        </header>

        <TaskForm onAdd={handleAddTask} />

        <div className="flex gap-2 mb-4 bg-white rounded-lg shadow p-1">
          {(['all', 'active', 'completed'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                filter === f 
                  ? 'bg-blue-500 text-white shadow' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {f === 'all' && '全件'}
              {f === 'active' && '未完了'}
              {f === 'completed' && '完了済み'}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {sortedTasks.length === 0 ? (
            <p className="text-center text-gray-400 py-8">タスクがありません</p>
          ) : (
            sortedTasks.map((task) => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggleComplete={handleToggleComplete}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {tasks.length > 0 && (
          <footer className="mt-6 text-center text-xs text-gray-400">
            タスク数：{tasks.length} | 
            完了：{tasks.filter(t => t.completed).length}
          </footer>
        )}
      </div>
    </div>
  )
}
