import { routineDue, type Routine } from '../lib/workspace';

export function RoutineGarden({ routines, today }: { routines:Routine[]; today:string }) {
  const due = routines.filter(r=>routineDue(r,today));
  const count = due.filter(r=>r.completed.includes(today)).length;
  const colors=['#f6b5aa','#c5b2f0','#f5d196','#a5d6c4'];
  return <div className="garden-illustration" role="img" aria-label={`${count} of ${due.length} routines completed today`}>
    <svg viewBox="0 0 360 94" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="garden-ground" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#638c80"/><stop offset="1" stopColor="#3b655e"/></linearGradient></defs>
      <path d="M0 73q50-20 103-5t105-1q67-18 152 3v24H0Z" fill="url(#garden-ground)" opacity=".7"/>
      {[17,42,79,113,150,186,223,260,295,333].map((x,i)=><path key={x} d={`M${x} 82l-4-8m4 8 4-11`} stroke="#a1c8ab" strokeWidth="1.4" opacity=".55"/>)}
      {Array.from({length:Math.min(due.length,9)},(_,i)=>{
        const r=due[i]; const bloom=!!r?.completed.includes(today); const n=Math.min(due.length,9);
        return <g key={r?.id||i} transform={`translate(${30+i*(300/Math.max(n-1,1))} ${70-(i%2)*7})`}>
          <g className={`garden-plant ${bloom?'in-bloom':'in-bud'}`} style={{animationDelay:`${-i*.55}s`}}>
            <path d="M0 0Q-4-13 0-30" fill="none" stroke="#a5cbb1" strokeWidth="2"/>
            <path d="M-1-7q-13-1-14-11Q-3-17-1-7m0-7q12-2 13-11Q1-22-1-14" fill="#8db59d"/>
            {bloom ? <g className="garden-bloom" transform="translate(0 -31)" fill={colors[i%colors.length]}>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-5.5" rx="3.5" ry="5.8" transform={`rotate(${a})`}/>)}<circle r="3.2" fill="#f6d596"/></g> : <ellipse cx="0" cy="-29" rx="3.5" ry="5" fill="#a9c5a9"/>}
          </g>
        </g>;
      })}
      <g className="garden-fireflies" fill="#f9df9f">{[0,1,2,3].map(i=><circle key={i} cx={42+i*89} cy={22+(i%2)*13} r="2" style={{animationDelay:`${i*.8}s`}}/>)}</g>
    </svg>
    <span>{due.length?'Today’s garden':'Your garden awaits'}</span>
  </div>;
}
