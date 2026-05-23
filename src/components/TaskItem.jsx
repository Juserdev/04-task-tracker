export const TaskItem = ({ task, handleCompleteTask, handleDeleteTask }) => {
  return (
    <div className={`container-tasks ${task.completed ? 'isComplete' : ''}`}>
      <span className="id">{task.id}</span>
      <span className="task-info">{task.title}</span>
      <button className='completed-task' onClick={() => handleCompleteTask(task.id)}>
        {task.completed
          ? 'Descompletar tarea'
          : 'Completar tarea'}
      </button>
      <button className='delete-task' onClick={() => handleDeleteTask(task.id)} >eliminar tarea</button>
    </div>
  )
}