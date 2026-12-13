import { useState } from 'react';

const EMPTY = { company: '', role: '', status: 'Applied', deadline: '', link: '', notes: '' };

export default function ApplicationForm({ statuses, editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing ? { ...editing, deadline: editing.deadline?.slice(0, 10) || '' } : EMPTY
  );
  const [saving, setSaving] = useState(false);

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave({ ...form, deadline: form.deadline || null });
    setSaving(false);
    if (saved && !editing) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      <h2>{editing ? 'Edit application' : 'Add application'}</h2>
      <label>Company<input required maxLength={80} {...field('company')} /></label>
      <label>Role<input required maxLength={80} {...field('role')} /></label>
      <label>Status
        <select {...field('status')}>
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Deadline<input type="date" {...field('deadline')} /></label>
      <label>Job link<input type="url" placeholder="https://" {...field('link')} /></label>
      <label>Notes<textarea maxLength={500} rows={3} {...field('notes')} /></label>
      <button disabled={saving}>{saving ? 'Saving…' : 'Save application'}</button>
      {editing && <button type="button" className="plain" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
