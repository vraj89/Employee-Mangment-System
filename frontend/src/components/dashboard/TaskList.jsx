const statuses = ['pending', 'in progress', 'completed'];

export function TaskList({ tasks, isAdmin, onStatusChange, onDelete, loading }) {
  if (!tasks.length) return <p>{isAdmin ? 'No tasks have been assigned yet.' : 'You currently have no tasks assigned.'}</p>;
  return <div className="task-list">{tasks.map((task) => <article key={task._id} className="task-item">
    <div><h4>{task.title}</h4>{task.description && <p>{task.description}</p>}<small>{isAdmin ? `Assigned to ${task.assignedTo?.name || 'Unknown'} • ` : ''}Status: {task.status}</small></div>
    <div className="task-actions"><select aria-label={`Status for ${task.title}`} value={task.status} disabled={loading} onChange={(event) => onStatusChange(task._id, event.target.value)}>{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select>{isAdmin && <button className="danger-btn" disabled={loading} onClick={() => onDelete(task._id)}>Delete</button>}</div>
  </article>)}</div>;
}
