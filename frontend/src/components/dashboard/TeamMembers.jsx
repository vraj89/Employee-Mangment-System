export function TeamMembers({ employees }) {
  return <div className="card"><h3>Team members</h3>{employees.length ? <ul className="list">{employees.map((employee) => <li key={employee._id}><strong>{employee.name}</strong><span>{employee.email}</span></li>)}</ul> : <p>No employee accounts yet. Register an employee to assign their first task.</p>}</div>;
}
