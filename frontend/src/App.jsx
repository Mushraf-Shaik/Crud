import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  })
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(false)

  // Fetch all tasks on component mount
  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/tasks`)
      setTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title.trim()) {
      alert('Please enter a task title')
      return
    }

    try {
      if (editingTask) {
        // Update existing task
        await axios.put(`${API_BASE_URL}/tasks/${editingTask._id}`, formData)
        setEditingTask(null)
      } else {
        // Create new task
        await axios.post(`${API_BASE_URL}/tasks`, formData)
      }

      setFormData({ title: '', description: '' })
      fetchTasks()
    } catch (error) {
      console.error('Error saving task:', error)
      alert('Error saving task. Please try again.')
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setFormData({
      title: task.title,
      description: task.description
    })
  }

  const handleCancelEdit = () => {
    setEditingTask(null)
    setFormData({ title: '', description: '' })
  }

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_BASE_URL}/tasks/${taskId}`)
        fetchTasks()
      } catch (error) {
        console.error('Error deleting task:', error)
        alert('Error deleting task. Please try again.')
      }
    }
  }

  const handleToggleComplete = async (task) => {
    try {
      await axios.put(`${API_BASE_URL}/tasks/${task._id}`, {
        ...task,
        isCompleted: !task.isCompleted
      })
      fetchTasks()
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Task Manager
        </h1>

        {/* Task Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            {editingTask ? 'Edit Task' : 'Add New Task'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                Task Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter task title..."
                required
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Task Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter task description..."
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
              >
                {editingTask ? 'Update Task' : 'Add Task'}
              </button>

              {editingTask && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-md transition duration-200"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Tasks List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Your Tasks ({tasks.length})
          </h2>

          {loading ? (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading tasks...</div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500">No tasks yet. Add your first task above!</div>
            </div>
          ) : (
            <div className="space-y-4">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className={`border rounded-lg p-4 transition duration-200 ${task.isCompleted
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <input
                        type="checkbox"
                        checked={task.isCompleted}
                        onChange={() => handleToggleComplete(task)}
                        className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />

                      <div className="flex-1">
                        <h3 className={`text-lg font-medium ${task.isCompleted
                            ? 'text-green-700 line-through'
                            : 'text-gray-800'
                          }`}>
                          {task.title}
                        </h3>

                        {task.description && (
                          <p className={`mt-1 text-sm ${task.isCompleted
                              ? 'text-green-600 line-through'
                              : 'text-gray-600'
                            }`}>
                            {task.description}
                          </p>
                        )}

                        <p className="mt-2 text-xs text-gray-400">
                          Created: {new Date(task.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => handleEdit(task)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium py-1 px-3 rounded transition duration-200"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(task._id)}
                        className="bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-1 px-3 rounded transition duration-200"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App