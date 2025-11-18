import React, { useState, useEffect } from 'react';
import { createTask, getTask, updateTask } from '../services/task';
import { useNavigate, useParams } from 'react-router-dom';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('pending');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();  // if id exists, it's edit mode

  useEffect(() => {
    if (id) {
      // fetch existing task
      getTask(id)
        .then(res => {
          const t = res.data;
          setTitle(t.title);
          setDescription(t.description || '');
          setDueDate(t.dueDate ? new Date(t.dueDate).toISOString().slice(0, 10) : '');
          setStatus(t.status);
          setPriority(t.priority);
        })
        .catch(err => {
          console.error(err);
          setError('Could not load task');
        });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const taskData = { title, description, dueDate, status, priority };
      if (id) {
        await updateTask(id, taskData);
      } else {
        await createTask(taskData);
      }
      navigate('/tasks');
    } catch (err) {
      console.error(err);
      setError('Save failed');
    }
  };

  return (
    <div>
      <h2>{id ? 'Edit Task' : 'New Task'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label><br />
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description:</label><br />
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        <div>
          <label>Due Date:</label><br />
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>

        <div>
          <label>Status:</label><br />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="in-progress">In-Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <label>Priority:</label><br />
          <select value={priority} onChange={e => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <button type="submit">{id ? 'Update' : 'Create'}</button>
        <button type="button" onClick={() => navigate('/tasks')} style={{ marginLeft: '10px' }}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
