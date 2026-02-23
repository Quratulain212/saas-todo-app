import { useState, useEffect } from "react"

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Design landing page", status: "todo" },
    { id: 2, text: "Setup authentication", status: "progress" },
    { id: 3, text: "Deploy to Netlify", status: "done" }
  ])

  const [dark, setDark] = useState(false)
  const [newTask, setNewTask] = useState("")

  // ✅ Apply dark mode to <html>
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [dark])

  const addTask = () => {
    if (!newTask.trim()) return
    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask, status: "todo" }
    ])
    setNewTask("")
  }

  const onDragStart = (e, id) => {
    e.dataTransfer.setData("id", id)
  }

  const onDrop = (e, status) => {
    const id = e.dataTransfer.getData("id")
    setTasks(tasks.map(task =>
      task.id == id ? { ...task, status } : task
    ))
  }

  const allowDrop = (e) => e.preventDefault()

  const column = (title, status) => (
    <div
      onDrop={(e) => onDrop(e, status)}
      onDragOver={allowDrop}
      className="flex-1 bg-gray-100 dark:bg-gray-800 p-4 rounded-xl transition-all"
    >
      <h2 className="font-bold text-lg mb-4">{title}</h2>

      {tasks
        .filter(task => task.status === status)
        .map(task => (
          <div
            key={task.id}
            draggable
            onDragStart={(e) => onDragStart(e, task.id)}
            className="bg-white dark:bg-gray-700 p-3 mb-3 rounded-lg shadow cursor-grab active:cursor-grabbing transition hover:scale-105"
          >
            {task.text}
          </div>
        ))}
    </div>
  )

  return (
    <div className="min-h-screen transition-all bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">SaaS Task Manager</h1>

        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Add Task */}
      <div className="flex gap-3 mb-8">
        <input
          type="text"
          placeholder="Add new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border dark:bg-gray-800 dark:border-gray-700"
        />
        <button
          onClick={addTask}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Add
        </button>
      </div>

      {/* Columns */}
      <div className="flex gap-6">
        {column("To Do", "todo")}
        {column("In Progress", "progress")}
        {column("Done", "done")}
      </div>

    </div>
  )
}