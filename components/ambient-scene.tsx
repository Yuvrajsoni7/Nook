'use client';

import { useEffect, useRef, useState, type PointerEvent, type ReactNode, type CSSProperties } from 'react';

/** Decorative layers stay outside the accessibility tree and never intercept input. */
export function AmbientScene({ children, className, paused = false }: { children:ReactNode; className:string; paused?:boolean }) {
  const ref=useRef<HTMLDivElement>(null);
  const frame=useRef(0);
  const position=useRef({x:50,y:50});
  const [pulse,setPulse]=useState<{x:number;y:number;id:number}|null>(null);
  const pulseId=useRef(0);
  useEffect(()=>()=>{if(frame.current) cancelAnimationFrame(frame.current);},[]);
  const move=(e:PointerEvent<HTMLDivElement>)=>{
    if(paused || e.pointerType!=='mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect=e.currentTarget.getBoundingClientRect();
    position.current={x:(e.clientX-rect.left)/rect.width*100,y:Math.max(0,Math.min(100,e.clientY/window.innerHeight*100))};
    if(frame.current) return;
    frame.current=requestAnimationFrame(()=>{
      const el=ref.current;
      if(el) {
        el.style.setProperty('--scene-mouse-x',`${position.current.x}%`);el.style.setProperty('--scene-mouse-y',`${position.current.y}%`);
        el.style.setProperty('--scene-tilt-x',`${(position.current.x-50)*.19}deg`);
        el.style.setProperty('--scene-tilt-y',`${(50-position.current.y)*.15}deg`);
      }
      frame.current=0;
    });
  };
  const reset=()=>{
    const el=ref.current;
    if(!el) return;
    for(const key of ['--scene-mouse-x','--scene-mouse-y','--scene-tilt-x','--scene-tilt-y']) el.style.removeProperty(key);
  };
  return <div ref={ref} className={className} onPointerMove={move} onPointerLeave={reset}
    onClickCapture={e=>{
      if(paused || !e.detail || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if(!(e.target as Element).closest('button,a,input,select,textarea')) return;
      setPulse({x:e.clientX,y:e.clientY,id:++pulseId.current});
    }}>
    <div className="ambient-scene" aria-hidden="true">
      <div className="ambient-aura aura-one"/><div className="ambient-aura aura-two"/><div className="ambient-cursor"/>
      <div className="ambient-dust">{Array.from({length:26},(_,i)=><i key={i} style={{'--i':i,'--x':`${(i*37+11)%100}%`,'--y':`${(i*59+7)%100}%`} as CSSProperties}/>)}</div>
    </div>
    {pulse&&<span key={pulse.id} className="interaction-pulse" aria-hidden="true" style={{left:pulse.x,top:pulse.y}} onAnimationEnd={()=>setPulse(p=>p?.id===pulse.id?null:p)}/>}
    {children}
  </div>;
}

export function PortalOrbit() {
  return <div className="portal-orbit" aria-hidden="true"><div className="orbit-track orbit-track-one"/><div className="orbit-track orbit-track-two"/><div className="orbit-track orbit-track-three"/><i className="orbit-satellite satellite-one"/><i className="orbit-satellite satellite-two"/></div>;
}
