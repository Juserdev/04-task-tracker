export const TaskForm = ({ handleOnSubmit, handleOnChange, newTask }) => {
  return (
    <form
      className="form"
      onSubmit={handleOnSubmit}
    >
      <input
        type="text"
        className="input-task"
        value={newTask.title}
        onChange={handleOnChange}
      />

      <button className="btn-task">
        Agregar tarea
      </button>
    </form>
  )
}