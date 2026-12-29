import type { CSSProperties } from 'react';

const flowers = Array.from({length:32},(_,i)=>({
  x: 540 + i*18 + (i%3)*4,
  y: 290 + (i*17)%30,
  scale: .62 + (i%5)*.11,
  color: ['#ff789c','#b9a0ff','#ffcf60','#76e4dd'][i%4]
}));
const stars = Array.from({length:56},(_,i)=>({x:350+(i*137)%745,y:9+(i*41)%140,r:.65+(i%3)*.42}));
const trees = [572,584,597,611,624,642,655,673,686,702,716,730,895,908,922,935,950,1004,1016,1029,1042,1058,1071,1086,1098];

export function LandscapeScene({ hour }: { hour:number }) {
  const season=hour<6 || hour>=20?'night':hour>=17?'sunset':'day';
  return <svg className={`landscape-art landscape-${season}`} viewBox="0 0 1100 320" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="land-sky" x1="0" y1="0" x2=".18" y2="1"><stop stopColor="var(--sky-top)"/><stop offset=".58" stopColor="var(--sky-mid)"/><stop offset="1" stopColor="var(--sky-low)"/></linearGradient>
      <linearGradient id="land-water" x1="0" y1="0" x2=".12" y2="1"><stop stopColor="var(--water-top)"/><stop offset="1" stopColor="#226487"/></linearGradient>
      <linearGradient id="land-meadow" x1="0" y1="0" x2=".15" y2="1"><stop stopColor="#319c87"/><stop offset=".55" stopColor="#176b69"/><stop offset="1" stopColor="#103e59"/></linearGradient>
      <radialGradient id="land-halo"><stop stopColor="#fff2ba" stopOpacity=".9"/><stop offset=".35" stopColor="#ffbc86" stopOpacity=".38"/><stop offset="1" stopColor="#ffb7ac" stopOpacity="0"/></radialGradient>
      <linearGradient id="land-mountain" x1="0" y1="0" x2=".2" y2="1"><stop stopColor="#b28de7"/><stop offset="1" stopColor="#6259ad"/></linearGradient>
      <linearGradient id="cabin-roof" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ae79c0"/><stop offset="1" stopColor="#573e82"/></linearGradient>
      <linearGradient id="crystal-face" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c6fff0"/><stop offset=".5" stopColor="#69d9dd"/><stop offset="1" stopColor="#7773da"/></linearGradient>
      <g id="land-pine"><path d="M0 0-6 12-3 11-9 22-5 20-12 32-2 29-2 36 2 36 2 29 12 32 5 20 9 22 3 11 6 12Z"/></g>
    </defs>
    <path fill="url(#land-sky)" d="M0 0h1100v320H0z"/>
    <g className="land-far">
      <g className="land-stars" fill="#fff2cc">{stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y} r={s.r} style={{animationDelay:`${-i*.23}s`}}/>)}</g>
      <g className="land-sun"><circle cx="915" cy="70" r="83" fill="url(#land-halo)"/><circle cx="915" cy="70" r="25" fill="#ffe5a4"/><circle cx="908" cy="63" r="18" fill="#fff4c4" opacity=".5"/></g>
      <g className="land-cloud cloud-one" fill="#ffe0cf" opacity=".7"><path d="M554 77q8-10 22-6 9-16 25-8 10-4 19 5 15-3 23 9Z"/></g>
      <g className="land-cloud cloud-two" fill="#f8c8e3" opacity=".58"><path d="M996 103q8-9 19-5 8-13 22-5 12-3 21 10Z"/></g>
      <g className="land-birds" fill="none" stroke="#31275d" strokeWidth="1.7" strokeLinecap="round">
        {[0,1,2].map(i=><path key={i} d={`M${710+i*16} ${69+i%2*7}q5-5 10 0q5-5 10 0`} style={{animationDelay:`${-i*.4}s`}}/>)}
      </g>
      <g className="land-balloon"><g transform="translate(770 95)">
        <path d="M-15 0q0-20 15-21 15 1 15 21 0 12-11 21h-8Q-15 10-15 0Z" fill="#ff8498"/>
        <path d="M0-21q-11 12-4 42h8q9-27-4-42Z" fill="#ffd475"/>
        <path d="M-4 21l2 6m6-6-2 6" stroke="#62436a" strokeWidth="1.5"/><path d="M-4 27h8l-1 5h-6Z" fill="#a36a64"/>
      </g></g>
    </g>
    <g className="land-ridges">
      <path fill="url(#land-mountain)" d="M0 188 101 139 162 164 235 120 310 168 397 137 454 158 531 113 587 155 662 125 723 155 784 105 846 158 907 126 965 165 1044 115 1100 151v169H0Z"/>
      <path fill="#d7b4f0" d="m495 136 36-23 36 28-29-13-14 12-11-4Zm249 0 40-31 38 37-30-19-13 15-15-7Zm269 0 31-21 27 23-25-12-12 11Z"/>
      <path fill="#6255a0" opacity=".65" d="m531 113 16 35 39 8-35 1-27-17Zm253-8 19 39 44 15-35-4-33-17Zm123 21 17 26 40 13-37-5-27-19Z"/>
      <path fill="#5067a7" d="M0 194q90-42 170-12t154-2q80-40 165-8t156-3q74-34 153-8t149 0q70-21 153 2v157H0Z"/>
      <path fill="#287a94" d="M0 205q98-29 192-8t165-1q95-28 174-5t149-3q88-29 179-3t140-4q59-12 101 3v136H0Z"/>
      <g fill="none" stroke="#a6d9eb" strokeWidth="1" opacity=".27">
        <path d="M533 164q61 21 120 2t135-4m-240 10q57 19 114 1t110-3m-85 24q82-23 158-4t132 1"/>
      </g>
    </g>
    <g className="land-lake">
      <path fill="url(#land-water)" d="M0 212q170-12 300-3t291-1q132-12 261-1t248-5v65H0Z"/>
      <g className="water-shimmer" stroke="#c3fff0" strokeWidth="1.5" strokeLinecap="round" opacity=".75">
        {Array.from({length:8},(_,i)=><path key={i} d={`M${891-i*5} ${210+i*4.5}h${31+i*8}`} style={{animationDelay:`${-i*.27}s`}}/>)}
        {Array.from({length:12},(_,i)=><path key={i} d={`M${564+(i*47)%510} ${213+(i*13)%28}h${8+i%4*5}`} opacity=".5"/>)}
      </g>
      <g className="land-sailboat">
        <g transform="translate(828 220)">
          <ellipse cx="0" cy="11" rx="18" ry="2.5" fill="#184e79" opacity=".6"/>
          <path d="M-16 2 14 2 9 9-9 9Z" fill="#69466f"/>
          <path d="M-16 2 14 2 11 5-12 5Z" fill="#ffb583"/>
          <path d="M0 1v-24" stroke="#553a69" strokeWidth="1.5"/>
          <path d="M-2-22-13-1h11Z" fill="#ffe3a1"/>
          <path d="M2-19 11-2H2Z" fill="#f694c1"/>
        </g>
      </g>
    </g>
    <g className="land-near">
      <path fill="#21657b" d="M0 238q88-16 191-5t208 0q99-18 203-4t190 2q104-21 180-2t128-1v92H0Z"/>
      <g fill="#164e65">{trees.map((x,i)=><use key={x} href="#land-pine" transform={`translate(${x} ${211+(i%3)*3}) scale(${.45+(i%4)*.12})`}/>)}</g>
      <g className="land-cabin" transform="translate(951 190)">
        <ellipse cx="27" cy="51" rx="42" ry="7" fill="#163d5e" opacity=".6"/>
        <g className="cabin-smoke" fill="#cde8ed" opacity=".5"><circle cx="40" cy="-8" r="3"/><circle cx="44" cy="-15" r="4"/><circle cx="49" cy="-23" r="5"/></g>
        <path d="M-7 44 20 34 60 40 34 52Z" fill="#62bda1"/>
        <path d="M-7 44 34 52v4L-7 48Z" fill="#287986"/><path d="m34 52 26-12v4L34 56Z" fill="#1b5873"/>
        <path d="M0 19 20 5l20 14v25L0 40Z" fill="#a86180"/>
        <path d="m40 19 15-8v25l-15 8Z" fill="#724a78"/>
        <path d="M36 8V-3l7-3v12Z" fill="#80516e"/><path d="m34-3 9-4 3 3-9 4Z" fill="#d59596"/>
        <path d="m-6 18 26-23 21 22-3 4L20 1 0 22Z" fill="#654674"/>
        <path d="m20-5 16-7 25 23-20 10Z" fill="url(#cabin-roof)"/>
        <path d="m24-6 17 17m-11-20 17 17m-11-20 17 17" stroke="#db9fd6" strokeWidth="1" opacity=".6"/>
        <path d="M4 25 13 24v9l-9 1Zm40-3 7-4v9l-7 4Z" fill="#ffd17a" className="cabin-light"/>
        <path d="M8 25v8m-4-4 9-1m31-1 7-4" stroke="#a76569" strokeWidth="1.2"/>
        <path d="m21 25 9-1v17l-9-1Z" fill="#553e62"/><circle cx="27" cy="32" r="1.3" fill="#ffd17a"/>
      </g>
      <path fill="url(#land-meadow)" d="M0 263q111-24 219-9t204-1q92-18 182-2t174 0q95-22 169-5t152-2v76H0Z"/>
      <g className="meadow-flowers">{flowers.map((f,i)=><g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.scale})`}>
        <g className="land-flower" style={{'--sway-delay':`${-i*.28}s`} as CSSProperties}>
          <path d="M0 12Q-4-5 0-22" stroke="#76cfab" strokeWidth="2" fill="none"/>
          <path d="M-1 2q-15-1-15-12Q-3-9-1 2m1-6q13-2 14-12Q2-14 0-4" fill="#49b99d"/>
          <g transform="translate(0 -23)" fill={f.color}>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-6" rx="3.6" ry="6" transform={`rotate(${a})`}/>)}<circle r="3.4" fill="#ffe091"/></g>
        </g>
      </g>)}</g>
      <g className="land-fireflies" fill="#ffe39b">{Array.from({length:15},(_,i)=><circle key={i} cx={585+i*35} cy={238+(i%4)*12} r={1.5+i%3*.35} style={{animationDelay:`${-i*.43}s`}}/>)}</g>
      <g className="land-butterfly" transform="translate(831 242)">
        <g className="butterfly-wings" fill="#ff9bc6"><path d="M0 0q-15-17-15-4 1 8 13 8-9 3-6 8 5 3 8-9Z"/><path d="M0 0q15-17 15-4-1 8-13 8 9 3 6 8-5 3-8-9Z"/></g>
        <path d="M0-3v9" stroke="#4b3057" strokeWidth="2"/>
      </g>
      <g className="land-crystals" transform="translate(1046 284)">
        <ellipse cx="0" cy="10" rx="17" ry="4" fill="#174a66" opacity=".7"/>
        <path d="m-4 8-4-18 6-12 7 11-2 19Z" fill="url(#crystal-face)"/>
        <path d="m-2-22 1 13-3 17 7 0 2-19Z" fill="#8179e8" opacity=".8"/>
        <path d="m4 9 2-13 8-6 1 11-7 9Z" fill="#a1e8e8"/>
        <path d="m-8 8-7-9 1-8 8 6 3 11Z" fill="#bca1f9"/>
      </g>
    </g>
  </svg>;
}
