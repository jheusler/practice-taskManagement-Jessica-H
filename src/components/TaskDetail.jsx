import { Link, useParams } from 'react-router'
import tasks from '../tasks.js'

function TaskDetail() {
  const { taskId } = useParams()
  const task = tasks.find((task) => task.id === Number(taskId))

  if (!task) {
    return (
      <section>
        <p>Task not found.</p>
        <Link to="/">Back to tasks</Link>
      </section>
    )
  }

  return (
    <section>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <Link to="/">Back to tasks</Link>
    </section>
  )
}

export default TaskDetail
