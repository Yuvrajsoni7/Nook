'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { Check } from 'lucide-react';
import { Dashboard, type Section } from '../components/dashboard';
import { Goals, Notes, Planner, Routines } from '../components/sections';
import { Editor, type EditorState } from '../components/editor';
import { WelcomeExperience } from '../components/welcome-experience';
import { AmbientScene } from '../components/ambient-scene';
import { WorkspaceNav } from '../components/workspace-nav';
import { emptyWorkspace, isWorkspace, localDate, removeLegacyExamples, STORAGE_KEY, uid, type Workspace } from '../lib/workspace';

export default function Home() {
  const [workspace,setWorkspace] = useState<Workspace|null>(null);
  const [entered,setEntered] = useState(false);
  const [section,setSection] = useState<Section>('Overview');
  const [today,setToday] = useState('');
  const [selected,setSelected] = useState('');
  const [editor,setEditor] = useState<EditorState|null>(null);
  const [storageError,setStorageError] = useState('');
  const [canSave,setCanSave] = useState(false);
  const [toast,setToast] = useState('');
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(()=>{
    const now=localDate(); setToday(now); setSelected(now);
    try {
      const raw=localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed:unknown=JSON.parse(raw);
        if (!isWorkspace(parsed)) throw new Error('Invalid workspace');
        if(parsed.sample) {
          // Keep the original until the user chooses to remove the backup.
          localStorage.setItem(`${STORAGE_KEY}.before-cleanup`,raw);
          setWorkspace(removeLegacyExamples(parsed));
        } else setWorkspace(parsed);
      } else setWorkspace(emptyWorkspace());
      setCanSave(true);
    } catch {
      setWorkspace(emptyWorkspace());
      setStorageError('Saved data could not be read. It has been left untouched. Restore an export or start a new workspace in settings.');
    }
    const timer=window.setInterval(()=>setToday(localDate()),60000);
    return ()=>window.clearInterval(timer);
  },[]);
  useEffect(()=>{
    if (!workspace || !canSave) return;
    try { localStorage.setItem(STORAGE_KEY,JSON.stringify(workspace)); setStorageError(''); }
    catch { setStorageError('Browser storage is unavailable or full. Changes may not be saved. Export a copy from the workspace menu.'); }
  },[workspace,canSave]);
  useEffect(()=>{ if (!toast) return; const timer=window.setTimeout(()=>setToast(''),2800); return ()=>window.clearTimeout(timer); },[toast]);
  const navigate=useCallback((s:Section)=>{setSection(s);window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});},[]);
  const open=useCallback((s:EditorState)=>{setEditor(s);},[]);
  const update=(fn:(w:Workspace)=>Workspace)=>setWorkspace(w=>w?fn(w):w);
  const toggleTask=(id:string)=>{
    const task=workspace?.tasks.find(t=>t.id===id);
    update(w=>({...w,tasks:w.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)}));
    setToast(task?.done?'Task reopened':'Task complete');
  };
  const toggleRoutine=(id:string,date:string)=>{
    update(w=>({...w,routines:w.routines.map(r=>r.id===id?{...r,completed:r.completed.includes(date)?r.completed.filter(d=>d!==date):[...r.completed,date]}:r)}));
    setToast('Routine history updated');
  };
  const toggleMilestone=(goalId:string,id:string)=>update(w=>({...w,goals:w.goals.map(g=>g.id===goalId?{...g,milestones:g.milestones.map(m=>m.id===id?{...m,done:!m.done}:m)}:g)}));
  const addMilestone=(goalId:string,title:string)=>{update(w=>({...w,goals:w.goals.map(g=>g.id===goalId?{...g,milestones:[...g.milestones,{id:uid(),title,done:false}]}:g)}));setToast('Milestone added');};
  const save=(data:FormData)=>{
    if (!editor) return;
    const {kind,id}=editor;
    const title=String(data.get('title')||'').trim();
    if (kind!=='settings' && !title) {setToast('Please enter a title');return;}
    const key=id||uid();
    const value=(name:string)=>String(data.get(name)||'');
    if (kind==='routine' && !data.getAll('days').length) {setToast('Choose at least one repeat day');return;}
    update(w=>{
      if(kind==='settings') return {...w,name:value('name').trim(),theme:value('theme')==='rose'?'rose':'dusk'};
      if(kind==='task') {
        const old=w.tasks.find(t=>t.id===id);
        const item={id:key,title,date:value('date'),time:value('time'),goalId:value('goalId'),priority:value('priority')==='Important'?'Important' as const:'Normal' as const,done:old?.done||false};
        return {...w,tasks:id?w.tasks.map(t=>t.id===id?item:t):[...w.tasks,item]};
      }
      if(kind==='note') {
        const item={id:key,title,body:value('body'),goalId:value('goalId'),pinned:data.has('pinned'),updated:localDate()};
        return {...w,notes:id?w.notes.map(n=>n.id===id?item:n):[...w.notes,item]};
      }
      if(kind==='goal') {
        const old=w.goals.find(g=>g.id===id);
        const item={id:key,title,description:value('description'),milestones:old?.milestones||[]};
        return {...w,goals:id?w.goals.map(g=>g.id===id?item:g):[...w.goals,item]};
      }
      const old=w.routines.find(r=>r.id===id);
      const item={id:key,title,days:data.getAll('days').map(Number),completed:old?.completed||[]};
      return {...w,routines:id?w.routines.map(r=>r.id===id?item:r):[...w.routines,item]};
    });
    setEditor(null);setToast(kind==='settings'?'Settings saved':`${kind[0].toUpperCase()+kind.slice(1)} saved`);
  };
  const remove=()=>{
    if(!editor?.id || !window.confirm(`Delete this ${editor.kind}? This cannot be undone.`)) return;
    const {kind,id}=editor;
    update(w=>{
      if(kind==='task') return {...w,tasks:w.tasks.filter(t=>t.id!==id)};
      if(kind==='note') return {...w,notes:w.notes.filter(n=>n.id!==id)};
      if(kind==='routine') return {...w,routines:w.routines.filter(r=>r.id!==id)};
      if(kind==='goal') return {...w,goals:w.goals.filter(g=>g.id!==id),tasks:w.tasks.map(t=>t.goalId===id?{...t,goalId:''}:t),notes:w.notes.map(n=>n.goalId===id?{...n,goalId:''}:n)};
      return w;
    });
    setEditor(null);setToast('Item deleted');
  };
  const clear=()=>{
    if(!window.confirm('Replace all workspace data with an empty workspace? Export a copy first if you need it.')) return;
    setWorkspace(emptyWorkspace(workspace?.sample?'':workspace?.name));setCanSave(true);setEditor(null);setToast('Empty workspace ready');navigate('Overview');
  };
  const exportData=()=>{
    if(!workspace) return;
    const url=URL.createObjectURL(new Blob([JSON.stringify(workspace,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=`nook-${localDate()}.json`;a.click();URL.revokeObjectURL(url);setToast('Workspace exported');
  };
  const importData=async(file?:File)=>{
    if(!file) return;
    try {
      const parsed:unknown=JSON.parse(await file.text());
      if(!isWorkspace(parsed)) throw new Error('Invalid workspace');
      if(!window.confirm('Replace your current workspace with this export?')) return;
      setWorkspace(parsed.sample?removeLegacyExamples(parsed):parsed);setCanSave(true);setToast('Workspace restored');navigate('Overview');
    } catch {setToast('This file is not a valid NOOK workspace');}
    finally {if(importRef.current) importRef.current.value='';}
  };
  const setWelcomeName=useCallback((name:string)=>setWorkspace(w=>w?{...w,name}:w),[]);
  const enterWorkspace=useCallback(()=>{
    setWorkspace(w=>w?{...w,introCompleted:true}:w);
    setEntered(true); window.scrollTo(0,0);
  },[]);
  if(!workspace || !today) return <div className="boot">Opening your space…</div>;
  if(!entered) return <WelcomeExperience name={workspace.name} returning={!!workspace.introCompleted} motion={true} onName={setWelcomeName} onEnter={enterWorkspace}/>;
  const shared={workspace,today,selected,setSelected,open,toggleTask,toggleRoutine,toggleMilestone,addMilestone};
  const lightPanel=(e:PointerEvent<HTMLElement>)=>{
    if(e.pointerType!=='mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const hero=(e.target as Element).closest<HTMLElement>('.welcome-hero');
    if(hero) {
      const rect=hero.getBoundingClientRect();
      hero.style.setProperty('--scene-x',`${((e.clientX-rect.left)/rect.width-.5)*8}px`);
      hero.style.setProperty('--parallax-x',`${((e.clientX-rect.left)/rect.width-.5)*24}px`);
      hero.style.setProperty('--parallax-y',`${((e.clientY-rect.top)/rect.height-.5)*12}px`);
      hero.style.setProperty('--hero-pointer-x',`${e.clientX-rect.left}px`);
      hero.style.setProperty('--hero-pointer-y',`${e.clientY-rect.top}px`);
    }
    const panel=(e.target as Element).closest<HTMLElement>('.panel');
    if(!panel) return;
    const rect=panel.getBoundingClientRect();
    panel.style.setProperty('--pointer-x',`${e.clientX-rect.left}px`);
    panel.style.setProperty('--pointer-y',`${e.clientY-rect.top}px`);
    panel.style.setProperty('--card-tilt-x',`${((e.clientY-rect.top)/rect.height-.5)*-5}deg`);
    panel.style.setProperty('--card-tilt-y',`${((e.clientX-rect.left)/rect.width-.5)*5}deg`);
  };
  const resetPanelLight=(e:PointerEvent<HTMLElement>)=>{
    const panel=(e.target as Element).closest<HTMLElement>('.panel');
    if(!panel || (e.relatedTarget instanceof Node && panel.contains(e.relatedTarget))) return;
    for(const key of ['--pointer-x','--pointer-y','--card-tilt-x','--card-tilt-y']) panel.style.removeProperty(key);
  };
  return <AmbientScene className={`app-shell theme-${workspace.theme}`}>
    <WorkspaceNav section={section} name={workspace.name} navigate={navigate} settings={()=>open({kind:'settings'})} exportData={exportData} importData={()=>importRef.current?.click()}/>
    <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={e=>void importData(e.target.files?.[0])}/>
    <main className="main-area" onPointerMove={lightPanel} onPointerOut={resetPanelLight}>
      <div className="content-wrap">
        {storageError&&<div className="warning" role="alert">{storageError}</div>}
        <div className="section-view" key={section}>
        {section==='Overview'&&<Dashboard workspace={workspace} today={today} open={open} navigate={navigate} toggleTask={toggleTask} toggleRoutine={toggleRoutine} selectDay={date=>{setSelected(date);navigate('Planner');}}/>}
        {section==='Planner'&&<Planner {...shared}/>}
        {section==='Notes'&&<Notes {...shared}/>}
        {section==='Goals'&&<Goals {...shared}/>}
        {section==='Routines'&&<Routines {...shared}/>}
        </div>
      </div>
    </main>
    {editor&&<Editor key={`${editor.kind}-${editor.id||'new'}`} state={editor} workspace={workspace} date={section==='Planner'?selected:today} onClose={()=>setEditor(null)} onSave={save} onDelete={remove} onClear={clear}/>}
    {toast&&<div className="toast" role="status"><Check size={16}/>{toast}</div>}
  </AmbientScene>;
}
