'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { NookMark } from './hero-art';
import { AmbientScene, PortalOrbit } from './ambient-scene';

type Stage = 'landing' | 'name' | 'chapters' | 'arrival';
const chapters = [
  { title:'A day with direction', label:'Your planner', text:'Your overview brings today’s tasks into one place. Give a task a date or time, and move it whenever your plans change.' },
  { title:'Keep your ideas close', label:'Your notes', text:'Capture thoughts in notes, pin the ones you revisit and link them to a goal so the context stays nearby.' },
  { title:'See the bigger picture', label:'Your goals', text:'Break a goal into milestones and connect tasks and notes to it. Your progress grows as you complete milestones.' },
  { title:'Find your own rhythm', label:'Your routines', text:'Set recurring activities on the days that suit you. Mark a routine complete and watch a flower bloom in your garden.' }
];

function PortalArt() {
  return <svg className="portal-art" viewBox="0 0 520 560" aria-hidden="true">
    <defs>
      <linearGradient id="portal-frame" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffdcaa"/><stop offset=".36" stopColor="#d99a83"/><stop offset=".7" stopColor="#865d78"/><stop offset="1" stopColor="#f4bc93"/></linearGradient>
      <linearGradient id="portal-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#454071"/><stop offset=".54" stopColor="#b77d9d"/><stop offset="1" stopColor="#f2af88"/></linearGradient>
      <radialGradient id="portal-light"><stop stopColor="#ffe0a3" stopOpacity=".8"/><stop offset="1" stopColor="#ffd69e" stopOpacity="0"/></radialGradient>
      <clipPath id="portal-clip"><path d="M100 508V230a160 160 0 0 1 320 0v278Z"/></clipPath>
    </defs>
    <ellipse cx="260" cy="512" rx="245" ry="37" fill="#130e25" opacity=".5"/>
    <ellipse cx="260" cy="492" rx="235" ry="46" fill="url(#portal-light)" opacity=".45"/>
    <path d="M78 515V230a182 182 0 0 1 364 0v285" fill="#362b48" stroke="#563e59" strokeWidth="12"/>
    <path d="M89 512V230a171 171 0 0 1 342 0v282" fill="none" stroke="url(#portal-frame)" strokeWidth="14"/>
    <g clipPath="url(#portal-clip)">
      <path fill="url(#portal-sky)" d="M100 65h320v450H100z"/>
      <g className="portal-sun"><circle cx="323" cy="173" r="82" fill="url(#portal-light)"/><circle cx="323" cy="173" r="27" fill="#ffe1a9"/></g>
      <g className="portal-stars" fill="#ffe5bf">{Array.from({length:23},(_,i)=><circle key={i} cx={115+(i*73)%290} cy={89+(i*47)%180} r={1+i%3*.45} style={{animationDelay:`${i%6*.4}s`}}/>)}</g>
      <g className="portal-cloud" fill="#f8c2ae" opacity=".6"><path d="M113 220q10-14 25-7 10-18 29-7 14-2 23 13Z"/><path d="M341 240q9-9 19-5 8-13 23-5 12-2 19 10Z"/></g>
      <g className="portal-balloon"><g transform="translate(207 175)"><path d="M0 0c-15 0-20 15-11 26l8 10h6l8-10C20 15 15 0 0 0Z" fill="#ef9d8f"/><path d="M0 0c-8 4-10 17-3 35h6C10 17 8 4 0 0Z" fill="#ffd3a0"/><path d="m-4 35 1 6h6l1-6m-6 1 1 4m3-4-1 4" stroke="#d28c83" strokeWidth="1.5" fill="none"/><path d="M-4 41h8l-1 5h-6Z" fill="#a96d69"/></g></g>
      <g className="portal-birds" fill="none" stroke="#614764" strokeWidth="2" strokeLinecap="round"><path d="M268 210q5-5 10 0 5-5 10 0"/><path d="M292 220q4-4 8 0 4-4 8 0"/></g>
      <path fill="#8e7392" d="m90 317 52-58 37 33 53-61 61 66 38-42 91 67v190H90Z"/>
      <path fill="#c296a6" d="m199 270 33-39 32 36-29-14-12 13-8-4Z"/>
      <path fill="#696480" d="M90 329q53-43 110-16t98-7q65-32 128 12v194H90Z"/>
      <path fill="#495974" d="M90 353q61-33 128-10t111-14q52-16 98 6v177H90Z"/>
      <path fill="#a47e94" d="M90 375q91-12 171-1t164-8v69H90Z"/>
      <g className="water-shimmer" stroke="#ffce9c" strokeWidth="2" opacity=".6">{[0,1,2,3].map(i=><path key={i} d={`M${275-i*9} ${380+i*7}h${38+i*14}`}/>)}</g>
      <path fill="#40566a" d="M90 415q62-25 133-8t110-9q46-13 94 2v112H90Z"/>
      <path fill="#344857" d="M90 448q61-27 127-11t113-9q44-13 97 3v81H90Z"/>
      {[120,141,165,365,385,405].map((x,i)=><path key={x} d="M0 0-8 16-4 15-13 29-5 27-16 42-2 38-2 46 2 46 2 38 16 42 5 27 13 29 4 15 8 16Z" fill="#293e50" transform={`translate(${x} ${365+i%3*7}) scale(${.75+i%2*.2})`}/>)}
      <path d="M176 450v-19l18-13 18 13v19Z" fill="#6c4c5c"/><path d="m171 431 23-19 23 19-5 3-18-15-18 15Z" fill="#44364e"/><path d="M181 435h8v9h-8zm17 0h8v9h-8z" fill="#ffca81" className="cabin-light"/>
      <path fill="#344e51" d="M90 474q69-16 145-3t118-7q39-8 73 1v47H90Z"/>
      <g className="portal-flowers">{Array.from({length:14},(_,i)=><g key={i} transform={`translate(${112+i*23} ${483-i%3*6})`}><path d="M0 0q-3-13 0-23" stroke="#a4c5a4" strokeWidth="2" fill="none"/><path d="M0-7q-10-1-11-9 8 1 11 9m0-4q10-1 11-10-9 3-11 10" fill="#83ad96"/><g transform="translate(0 -24)" fill={['#f6b3aa','#c7aff2','#f5d18c'][i%3]}>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-4" rx="2.8" ry="4.5" transform={`rotate(${a})`}/>)}<circle r="2.5" fill="#ffe09a"/></g></g>)}</g>
    </g>
    <path d="M100 508V230a160 160 0 0 1 320 0v278" fill="none" stroke="#f3bf95" strokeWidth="3" opacity=".8"/>
    <path className="portal-rim-glint" d="M89 512V230a171 171 0 0 1 342 0v282" fill="none" stroke="#fff0c5" strokeWidth="3" pathLength="100" strokeLinecap="round"/>
    <path d="M66 514h388v12H66z" fill="#b98178"/><path d="M54 526h412v9H54z" fill="#694b63"/>
    <g className="portal-sparks" fill="#ffdb9f">{[[49,251],[464,185],[56,370],[476,346],[98,77],[421,67]].map(([x,y],i)=><path key={x} d={`M${x} ${y-5}q1 5 5 5-4 1-5 6-1-5-5-6 4 0 5-5Z`} style={{animationDelay:`${i*.6}s`}}/>)}</g>
  </svg>;
}

function ChapterArt({ index }: { index:number }) {
  return <div className={`chapter-art chapter-art-${index}`} aria-hidden="true"><svg viewBox="0 0 360 320">
    <defs><linearGradient id="chapter-card" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4c5ac"/><stop offset="1" stopColor="#b487b5"/></linearGradient></defs>
    <g className="chapter-object">
      {index===0&&<><rect x="72" y="67" width="216" height="188" rx="24" fill="url(#chapter-card)"/><rect x="72" y="67" width="216" height="49" rx="24" fill="#956d99"/><path d="M113 57v30m134-30v30" stroke="#ffddb5" strokeWidth="9" strokeLinecap="round"/>{Array.from({length:12},(_,i)=><rect key={i} x={99+i%4*42} y={132+Math.floor(i/4)*35} width="28" height="22" rx="7" fill={i===5?'#fff1c3':'#785c85'} opacity={i===5?1:.5}/>)}</>}
      {index===1&&<><path d="M55 91q66-20 125 14 59-34 125-14v145q-66-17-125 14-59-31-125-14Z" fill="#7c618f"/><path d="M63 81q63-17 117 18 54-35 117-18v139q-63-14-117 20-54-34-117-20Z" fill="url(#chapter-card)"/><path d="M180 100v139" stroke="#9d7398" strokeWidth="4"/>{[0,1,2,3].map(i=><path key={i} d={`M82 ${114+i*25}q37-6 77 13m42 0q38-19 76-13`} stroke="#9b7293" strokeWidth="4" strokeLinecap="round" fill="none"/>)}</>}
      {index===2&&<><path d="M44 244 142 91l51 70 48-79 78 162Z" fill="#947fa9"/><path d="m111 139 31-48 32 45-24-9-10 10-12-5Zm101-7 29-50 26 55-20-15-14 10-9-4Z" fill="#f6c9b7"/><path d="M241 83V38l45 11-45 14" fill="#f4bc91" stroke="#f4bc91" strokeWidth="4"/><path d="M45 244q74-30 142-8t132 0v26H45Z" fill="#6a778c"/></>}
      {index===3&&<><path d="M39 246q73-30 143-9t139-4v31H39Z" fill="#658b7f"/>{[0,1,2,3,4].map(i=><g key={i} transform={`translate(${75+i*52} ${242-i%2*13})`}><path d="M0 0q-6-35 0-65" fill="none" stroke="#a6ceb0" strokeWidth="4"/><path d="M-1-16q-22-1-23-20 17 2 23 20m1-8q20-2 21-20Q6-40 0-24" fill="#8db89b"/><g transform="translate(0 -65)" fill={['#f5b1a8','#c6b0ef','#f4d098'][i%3]}>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-9" rx="5.5" ry="9" transform={`rotate(${a})`}/>)}<circle r="5" fill="#ffe0a3"/></g></g>)}</>}
    </g>
    <g className="chapter-sparks" fill="#ffdc9d">{[[39,90],[306,71],[322,195],[48,202],[186,35]].map(([x,y],i)=><path key={x} d={`M${x} ${y-6}q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z`} style={{animationDelay:`${i*.6}s`}}/>)}</g>
  </svg></div>;
}

export function WelcomeExperience({ name, returning, motion, onName, onEnter }: { name:string; returning:boolean; motion:boolean; onName:(name:string)=>void; onEnter:()=>void }) {
  const [stage,setStage]=useState<Stage>('landing');
  const [draft,setDraft]=useState(name);
  const [chapter,setChapter]=useState(0);
  const heading=useRef<HTMLHeadingElement>(null);
  const enter=()=>setStage(returning?'arrival':'name');
  useEffect(()=>{ if(stage!=='landing') heading.current?.focus(); },[stage,chapter]);
  useEffect(()=>{
    if(stage!=='arrival') return;
    const timer=window.setTimeout(onEnter,motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches?1250:80);
    return ()=>window.clearTimeout(timer);
  },[stage,motion,onEnter]);
  const submitName=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const clean=draft.trim();if(!clean)return;onName(clean);setChapter(0);setStage('chapters');};
  return <AmbientScene paused={!motion} className={`welcome-experience ${motion?'':'welcome-still'} stage-${stage}`}>
    <div className="welcome-atmosphere" aria-hidden="true">{stage!=='landing'&&Array.from({length:42},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,top:`${(i*61)%100}%`,animationDelay:`${-i*.37}s`}}/>)}</div>
    <header className="welcome-brand"><span className="brand-mark"><NookMark/></span><span>NOOK</span></header>
    <main className="welcome-stage" key={stage==='chapters'?`chapter-${chapter}`:stage}>
      {stage==='landing'&&<><div className="welcome-intro"><div className="hero-eyebrow"><Sparkles size={15}/> YOUR PERSONAL SPACE</div><h1>A little home<br/>for your <em>life.</em></h1><p>A cozy space for your plans, ideas, goals and daily rhythms. Step inside and make it yours.</p><button className="welcome-cta" onClick={enter}>Enter your workspace <ArrowRight size={18}/></button><small>Plans · Ideas · Goals · Routines</small></div><div className="portal-wrap"><PortalOrbit/><PortalArt/></div></>}
      {stage==='name'&&<><div className="welcome-intro"><div className="hero-eyebrow"><Sparkles size={15}/> MAKE IT PERSONAL</div><h1 ref={heading} tabIndex={-1}>What should we<br/>call you?</h1><p>Your name will appear on your NOOK dashboard.</p><form className="welcome-form" onSubmit={submitName}><label htmlFor="welcome-name">Your name</label><input id="welcome-name" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={40} required placeholder="Enter your name" autoComplete="given-name"/><button className="welcome-cta" disabled={!draft.trim()}>Continue <ArrowRight size={18}/></button></form><button className="welcome-back" onClick={()=>setStage('landing')}><ArrowLeft size={16}/> Back</button></div><div className="portal-wrap"><PortalOrbit/><PortalArt/></div></>}
      {stage==='chapters'&&<><div className="welcome-intro"><div className="hero-eyebrow">CHAPTER {String(chapter+1).padStart(2,'0')} / 04</div><h1 ref={heading} tabIndex={-1}>{chapters[chapter].title}</h1><p>{chapters[chapter].text}</p><div className="chapter-dots" role="img" aria-label={`Chapter ${chapter+1} of 4`}>{chapters.map((c,i)=><span key={c.label} className={i===chapter?'current':''}/>)}</div><div className="welcome-actions"><button className="welcome-back" onClick={()=>chapter?setChapter(chapter-1):setStage('name')}><ArrowLeft size={16}/> Back</button><button className="welcome-cta" onClick={()=>chapter===3?setStage('arrival'):setChapter(chapter+1)}>{chapter===3?'Enter NOOK':'Next chapter'} <ArrowRight size={18}/></button></div></div><ChapterArt index={chapter}/></>}
      {stage==='arrival'&&<div className="arrival-content"><div className="arrival-portal"><PortalArt/></div><h1 ref={heading} tabIndex={-1}>Welcome home{name?`, ${name}`:''}.</h1></div>}
    </main>
  </AmbientScene>;
}
