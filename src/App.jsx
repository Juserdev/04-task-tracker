
import { useState } from 'react'
import './App.css'
import { CounterTask } from './components/CounterTask'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'

function App() {

  const task = {
    id: 0,
    title: '',
    completed: false
  }


  const handleOnChange = (e) => {
    setNewTask({
      ...newTask,
      id: allTask.length + 1,
      title: e.target.value
    })
  }

  const handleOnSubmit = (e) => {
    e.preventDefault()
    setAllTask([...allTask, newTask])
  }

  const handleCompleteTask = (id) => {
    const updatedTasks = allTask.map(task => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed
        }
      }
      return task
    })

    setAllTask(updatedTasks)
  }

  const handleDeleteTask = (id) => {
    const deleteTasks = allTask.filter(task => task.id !== id)
    setAllTask(deleteTasks)
  }

  const [newTask, setNewTask] = useState(task)
  const [allTask, setAllTask] = useState([])


  return (
    <div className="container-general">
      <h1>To-do</h1>

      <CounterTask allTask={allTask} />

      <TaskForm
        handleOnSubmit={handleOnSubmit}
        handleOnChange={handleOnChange}
        newTask={newTask}
      />

      <TaskList
        allTask={allTask}
        handleCompleteTask={handleCompleteTask}
        handleDeleteTask={handleDeleteTask}
      />


    </div >
  )
}

export default App
