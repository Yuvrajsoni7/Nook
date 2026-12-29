'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Download, Settings2, Upload } from 'lucide-react';
import { NookMark } from './hero-art';
import type { Section } from './dashboard';

const items = [
  { label:'Overview' }, { label:'Planner' }, { label:'Notes' }, { label:'Goals' }, { label:'Routines' }
] as const;

function NavigationGlyph({ index }: { index:number }) {
  return <svg viewBox="0 0 24 24" className="navigation-glyph" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {index===0&&<><path d="m3 8 7-4v7l-7 4Zm11-4 7 4v7l-7-4ZM3 18l7-4 7 4-7 4Z"/><path d="m10 14 4-2 7 4-4 2"/></>}
    {index===1&&<><path d="M4 7h16v14H4zM4 10h16M8 3v6m8-6v6"/><path d="m8 15 2 2 5-5"/></>}
    {index===2&&<><path d="M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 2-4-4-9-2Z M12 7v14"/><path d="m6 9 3 1m6 0 3-1"/></>}
    {index===3&&<><circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m11 13 9-10m-5 0h5v5"/></>}
    {index===4&&<><path d="M4 19C1 8 9 5 21 3c0 11-6 18-15 16m-2 3L17 8"/><path d="m9 15 1-5m3 1 4 1"/></>}
  </svg>;
}

export function WorkspaceNav({ section, name, navigate, settings, exportData, importData }: {
  section:Section; name:string; navigate:(s:Section)=>void; settings:()=>void; exportData:()=>void; importData:()=>void;
}) {
  const [menu,setMenu]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    if(!menu) return;
    const outside=(e:globalThis.PointerEvent)=>{if(!root.current?.contains(e.target as Node))setMenu(false);};
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMenu(false);trigger.current?.focus();}};
    document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
    return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
  },[menu]);
  const action=(fn:()=>void)=>{setMenu(false);fn();};
  return <header className="workspace-header">

    <div className="workspace-nav-shell">
      <button className="top-brand" onClick={()=>navigate('Overview')} aria-label="NOOK overview">
        <span className="top-brand-mark"><NookMark/></span><span className="top-brand-type"><strong>NOOK</strong><small>YOUR LIFE SPACE</small></span>
      </button>
      <nav className="top-navigation" aria-label="Workspace">
        {items.map(({label},i)=><button key={label} className={`top-nav-item nav-color-${i} ${section===label?'selected':''}`} aria-current={section===label?'page':undefined} onClick={()=>navigate(label)}>
          <span className="top-nav-icon"><NavigationGlyph index={i}/></span><span>{label}</span>
        </button>)}
      </nav>
      <div className="top-profile" ref={root}>
        <button ref={trigger} className={`top-profile-trigger ${menu?'is-open':''}`} aria-expanded={menu} aria-controls="workspace-tools" onClick={()=>setMenu(v=>!v)}>
          <span className="top-avatar">{name?name.slice(0,1).toUpperCase():<Settings2 size={18}/>}</span><span className="top-profile-name">{name||'Your space'}</span><ChevronDown size={15}/>
        </button>
        {menu&&<div id="workspace-tools" className="workspace-tools">
          <div className="tools-heading">Workspace</div>
          <button onClick={()=>action(settings)}><Settings2 size={17}/> Settings</button>
          <button onClick={()=>action(exportData)}><Download size={17}/> Export workspace</button>
          <button onClick={()=>action(importData)}><Upload size={17}/> Import workspace</button>
        </div>}
      </div>
    </div>
  </header>;
}

