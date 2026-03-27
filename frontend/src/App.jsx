import { useEffect, useState } from 'react';
import { api } from './api';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await api.get('/api/tasks');
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const createTask = async (payload) => {
    await api.post('/api/tasks', payload);
    await loadTasks();
  };

  const deleteTask = async (id) => {
    await api.delete(`/api/tasks/${id}`);
    await loadTasks();
  };

  const toggleTask = async (task) => {
    await api.put(`/api/tasks/${task.id}`, {
      ...task,
      completed: !task.completed,
    });
    await loadTasks();
  };

  return (
    <div style={{ maxWidth: '700px', margin: '20px auto', fontFamily: 'Arial' }}>
      <h2>Task Manager</h2>
      <TaskForm onCreate={createTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleTask} />
    </div>
  );
}

export default App;
