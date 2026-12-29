'use client';

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowRight, BarChart3, BookOpen, Check, ChevronRight, Circle, FileText, Flag, Leaf, ListTodo, MoreHorizontal, Plus, Sparkles, Target, Sun } from 'lucide-react';
import { offsetDate, prettyDate, prettyTime, routineDue, type Task, type Workspace } from '../lib/workspace';
import { LandscapeScene } from './landscape';
import { RoutineGarden } from './routine-garden';
import { SectionArt } from './section-art';
import type { EditorState } from './editor';

export type Section = 'Overview' | 'Planner' | 'Notes' | 'Goals' | 'Routines';
type Actions = { open: (s: EditorState) => void; navigate: (s: Section) => void };

export function TaskRow({ task, workspace, toggle, open }: { task: Task; workspace: Workspace; toggle: (id: string) => void; open: Actions['open'] }) {
  const goal = workspace.goals.find(g=>g.id === task.goalId);
  return <div className={`task-row ${task.done ? 'is-done' : ''}`}>
    <button className="task-check" aria-pressed={task.done} aria-label={`${task.done ? 'Reopen' : 'Complete'} ${task.title}`} onClick={()=>toggle(task.id)}>{task.done && <Check size={15} strokeWidth={3}/>}</button>
    <button className="task-content" onClick={()=>open({kind:'task', id:task.id})}><span className="task-title">{task.title}</span><span className="task-meta">{prettyTime(task.time)}{goal && <><span className="meta-dot"/> {goal.title}</>}</span></button>
    {task.priority === 'Important' && !task.done && <span className="priority-tag"><Flag size={11}/> Important</span>}
    <button className="row-more" onClick={()=>open({kind:'task', id:task.id})} aria-label={`Edit ${task.title}`}><MoreHorizontal size={17}/></button>
  </div>;
}

export function Dashboard({ workspace, today, open, navigate, toggleTask, toggleRoutine, selectDay }: {
  workspace: Workspace; today: string; toggleTask: (id:string)=>void; toggleRoutine: (id:string,date:string)=>void; selectDay: (date:string)=>void;
} & Actions) {
  const tasks = workspace.tasks.filter(t=>t.date===today).sort((a,b)=> (a.time || '99').localeCompare(b.time || '99'));
  const done = tasks.filter(t=>t.done).length;
  const goal = workspace.goals[0];
  const milestones = goal?.milestones || [];
  const completed = milestones.filter(m=>m.done).length;
  const percent = milestones.length ? Math.round(completed/milestones.length*100) : 0;
  const routines = workspace.routines.filter(r=>routineDue(r,today));
  const notes = [...workspace.notes].sort((a,b)=>Number(b.pinned)-Number(a.pinned) || b.updated.localeCompare(a.updated)).slice(0,2);
  const hour = new Date().getHours();
  const [sceneHour,setSceneHour]=useState<number|null>(null);
  const [sparks,setSparks]=useState<{id:number;x:number;y:number}[]>([]);
  const sparkId=useRef(0);
  const sparkScene=(e:PointerEvent<HTMLElement>)=>{
    if((e.target as Element).closest('button') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect=e.currentTarget.getBoundingClientRect();
    if(e.clientX-rect.left<rect.width*.5) return;
    const spark={id:++sparkId.current,x:e.clientX-rect.left,y:e.clientY-rect.top};
    setSparks(previous=>[...previous.slice(-3),spark]);
  };
  const scene=sceneHour ?? hour;
  const sceneName=scene<6 || scene>=20?'Night':scene>=17?'Sunset':'Day';
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const week = Array.from({length:7},(_,i)=>offsetDate(i-6,today)).map(date=>({date,tasks:workspace.tasks.filter(t=>t.date===date)}));
  const max = Math.max(1,...week.map(d=>d.tasks.length));
  return <>
    <section className="welcome-hero" onPointerDown={sparkScene} onPointerLeave={e=>{
      for(const key of ['--scene-x','--parallax-x','--parallax-y','--hero-pointer-x','--hero-pointer-y']) e.currentTarget.style.removeProperty(key);
    }}>
      <LandscapeScene hour={scene}/><div className="hero-shade"/>
      {sparks.map(s=><span key={s.id} className="scene-spark-burst" aria-hidden="true" style={{left:s.x,top:s.y}}
        onAnimationEnd={e=>{if(e.target===e.currentTarget)setSparks(previous=>previous.filter(p=>p.id!==s.id));}}>
        {Array.from({length:10},(_,i)=><i key={i} style={{'--spark-angle':`${i*36}deg`,'--spark-distance':`${25+i%3*12}px`} as CSSProperties}/>)}
      </span>)}
      <button className="scene-switch" onClick={()=>setSceneHour(sceneName==='Day'?18:sceneName==='Sunset'?22:12)} title="Change landscape colors" aria-label={`Landscape: ${sceneName}. Change scene`}><Sun size={15}/><span>{sceneName}</span></button>
      <div className="hero-copy"><div className="hero-eyebrow"><Sparkles size={14}/> YOUR PERSONAL SPACE</div>
        <h1>{workspace.name ? `${greeting}, ${workspace.name}.` : 'Welcome home.'}</h1>
        <p>A little clarity for your day, all in one cozy place.</p>
        <button className="hero-button" onClick={()=>navigate('Planner')}>Open daily planner <ArrowRight size={16}/></button>
      </div>
    </section>
    <div className="section-heading"><div><div className="eyebrow">YOUR SPACE</div><h2>Dashboard</h2></div><span className="date-pill"><span className="live-dot"/>{prettyDate(today,{weekday:'long',month:'short',day:'numeric'})}</span></div>
    <div className="dashboard-grid">
      <section className="panel today-panel">
        <div className="panel-heading"><div className="panel-label"><span className="panel-icon peach"><ListTodo size={19}/></span><div><h3>Today’s plan</h3><p>{done} of {tasks.length} tasks complete</p></div></div><button className="small-icon" aria-label="Add task" onClick={()=>open({kind:'task'})}><Plus size={18}/></button></div>
        <div className="progress-track"><span style={{width:`${tasks.length ? done/tasks.length*100 : 0}%`}}/></div>
        <div className="task-list">{tasks.length ? tasks.slice(0,5).map(t=><TaskRow key={t.id} task={t} workspace={workspace} toggle={toggleTask} open={open}/>) : <div className="empty-state illustrated-empty"><div>A clear day. Add your first task.<button onClick={()=>open({kind:'task'})}>Add a task <ArrowRight size={14}/></button></div><SectionArt kind="planner"/></div>}</div>
        <button className="panel-link" onClick={()=>navigate('Planner')}>View planner <ArrowRight size={15}/></button>
      </section>
      <section className="panel goal-panel">
        <div className="panel-heading"><div className="panel-label"><span className="panel-icon lilac"><Target size={19}/></span><div><h3>Goal in focus</h3><p>Your longer-term direction</p></div></div><button className="small-icon" aria-label="View goals" onClick={()=>navigate('Goals')}><ChevronRight size={18}/></button></div>
        {goal ? <><div className="goal-feature"><div className="goal-copy"><span className="mini-label">ACTIVE GOAL</span><h4>{goal.title}</h4><span>{completed} / {milestones.length} milestones</span></div>
          <div className="ring" aria-label={`${percent}% of milestones complete`}><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="33" className="ring-track"/><circle cx="40" cy="40" r="33" className="ring-fill" strokeDasharray={`${percent*2.07345} 207.345`}/></svg><strong>{percent}%</strong></div></div>
          <div className="milestone-preview">{milestones.slice(0,3).map(m=><div key={m.id}><span className={m.done?'milestone-done':'milestone-open'}>{m.done?<Check size={12}/>:<Circle size={11}/>}</span>{m.title}</div>)}</div>
          <button className="panel-link" onClick={()=>navigate('Goals')}>Explore goals <ArrowRight size={15}/></button></> : <div className="empty-state illustrated-empty"><div>Set your first goal.<button onClick={()=>open({kind:'goal'})}>Add a goal <ArrowRight size={14}/></button></div><SectionArt kind="goals"/></div>}
      </section>
      <section className="panel routine-panel">
        <div className="panel-heading"><div className="panel-label"><span className="panel-icon sage"><Leaf size={19}/></span><div><h3>Routines</h3><p>Small things, at your pace</p></div></div><button className="small-icon" aria-label="Add routine" onClick={()=>open({kind:'routine'})}><Plus size={18}/></button></div>
        <RoutineGarden routines={workspace.routines} today={today}/>
        <div className="routine-list">{routines.length ? routines.slice(0,4).map(r=><div className="routine-row" key={r.id}><span>{r.title}</span><button className={`routine-toggle ${r.completed.includes(today)?'checked':''}`} onClick={()=>toggleRoutine(r.id,today)} aria-label={`${r.completed.includes(today)?'Undo':'Complete'} ${r.title} today`}>{r.completed.includes(today)?<Check size={15}/>:<Plus size={15}/>}</button></div>) : <div className="empty-state">No routines scheduled today. <button onClick={()=>open({kind:'routine'})}>Add a routine <ArrowRight size={14}/></button></div>}</div>
        <button className="panel-link" onClick={()=>navigate('Routines')}>View routines <ArrowRight size={15}/></button>
      </section>
      <section className="panel notes-panel">
        <div className="panel-heading"><div className="panel-label"><span className="panel-icon blue"><BookOpen size={19}/></span><div><h3>Recent notes</h3><p>Ideas close at hand</p></div></div><button className="small-icon" aria-label="Add note" onClick={()=>open({kind:'note'})}><Plus size={18}/></button></div>
        <div className="note-previews">{notes.length ? notes.map(n=><button className="note-preview" key={n.id} onClick={()=>open({kind:'note',id:n.id})}><FileText size={17}/><span><strong>{n.title}</strong><small>{n.body || 'Empty note'}</small></span><ChevronRight size={15}/></button>) : <div className="empty-state illustrated-empty"><div>Capture your first thought.<button onClick={()=>open({kind:'note'})}>Add a note <ArrowRight size={14}/></button></div><SectionArt kind="notes"/></div>}</div>
        <button className="panel-link" onClick={()=>navigate('Notes')}>View notes <ArrowRight size={15}/></button>
      </section>
    </div>
    <section className="panel week-panel">
      <div className="panel-heading"><div className="panel-label"><span className="panel-icon lilac"><BarChart3 size={19}/></span><div><h3>Week in view</h3><p>Completed and planned tasks over the last seven days</p></div></div><span className="chart-legend"><i/> Complete</span></div>
      {week.every(day=>day.tasks.length===0) ? <div className="empty-state">Your activity will appear here as you add and complete tasks. <button onClick={()=>navigate('Planner')}>Open planner <ArrowRight size={14}/></button></div> : <div className="week-chart">{week.map(({date,tasks})=>{
        const complete=tasks.filter(t=>t.done).length;
        return <button key={date} onClick={()=>selectDay(date)} aria-label={`${prettyDate(date)}: ${complete} of ${tasks.length} tasks complete. Open planner.`}>
          <span className="chart-count">{complete}/{tasks.length}</span><span className="chart-column"><i style={{height:`${tasks.length/max*100}%`}}><b style={{height:`${tasks.length?complete/tasks.length*100:0}%`}}/></i></span>
          <span className={date===today?'chart-today':''}>{date===today?'Today':prettyDate(date,{weekday:'short'})}</span>
        </button>;
      })}</div>}
    </section>
  </>;
}
