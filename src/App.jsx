import { Route, Routes } from 'react-router'
import TaskDetail from './components/TaskDetail.jsx'
import TaskList from './components/TaskList.jsx'

function App() {
  return (
    <main>
      <h1>Task Management</h1>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/task" element={<TaskDetail />} />
        <Route path="/task/:taskId" element={<TaskDetail />} />
      </Routes>
    </main>
  )
}

export default App
