import { useId } from 'react';

type Artwork = 'planner' | 'notes' | 'goals' | 'routines';

export function SectionArt({ kind }: { kind:Artwork }) {
  const id=useId().replace(/:/g,'');
  return <div className={`section-art section-art-${kind}`} aria-hidden="true">
    <svg viewBox="0 0 180 110" fill="none">
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff3cf"/><stop offset=".38" stopColor="var(--art-light)"/><stop offset="1" stopColor="var(--art-color)"/>
        </linearGradient>
        <radialGradient id={`${id}-halo`}><stop stopColor="var(--art-light)" stopOpacity=".55"/><stop offset="1" stopColor="var(--art-color)" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="91" cy="56" rx="76" ry="48" fill={`url(#${id}-halo)`}/>
      <g className="section-art-base">
        <path d="m48 91 42-13 43 13v5l-43 12-42-12Z" fill="var(--art-dark)"/>
        <path d="m48 91 42-13 43 13-43 13Z" fill="var(--art-color)" opacity=".68"/>
        <path d="m61 91 29-8 29 8-29 8Z" stroke="var(--art-light)" opacity=".8"/>
      </g>
      <g className="section-art-orbits" stroke="var(--art-light)" strokeWidth="1" opacity=".55">
        <ellipse cx="90" cy="56" rx="71" ry="28" transform="rotate(-17 90 56)"/>
        <ellipse cx="90" cy="56" rx="58" ry="37" transform="rotate(21 90 56)" strokeDasharray="3 5"/>
      </g>
      <g className="section-art-object">
        {kind==='planner'&&<>
          <rect x="51" y="24" width="77" height="65" rx="12" fill="var(--art-dark)" transform="translate(3 4)"/>
          <rect x="51" y="24" width="77" height="65" rx="12" fill={`url(#${id}-glass)`}/>
          <path d="M51 43h77" stroke="var(--art-dark)" strokeWidth="3"/>
          <path d="M68 19v12m43-12v12" stroke="#fff1ca" strokeWidth="5" strokeLinecap="round"/>
          {Array.from({length:6},(_,i)=><rect key={i} x={62+i%3*20} y={50+Math.floor(i/3)*16} width="13" height="11" rx="3" fill="var(--art-dark)" opacity={i===1?1:.46}/>)}
          <path d="m85 55 3 3 5-6" stroke="#fff1ca" strokeWidth="1.7" strokeLinecap="round"/>
        </>}
        {kind==='notes'&&<>
          <path d="M39 36q27-10 51 7 24-17 51-7v45q-26-8-51 10-25-18-51-10Z" fill="var(--art-dark)" transform="translate(0 5)"/>
          <path d="M40 32q25-8 50 9 25-17 50-9v44q-26-8-50 10-25-18-50-10Z" fill={`url(#${id}-glass)`}/>
          <path d="M90 41v45M49 44q15-3 31 7m-31 5q15-3 31 7m20-12q16-10 31-7m-31 19q16-10 31-7" stroke="var(--art-dark)" strokeWidth="2.4" strokeLinecap="round" opacity=".8"/>
          <path d="M121 29v27l-7-5-7 5V30" fill="#ffb18a"/>
        </>}
        {kind==='goals'&&<>
          <circle cx="89" cy="58" r="33" fill="var(--art-dark)" transform="translate(3 4)"/>
          <circle cx="89" cy="58" r="33" fill={`url(#${id}-glass)`}/>
          <circle cx="89" cy="58" r="23" stroke="var(--art-dark)" strokeWidth="4"/>
          <circle cx="89" cy="58" r="12" stroke="var(--art-dark)" strokeWidth="4"/>
          <path d="m89 58 32-32m-2 3 2-10 8-5-1 11 10-1-7 8Z" stroke="#fff1c9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </>}
        {kind==='routines'&&<>
          <path d="M64 73h51l-7 18H72Z" fill={`url(#${id}-glass)`}/>
          <path d="M90 75q-7-22 1-42" stroke="#b5f7c7" strokeWidth="4" strokeLinecap="round"/>
          <path d="M89 62Q65 63 59 43q24 0 30 19Zm2-10q23-1 30-22-25 1-30 22Z" fill={`url(#${id}-glass)`}/>
          <g transform="translate(92 30)" fill="#ffb4ce">{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-7" rx="4" ry="7" transform={`rotate(${a})`}/>)}<circle r="4" fill="#ffe29a"/></g>
        </>}
      </g>
      <g className="section-art-sparks" fill="#fff0c9">
        <path d="m35 23 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>
        <path d="m145 68 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5Z"/>
        <circle cx="140" cy="22" r="2"/><circle cx="43" cy="83" r="2"/>
      </g>
    </svg>
  </div>;
}
