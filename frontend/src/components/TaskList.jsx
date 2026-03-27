export default function TaskList({ tasks, onDelete, onToggle }) {
  return (
    <div>
      <h3>Tasks</h3>
      {tasks.map((task) => (
        <div
          key={task.id}
          style={{ border: '1px solid #ddd', margin: '8px 0', padding: '8px' }}
        >
          <strong>{task.title}</strong>
          <p>{task.description}</p>
          <p>Status: {task.completed ? 'Completed' : 'Pending'}</p>
          <button onClick={() => onToggle(task)}>
            Mark as {task.completed ? 'Pending' : 'Completed'}
          </button>
          <button onClick={() => onDelete(task.id)} style={{ marginLeft: '8px' }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
