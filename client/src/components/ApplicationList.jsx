export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function ApplicationList({ items, onEdit, onDelete, onStatusChange }) {
  if (items.length === 0) return <p>No applications to show. Add one above or change the filter.</p>;

  return (
    <ul>
      {items.map((item) => (
        <li key={item._id} className={item.status}>
          <div>
            <h2>{item.role}</h2>
            <p>{item.company}, applied {new Date(item.appliedOn).toLocaleDateString(undefined, { timeZone: 'UTC' })}</p>
            {item.notes && <p>{item.notes}</p>}
            {item.jobUrl && (
              <p><a href={item.jobUrl} target="_blank" rel="noopener noreferrer">{item.jobUrl}</a></p>
            )}
          </div>
          <div>
            <select aria-label={`Status for ${item.company}`} value={item.status} onChange={(e) => onStatusChange(item._id, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => onEdit(item)}>Edit</button>
            <button onClick={() => onDelete(item)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
