import Mascot from './Mascot.jsx';

export default function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state" role="status">
      <Mascot pose="professor" alt="" />
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}
