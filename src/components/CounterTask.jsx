export const CounterTask = ({ allTask }) => {

  const totalTask = allTask.length
  const completedTask = allTask.filter(task => task.completed).length
  const pendingTask = allTask.filter(task => !task.completed).length

  return (
    <div className="container-counter">
      <h2>Contador de tareas</h2>
      <span>Total: {totalTask}</span>
      <span>Completadas: {completedTask}</span>
      <span>Pendientes: {pendingTask}</span>
    </div>
  )
}