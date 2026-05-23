import { TaskItem } from "./TaskItem"

export const TaskList = ({ allTask, handleCompleteTask, handleDeleteTask }) => {
  return (
    allTask.map(task => {
      return (
        <TaskItem
          key={task.id}
          task={task}
          handleCompleteTask={handleCompleteTask}
          handleDeleteTask={handleDeleteTask}
        />
      )
    })

  )
}