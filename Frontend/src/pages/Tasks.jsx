import React, { useEffect, useState } from 'react';
import { fetchTasks, deleteTask } from '../services/task';
import { useNavigate } from 'react-router-dom';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    dueDate: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadTasks = async () => {
    try {
      const response = await fetchTasks(filters);
      setTasks(response.data);
    } catch (err) {
      console.error(err);
      setError('Could not load tasks');
    }
  };

  useEffect(() => {
    loadTasks();
  }, [filters]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;

    try {
      await deleteTask(id);
      loadTasks();
    } catch (err) {
      console.error(err);
      setError('Delete failed');
    }
  };

  return (
    <div>
      <h2>My Tasks</h2>

      <div style={{ marginBottom: '20px' }}>
        <h4>Filters:</h4>
        <label>Status: </label>
        <select
          value={filters.status}
          onChange={e => setFilters(f => ({ ...f, status: e.target.value }))}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In-Progress</option>
          <option value="completed">Completed</option>
        </select>

        <label style={{ marginLeft: '10px' }}>Priority: </label>
        <select
          value={filters.priority}
          onChange={e => setFilters(f => ({ ...f, priority: e.target.value }))}
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <label style={{ marginLeft: '10px' }}>Due before: </label>
        <input
          type="date"
          value={filters.dueDate}
          onChange={e => setFilters(f => ({ ...f, dueDate: e.target.value }))}
        />

        <button style={{ marginLeft: '10px' }} onClick={loadTasks}>Apply</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <button onClick={() => navigate('/tasks/new')}>+ Add Task</button>

      <ul>
        {tasks.map(task => (
          <li key={task._id} style={{ marginBottom: '10px' }}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Due: {new Date(task.dueDate).toLocaleDateString()}</p>
            <p>Status: {task.status}</p>
            <p>Priority: {task.priority}</p>
            <button onClick={() => navigate(`/tasks/${task._id}/edit`)}>Edit</button>
            <button onClick={() => handleDelete(task._id)} style={{ marginLeft: '5px' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tasks;
