import { useState } from 'react'
import './App.css'

function App() {
  const [inputValue, setInputValue] = useState("")
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (inputValue.trim() !== "") {
      setTasks([...tasks, inputValue])
      setInputValue("")
    }
  }
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index)
    setTasks(newTasks)
  }
  const editTask = (index) => {
    const newTask = prompt("Edit task:", tasks[index])
    if (newTask !== null && newTask.trim() !== "") {
      const newTasks = tasks.map((task, i) => (i === index ? newTask : task))
      setTasks(newTasks)
    }
  }

  return (
    <>
      <h3> Todo App</h3>
      <input
        type="text"
        onChange={(e) => setInputValue(e.target.value)}
        value={inputValue}
        placeholder="Add a new task"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            
            <span>{task}</span>&nbsp;&nbsp;&nbsp;
            <button onClick={() => deleteTask(index)}>Delete</button>
            &nbsp;&nbsp;&nbsp;
            <button onClick={() => editTask(index)}>Edit</button>
          </li>
        
          
        ))}
            
      </ul>
    </>
  )
}

export default App