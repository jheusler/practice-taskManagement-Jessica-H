import { Link } from 'react-router'
import tasks from '../tasks.js'

function TaskList() {
  return (
    <section>
      <h2>Tasks</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <Link to={`/task/${task.id}`}>{task.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TaskList
