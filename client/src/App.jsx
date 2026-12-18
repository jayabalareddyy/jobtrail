import { useEffect, useState } from 'react';
import * as api from './api.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList, { STATUSES } from './components/ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('All');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setItems(await api.listApplications());
  }

  // Runs an API action and shows any failure. Returns true on success.
  async function run(action) {
    setError('');
    try {
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  useEffect(() => {
    run(load).finally(() => setLoading(false));
  }, []);

  const save = (values) =>
    run(async () => {
      if (editing) await api.updateApplication(editing._id, values);
      else await api.createApplication(values);
      setEditing(null);
      await load();
    });

  const changeStatus = (id, next) =>
    run(async () => {
      await api.updateApplication(id, { status: next });
      await load();
    });

  const remove = (item) => {
    if (!window.confirm(`Delete your application to ${item.company}?`)) return;
    run(async () => {
      await api.deleteApplication(item._id);
      if (editing?._id === item._id) setEditing(null);
      await load();
    });
  };

  const term = search.trim().toLowerCase();
  const visible = items.filter(
    (i) => (status === 'All' || i.status === status) && `${i.company} ${i.role}`.toLowerCase().includes(term),
  );

  return (
    <main>
      <h1>JobTrail</h1>
      <p>Keep track of every job you have applied for.</p>
      {error && <p className="error" role="alert">{error}</p>}
      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
      <nav aria-label="Filter by status">
        {['All', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={status === s} onClick={() => setStatus(s)}>
            {s} {s === 'All' ? items.length : items.filter((i) => i.status === s).length}
          </button>
        ))}
      </nav>
      <input type="search" aria-label="Search company or role" placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />
      {loading ? <p>Loading…</p> : (
        <ApplicationList items={visible} onEdit={setEditing} onDelete={remove} onStatusChange={changeStatus} />
      )}
    </main>
  );
}
