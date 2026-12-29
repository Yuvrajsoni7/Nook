import { useId } from 'react';

export function NookWindow() {
  const stars = [
    [314, 57, 1.4], [351, 36, 1], [372, 67, 1.6], [405, 33, 1.3], [431, 57, 1],
    [470, 30, 1.2], [514, 51, 1.5], [550, 76, 1], [574, 100, 1.4], [331, 92, 1],
    [390, 101, 1.2], [459, 91, 1], [489, 76, 1], [538, 112, 1.3], [367, 118, 1]
  ];
  return <svg className="window-art" viewBox="245 -48 425 348" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0.22" y2="1"><stop stopColor="#26244f"/><stop offset=".55" stopColor="#765782"/><stop offset="1" stopColor="#ee9a83"/></linearGradient>
      <linearGradient id="frame" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b68280"/><stop offset=".45" stopColor="#714b62"/><stop offset="1" stopColor="#d69b84"/></linearGradient>
      <radialGradient id="moonGlow"><stop stopColor="#ffdfac" stopOpacity=".5"/><stop offset="1" stopColor="#ffcf96" stopOpacity="0"/></radialGradient>
      <clipPath id="arch"><path d="M286 282V116a139 139 0 0 1 278 0v166Z"/></clipPath>
      <g id="pine"><path d="M0 0 -7 14 -3 13 -12 26 -6 24 -17 39 -3 36 -3 47 3 47 3 36 17 39 6 24 12 26 3 13 7 14Z"/></g>
    </defs>
    <path d="M277 286V116a148 148 0 0 1 296 0v170Z" fill="#211c35" stroke="#271f35" strokeWidth="8"/>
    <g clipPath="url(#arch)">
      <path fill="url(#sky)" d="M280 0h290v290H280z"/>
      <circle cx="478" cy="82" r="64" fill="url(#moonGlow)"/>
      <circle cx="478" cy="82" r="21" fill="#ffe1ac"/>
      <circle cx="486" cy="75" r="18" fill="#ffe9c0" opacity=".55"/>
      <g className="sky-cloud" fill="#e8b6b0" opacity=".34"><path d="M310 112q8-7 17-3 11-10 23-1 8-1 14 4Z"/><path d="M496 121q8-6 17-3 9-8 20-1 7 0 14 4Z"/></g>
      {stars.map(([x,y,r],i)=><circle key={i} cx={x} cy={y} r={r} fill="#ffe3b9" className={i%3===0?'twinkle':''}/>)}
      <path d="M282 177 320 138 346 155 390 112 429 152 453 134 491 165 527 128 571 169v118H282Z" fill="#8c6585"/>
      <path d="m361 145 29-33 24 25-17-8-10 8-9-3Z" fill="#d39a9f" opacity=".65"/>
      <path d="M280 184q42-26 80-9t73-5q45-30 84-5t54-5v129H280Z" fill="#695574"/>
      <path d="M280 202q44-31 85-9t79 4q62-29 126-12v104H280Z" fill="#48445f"/>
      <path d="M280 227q48-29 95-9t85-4q60-28 110-9v84H280Z" fill="#34374f"/>
      <g fill="#272d45">{[292,306,319,337,350,367,386,501,515,529,546,560].map((x,i)=><use key={x} href="#pine" transform={`translate(${x} ${193+(i%4)*5}) scale(${.65+(i%3)*.16})`}/>)}</g>
      <path d="M280 260q65-32 138-10t150-18v59H280Z" fill="#24283e"/>
      <path d="M414 237h22v18h-22z" fill="#42354a"/><path d="m410 238 15-13 15 13Z" fill="#33293e"/>
      <path d="M421 241h6v8h-6z" fill="#ffbc79"/><path d="M430 241h4v6h-4z" fill="#e99a70"/>
      <path d="M417 263q18 5 34-2" stroke="#ae777a" opacity=".5" fill="none"/>
    </g>
    <path d="M286 282V116a139 139 0 0 1 278 0v166Z" fill="none" stroke="url(#frame)" strokeWidth="7"/>
    <path d="M425 -20v302M288 140h274" stroke="#543a50" strokeWidth="8"/>
    <path d="M425 -20v302M288 140h274" stroke="#b17c78" strokeWidth="3"/>
    <path d="M269 282h310v8H269z" fill="#b47e76"/><path d="M263 290h324v7H263z" fill="#61445b"/>
    <g fill="#41344e" stroke="#a37170" strokeWidth="1.2">
      <path d="M602 270q-14-38-5-71 15 25 8 69Z"/><path d="M603 267q-32-24-36-53 25 12 36 53Z"/>
      <path d="M605 267q10-45 35-57-3 32-35 57Z"/><path d="M604 269q18-23 46-25-13 20-46 25Z"/>
      <path d="M585 264h39l-6 28h-26Z" fill="#875967"/>
    </g>
  </svg>;
}

export function NookMark() {
  const id=useId().replace(/:/g,'');
  return <svg className="nook-emblem" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-rim`} x1="8" y1="5" x2="57" y2="61" gradientUnits="userSpaceOnUse"><stop stopColor="#fff1bb"/><stop offset=".28" stopColor="#f5b491"/><stop offset=".57" stopColor="#d28eb8"/><stop offset=".8" stopColor="#a49bea"/><stop offset="1" stopColor="#f6bd9d"/></linearGradient>
      <linearGradient id={`${id}-core`} x1="15" y1="7" x2="48" y2="56" gradientUnits="userSpaceOnUse"><stop stopColor="#755783"/><stop offset=".55" stopColor="#443356"/><stop offset="1" stopColor="#292441"/></linearGradient>
      <radialGradient id={`${id}-glow`}><stop stopColor="#ffe6a5" stopOpacity=".9"/><stop offset="1" stopColor="#f2a689" stopOpacity="0"/></radialGradient>
      <clipPath id={`${id}-clip`}><path d="M15 45V27a17 17 0 0 1 34 0v18L32 55Z"/></clipPath>
    </defs>
    <path d="M32 3 57 17v29L32 61 7 46V17Z" fill={`url(#${id}-core)`} stroke={`url(#${id}-rim)`} strokeWidth="2"/>
    <path d="M32 7 53 19v25L32 56 11 44V19Z" stroke="#f6c2ae" strokeOpacity=".4"/>
    <g clipPath={`url(#${id}-clip)`}>
      <path d="M13 15h38v39H13z" fill="#60496f"/><circle cx="38" cy="23" r="13" fill={`url(#${id}-glow)`}/>
      <circle cx="38" cy="23" r="4.5" fill="#ffe2a6" className="emblem-sun"/>
      <path d="m12 36 11-13 10 12 8-8 11 12v18H12Z" fill="#a47ca0"/>
      <path d="M11 40q13-12 25-4t18-1v23H11Z" fill="#645778"/>
      <path d="M11 46q13-9 25-3t18-2v17H11Z" fill="#394b62"/>
    </g>
    <path d="M15 45V27a17 17 0 0 1 34 0v18L32 55Z" stroke={`url(#${id}-rim)`} strokeWidth="2.2" strokeLinejoin="round"/>
    <path d="M32 11v43M16 33h32" stroke="#f1bfab" strokeOpacity=".75" strokeWidth="1.2"/>
    <path className="emblem-glint" d="m51 8 1.5 4.5L57 14l-4.5 1.5L51 20l-1.5-4.5L45 14l4.5-1.5Z" fill="#ffe4b2"/>
  </svg>;
}
