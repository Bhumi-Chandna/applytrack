import { useEffect, useState } from 'react';
import { request } from './api.js';
import ApplicationForm from './ApplicationForm.jsx';

const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = () =>
    request()
      .then((data) => { setItems(data); setError(''); })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  async function save(data) {
    try {
      await request(editing ? `/${editing._id}` : '', editing ? 'PUT' : 'POST', data);
      setEditing(null);
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function remove(item) {
    if (!window.confirm(`Delete the ${item.company} application?`)) return;
    try {
      await request(`/${item._id}`, 'DELETE');
      if (editing?._id === item._id) setEditing(null);
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  const visible = items
    .filter(
      (i) =>
        (filter === 'All' || i.status === filter) &&
        `${i.company} ${i.role}`.toLowerCase().includes(search.trim().toLowerCase())
    )
    .sort((a, b) => {
      if (!a.deadline) return b.deadline ? 1 : 0;
      if (!b.deadline) return -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  const count = (s) => (s === 'All' ? items.length : items.filter((i) => i.status === s).length);

  return (
    <main>
      <header>
        <h1>ApplyTrack</h1>
        <p>Every job application and its next deadline in one place.</p>
      </header>
      {error && <p className="error" role="alert">{error}</p>}
      <nav>
        {['All', ...STATUSES].map((s) => (
          <button key={s} aria-pressed={filter === s} onClick={() => setFilter(s)}>
            {s} <b>{count(s)}</b>
          </button>
        ))}
      </nav>
      <div className="columns">
        <ApplicationForm key={editing?._id || 'new'} statuses={STATUSES}
          editing={editing} onSave={save} onCancel={() => setEditing(null)} />
        <section>
          <input aria-label="Search" placeholder="Search company or role"
            value={search} onChange={(e) => setSearch(e.target.value)} />
          {loading && <p>Loading…</p>}
          {!loading && !visible.length && <p>No applications here. Add one or change the filter.</p>}
          <ul>
            {visible.map((i) => (
              <li key={i._id} className={i.status}>
                <h3>{i.role} at {i.company}</h3>
                <p>
                  {i.status}
                  {i.deadline && `, due ${new Date(i.deadline).toLocaleDateString('en-IN', { timeZone: 'UTC' })}`}
                </p>
                {i.notes && <p>{i.notes}</p>}
                {i.link && <a href={i.link} target="_blank" rel="noreferrer">Open job post</a>}
                <div>
                  <button className="plain" onClick={() => setEditing(i)}>Edit</button>
                  <button className="plain" onClick={() => remove(i)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
