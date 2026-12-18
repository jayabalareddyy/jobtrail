import { useState } from 'react';

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
const empty = () => ({ company: '', role: '', appliedOn: today(), notes: '', jobUrl: '' });

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(() =>
    initial
      ? { company: initial.company, role: initial.role, appliedOn: initial.appliedOn.slice(0, 10), notes: initial.notes, jobUrl: initial.jobUrl }
      : empty(),
  );
  const [saving, setSaving] = useState(false);

  const bind = (name) => ({
    value: values[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
  });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave(values);
    setSaving(false);
    if (saved && !initial) setValues(empty());
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input required maxLength={100} {...bind('company')} /></label>
      <label>Role<input required maxLength={100} {...bind('role')} /></label>
      <label>Applied on<input type="date" required {...bind('appliedOn')} /></label>
      <label className="wide">Notes<textarea maxLength={500} {...bind('notes')} /></label>
      <label>Job URL<input maxLength={500} {...bind('jobUrl')} /></label>
      <div className="wide">
        <button className="primary" disabled={saving}>{initial ? 'Save changes' : 'Add application'}</button>
        {initial && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
