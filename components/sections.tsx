'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, FileText, Flag, Leaf, ListTodo, Plus, Search, Target } from 'lucide-react';
import { offsetDate, prettyDate, routineDue, type Workspace } from '../lib/workspace';
import { TaskRow } from './dashboard';
import { SectionArt } from './section-art';
import type { EditorState } from './editor';

type Props = {
  workspace: Workspace; today: string; selected: string; setSelected: (s:string)=>void;
  open: (s:EditorState)=>void; toggleTask: (id:string)=>void; toggleRoutine: (id:string,date:string)=>void;
  toggleMilestone: (goalId:string, id:string)=>void; addMilestone: (goalId:string, title:string)=>void;
};
export function Planner({ workspace, today, selected, setSelected, open, toggleTask }: Props) {
  const weekday = new Date(`${selected}T12:00:00`).getDay();
  const start = offsetDate(-weekday, selected);
  const days = Array.from({length:7},(_,i)=>offsetDate(i,start));
  const tasks = workspace.tasks.filter(t=>t.date===selected).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
  const groups = [
    { label:'Morning', tasks:tasks.filter(t=>t.time && Number(t.time.slice(0,2))<12) },
    { label:'Afternoon', tasks:tasks.filter(t=>t.time && Number(t.time.slice(0,2))>=12 && Number(t.time.slice(0,2))<18) },
    { label:'Evening', tasks:tasks.filter(t=>t.time && Number(t.time.slice(0,2))>=18) },
    { label:'Any time', tasks:tasks.filter(t=>!t.time) }
  ];
  const unscheduled = workspace.tasks.filter(t=>!t.date);
  return <>
    <div className="page-heading section-heading-planner"><div><div className="eyebrow">DAY BY DAY</div><h1>Daily planner</h1><p>A flexible plan for the days ahead.</p></div><SectionArt kind="planner"/><button className="primary-button" onClick={()=>open({kind:'task'})}><Plus size={17}/> Add task</button></div>
    <section className="panel calendar-panel"><div className="calendar-heading"><h2>{prettyDate(selected,{month:'long',year:'numeric'})}</h2><div className="calendar-controls"><button className="small-icon" aria-label="Previous week" onClick={()=>setSelected(offsetDate(-7,selected))}><ChevronLeft size={18}/></button><button className="secondary-button" onClick={()=>setSelected(today)}>Today</button><button className="small-icon" aria-label="Next week" onClick={()=>setSelected(offsetDate(7,selected))}><ChevronRight size={18}/></button></div></div>
      <div className="week-strip">{days.map(d=><button key={d} className={`day-tile ${d===selected?'selected':''}`} onClick={()=>setSelected(d)}><span>{prettyDate(d,{weekday:'short'})}</span><strong>{prettyDate(d,{day:'numeric'})}</strong><i className={workspace.tasks.some(t=>t.date===d)?'has-tasks':''}/></button>)}</div>
    </section>
    <section className="panel full-panel"><div className="panel-heading"><div className="panel-label"><span className="panel-icon peach"><ListTodo size={19}/></span><div><h3>{selected===today?'Today’s plan':prettyDate(selected)}</h3><p>{tasks.filter(t=>t.done).length} of {tasks.length} complete</p></div></div></div>
      {groups.filter(g=>g.tasks.length).map(g=><div className="time-group" key={g.label}><h4>{g.label}</h4>{g.tasks.map(t=><TaskRow key={t.id} task={t} workspace={workspace} toggle={toggleTask} open={open}/>)}</div>)}
      {!tasks.length && <div className="empty-state">Nothing planned for this day yet. <button onClick={()=>open({kind:'task'})}>Add a task <Plus size={14}/></button></div>}
    </section>
    {!!unscheduled.length && <section className="panel full-panel"><h3>Unscheduled</h3>{unscheduled.map(t=><TaskRow key={t.id} task={t} workspace={workspace} toggle={toggleTask} open={open}/>)}</section>}
  </>;
}
export function Notes({ workspace, open }: Props) {
  const [query,setQuery] = useState('');
  const notes = [...workspace.notes].filter(n=>`${n.title} ${n.body}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>Number(b.pinned)-Number(a.pinned)||b.updated.localeCompare(a.updated));
  return <><div className="page-heading section-heading-notes"><div><div className="eyebrow">YOUR KNOWLEDGE</div><h1>Notes</h1><p>A place to keep ideas and useful details.</p></div><SectionArt kind="notes"/><button className="primary-button" onClick={()=>open({kind:'note'})}><Plus size={17}/> Add note</button></div>
    <label className="search-field"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search notes"/></label>
    <div className="collection-grid">{notes.map(n=><button className="panel collection-card" key={n.id} onClick={()=>open({kind:'note',id:n.id})}><span className="panel-icon blue"><FileText size={19}/></span><h3>{n.title}</h3><p className="note-excerpt">{n.body || 'Empty note'}</p><small>{n.pinned?'Pinned · ':''}{workspace.goals.find(g=>g.id===n.goalId)?.title || 'Personal note'}</small></button>)}</div>
    {!notes.length && <div className="panel empty-state">{query?'No notes match your search.':'Your notes will appear here.'}</div>}
  </>;
}
export function Goals({ workspace, open, toggleMilestone, addMilestone }: Props) {
  return <><div className="page-heading section-heading-goals"><div><div className="eyebrow">LONGER TERM</div><h1>Goals</h1><p>Break a big idea into manageable steps.</p></div><SectionArt kind="goals"/><button className="primary-button" onClick={()=>open({kind:'goal'})}><Plus size={17}/> Add goal</button></div>
    <div className="collection-grid">{workspace.goals.map(g=>{
      const count = g.milestones.filter(m=>m.done).length;
      const tasks = workspace.tasks.filter(t=>t.goalId===g.id);
      const notes = workspace.notes.filter(n=>n.goalId===g.id);
      return <section className="panel full-panel" key={g.id}><div className="panel-heading"><span className="panel-icon lilac"><Target size={19}/></span><button className="secondary-button" onClick={()=>open({kind:'goal',id:g.id})}>Edit</button></div>
        <h3>{g.title}</h3><p className="muted">{g.description}</p><div className="progress-track"><span style={{width:`${g.milestones.length?count/g.milestones.length*100:0}%`}}/></div><small>{count} of {g.milestones.length} milestones</small>
        <div className="milestone-list">{g.milestones.map(m=><button key={m.id} onClick={()=>toggleMilestone(g.id,m.id)}><span className={`routine-toggle ${m.done?'checked':''}`}>{m.done&&<Check size={14}/>}</span>{m.title}</button>)}</div>
        <form className="inline-form" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const title=String(new FormData(form).get('milestone')||'').trim();if(title){addMilestone(g.id,title);form.reset();}}}><input name="milestone" required maxLength={120} placeholder="New milestone"/><button className="small-icon" aria-label="Add milestone"><Plus size={17}/></button></form>
        <div className="linked-items"><small>{tasks.length} linked tasks · {notes.length} linked notes</small>{tasks.map(t=><button key={t.id} onClick={()=>open({kind:'task',id:t.id})}><ListTodo size={14}/>{t.title}</button>)}{notes.map(n=><button key={n.id} onClick={()=>open({kind:'note',id:n.id})}><BookOpen size={14}/>{n.title}</button>)}</div>
      </section>;
    })}</div>{!workspace.goals.length&&<div className="panel empty-state">Add your first goal to start a path.</div>}
  </>;
}
export function Routines({ workspace, today, open, toggleRoutine }: Props) {
  const dates=Array.from({length:7},(_,i)=>offsetDate(i-6,today));
  return <><div className="page-heading section-heading-routines"><div><div className="eyebrow">YOUR RHYTHM</div><h1>Routines</h1><p>Build a flexible record of recurring activities.</p></div><SectionArt kind="routines"/><button className="primary-button" onClick={()=>open({kind:'routine'})}><Plus size={17}/> Add routine</button></div>
    <div className="collection-grid">{workspace.routines.map(r=><section className="panel full-panel" key={r.id}><div className="panel-heading"><span className="panel-icon sage"><Leaf size={19}/></span><button className="secondary-button" onClick={()=>open({kind:'routine',id:r.id})}>Edit</button></div><h3>{r.title}</h3><p className="muted">Last seven days</p>
      <div className="routine-history">{dates.map(d=><button key={d} disabled={!routineDue(r,d)} className={r.completed.includes(d)?'completed':''} onClick={()=>toggleRoutine(r.id,d)} aria-label={`${prettyDate(d)} ${r.completed.includes(d)?'undo completion':'mark complete'}`}><span>{prettyDate(d,{weekday:'short'})}</span><i>{r.completed.includes(d)?<Check size={16}/>:<Flag size={12}/>}</i></button>)}</div>
    </section>)}</div>{!workspace.routines.length&&<div className="panel empty-state">Add a routine whenever you’re ready.</div>}
  </>;
}
