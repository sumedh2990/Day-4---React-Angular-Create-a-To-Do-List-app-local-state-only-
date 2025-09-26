import React, { useState } from "react"; // Import React and useState hook
import "./App.css"; // Import CSS file for styling

function App() {
  // State to store the list of tasks
  const [tasks, setTasks] = useState([]);
  // State to store the value of the new task input field
  const [newTask, setNewTask] = useState("");

  // Function to add a new task to the list
  const addTask = () => {
    // Prevent adding empty tasks
    if (newTask.trim() === "") return;

    // Create a new task object
    const task = {
      id: Date.now(), // unique ID using timestamp
      text: newTask, // task description
      completed: false, // default status is not completed
    };

    // Update tasks state with the new task
    setTasks([...tasks, task]); // spread operator keeps existing tasks
    setNewTask(""); // clear the input field after adding
  };

  // Function to toggle task completion (done / not done)
  const toggleTask = (id) => {
    // Map over tasks and flip the 'completed' flag for the matching task
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Function to delete a task from the list
  const deleteTask = (id) => {
    // Filter out the task with the matching id
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="App">
      <h1>To-Do App</h1>

      {/* Input section to add a new task */}
      <div className="input-section">
        <input
          type="text"
          value={newTask} // bind input value to newTask state
          onChange={(e) => setNewTask(e.target.value)} // update state on typing
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* List of tasks */}
      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            {/* Clicking on task text toggles completion */}
            <span onClick={() => toggleTask(task.id)}>{task.text}</span>
            {/* Delete button */}
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
