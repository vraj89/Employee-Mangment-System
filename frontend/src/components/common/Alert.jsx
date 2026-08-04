export function Alert({ message, type = 'info' }) {
  if (!message) return null;
  return <div className={`alert alert--${type}`} role="status">{message}</div>;
}
