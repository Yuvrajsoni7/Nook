'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { X, Trash2 } from 'lucide-react';
import { localDate, type Workspace } from '../lib/workspace';

export type EditorKind = 'task' | 'note' | 'goal' | 'routine' | 'settings';
export type EditorState = { kind: EditorKind; id?: string };

export function Dialog({ title, subtitle, onClose, children }: { title: string; subtitle?: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => { dialog?.close(); };
  }, []);
  return <dialog ref={ref} className="dialog" aria-labelledby={headingId} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-inner">
      <div className="dialog-heading"><div><h2 id={headingId}>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button className="icon-button" type="button" onClick={onClose} aria-label="Close dialog"><X size={19}/></button></div>
      {children}
    </div>
  </dialog>;
}

export function Editor({ state, workspace, date, onClose, onSave, onDelete, onClear }: {
  state: EditorState; workspace: Workspace; date: string; onClose: () => void;
  onSave: (data: FormData) => void; onDelete: () => void; onClear: () => void;
}) {
  const [error,setError] = useState('');
  const task = state.kind === 'task' ? workspace.tasks.find(t => t.id === state.id) : undefined;
  const note = state.kind === 'note' ? workspace.notes.find(n => n.id === state.id) : undefined;
  const goal = state.kind === 'goal' ? workspace.goals.find(g => g.id === state.id) : undefined;
  const routine = state.kind === 'routine' ? workspace.routines.find(r => r.id === state.id) : undefined;
  const titles = { task: 'task', note: 'note', goal: 'goal', routine: 'routine', settings: 'settings' };
  const title = state.kind === 'settings' ? 'Your space' : `${state.id ? 'Edit' : 'Add'} ${titles[state.kind]}`;
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (state.kind !== 'settings' && !String(data.get('title') || '').trim()) { setError('Enter a title to continue.'); return; }
    if (state.kind === 'routine' && !data.getAll('days').length) { setError('Choose at least one repeat day.'); return; }
    setError(''); onSave(data);
  };
  const goalSelect = (value?: string) => <label>Linked goal <select name="goalId" defaultValue={value || ''}><option value="">No linked goal</option>{workspace.goals.map(g=><option key={g.id} value={g.id}>{g.title}</option>)}</select></label>;
  return <Dialog title={title} onClose={onClose} subtitle={state.kind === 'settings' ? 'Make NOOK feel like yours.' : 'Keep it simple. You can always edit it later.'}>
    <form className="editor-form" onSubmit={submit}>
      {state.kind !== 'settings' && <label>Title <input name="title" required maxLength={120} autoFocus defaultValue={task?.title || note?.title || goal?.title || routine?.title || ''} placeholder={`Name your ${state.kind}`}/></label>}
      {state.kind === 'task' && <>
        <div className="form-row"><label>Date <input type="date" name="date" defaultValue={task?.date ?? date}/></label><label>Time <input type="time" name="time" defaultValue={task?.time || ''}/></label></div>
        {goalSelect(task?.goalId)}
        <label>Priority <select name="priority" defaultValue={task?.priority || 'Normal'}><option>Normal</option><option>Important</option></select></label>
      </>}
      {state.kind === 'note' && <><label>Note <textarea name="body" rows={6} defaultValue={note?.body || ''} placeholder="Write anything you want to remember…"/></label>{goalSelect(note?.goalId)}<label className="check-label"><input type="checkbox" name="pinned" defaultChecked={note?.pinned}/> Pin this note</label></>}
      {state.kind === 'goal' && <label>About this goal <textarea name="description" rows={4} defaultValue={goal?.description || ''} placeholder="What are you working toward?"/></label>}
      {state.kind === 'routine' && <fieldset><legend>Repeat on</legend><div className="day-options">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=><label key={d}><input type="checkbox" name="days" value={i} defaultChecked={routine ? routine.days.includes(i) : false}/>{d}</label>)}</div><small>Choose at least one day.</small></fieldset>}
      {state.kind === 'settings' && <>
        <label>Display name <input name="name" maxLength={40} defaultValue={workspace.name} placeholder="Your name"/></label>
        <label>Appearance <select name="theme" defaultValue={workspace.theme}><option value="dusk">Dusk · vivid midnight</option><option value="rose">Rose · soft blush</option></select></label>
        <p className="form-help">Your workspace is saved in this browser. Export it from the profile menu to keep a copy.</p>
        <button className="secondary-button" type="button" onClick={onClear}>Start with an empty workspace</button>
      </>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="dialog-actions">{state.id && <button type="button" className="delete-button" onClick={onDelete}><Trash2 size={16}/> Delete</button>}<span className="spacer"/><button type="button" className="secondary-button" onClick={onClose}>Cancel</button><button className="primary-button" type="submit">Save {state.kind === 'settings' ? 'settings' : state.kind}</button></div>
    </form>
  </Dialog>;
}
