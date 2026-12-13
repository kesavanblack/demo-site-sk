import React from 'react'
import Architecture from './Architecture'

const blue = '#4779a4'
const amber = '#ed852f'
const plate = 'M12 113 80 85 148 113 80 141Z'

function Web() {
  return (
    <g transform="matrix(1 .27 0 1 25 8)">
      <rect width="106" height="78" rx="7" y="4" fill="#8db7db" />
      <rect width="106" height="78" rx="7" fill="white" />
      <path d="M0 16H106M21 16V78" />
      {[8,15,22].map(x => <circle key={x} cx={x} cy="8" r="1.9" fill={amber} stroke="none" />)}
      <path d="M7 26h7M7 34h7M7 42h7M31 60h37m-37 7h23" />
      <rect x="30" y="24" width="65" height="28" rx="3" fill="#deefff" stroke="none" />
      <path d="m54 32-7 6 7 6m16-12 7 6-7 6m-5-14-6 16" stroke={amber} strokeWidth="3" />
      <path d="m82 52 22 9-10 3 6 9-5 3-6-9-6 8Z" fill="white" />
    </g>
  )
}

function Mobile() {
  return (
    <g transform="matrix(1 -.28 0 1 48 24)">
      <rect x="-5" width="64" height="108" rx="11" fill="#6595bf" />
      <rect width="64" height="108" rx="11" fill="white" />
      <path d="M25 7h14M24 102h16" strokeWidth="3" />
      <rect x="6" y="15" width="52" height="34" rx="4" fill="#daedff" stroke="none" />
      <path d="M11 41 24 29l8 7 17-14m-7 0h7v7" stroke={amber} strokeWidth="2.7" />
      {[56,70,84].map(y => <g key={y} transform={'translate(7 '+y+')'}>
        <rect width="9" height="9" rx="2" stroke="none" fill={y===70 ? amber : '#91bcdf'} />
        <path d="M15 2h32m-32 5h17" />
      </g>)}
    </g>
  )
}

function Intelligence() {
  return (
    <g>
      <path d="M30 74v35m100-35v35M80 94v36" strokeDasharray="3 4" />
      <g transform="matrix(.64 .35 -.64 .35 80 64)">
        {[-42,-28,-14,0,14,28,42].map(n => <path key={n} d={'M'+n+' -72v18m0 108v18M-72 '+n+'h18m108 0h18'} strokeWidth="5" stroke={amber} />)}
        <rect x="-54" y="-54" width="116" height="116" rx="9" fill="#83aed3" />
        <rect x="-58" y="-58" width="116" height="116" rx="9" fill="white" />
        <rect x="-45" y="-45" width="90" height="90" rx="6" fill="#e2f2ff" />
      </g>
      <path d="M48 64 80 49 112 64 80 79ZM48 64h64M80 49v30" strokeWidth="2" />
      {[[48,64],[80,49],[112,64],[80,79],[80,64]].map(([x,y]) =>
        <circle key={x+'-'+y} cx={x} cy={y} r="5" fill={amber} stroke="white" />)}
    </g>
  )
}

function CloudRack() {
  const cloud = 'M47 78a19 19 0 0 1-1-38 29 29 0 0 1 56-5 22 22 0 1 1 9 43Z'
  return (
    <g>
      <path d={cloud} transform="translate(4 5)" fill="#9ec5e5" />
      <path d={cloud} fill="white" />
      <path d="M72 64V38l-9 9m9-9 9 9m8-5v25l-9-9m9 9 9-9" stroke={amber} strokeWidth="3" />
      <path d="M49 80v18m62-18v18" strokeDasharray="3 3" />
      {[106,91].map(y => <g key={y} transform={'translate(37 '+y+')'}>
        <rect width="86" height="13" rx="3" fill="#f6fbff" />
        <path d="M8 6h34m25 0h2m6 0h2" strokeWidth="3" />
        <circle cx="59" cy="6" r="2" fill={amber} stroke="none" />
      </g>)}
    </g>
  )
}

function Analytics() {
  return (
    <g>
      {[28,50,41,72].map((h,i) => <g key={i} transform={'translate('+(32+i*26)+' '+(103+i*3-h)+')'}>
        <path d={'M0 0v'+h+'l11 5 11-5V0Z'} fill={i===3 ? '#ffb96b' : '#a6ceef'} />
        <path d={'M11 5v'+h+'l11-5V0Z'} fill={i===3 ? amber : '#699aca'} />
        <path d="M0 0l11-5 11 5-11 5Z" fill="white" />
      </g>)}
      <path d="M28 56 64 29 92 42 132 10m-15 1 15-1-2 15" stroke={amber} strokeWidth="3.5" />
    </g>
  )
}

const drawings = { 0: Web, 1: Mobile, 7: Intelligence, 10: CloudRack, 9: Analytics }

export default function ServiceArt({ id }) {
  if (id === 3) return <Architecture compact />
  const Drawing = drawings[id]
  return (
    <div className="miniature service-art" aria-hidden="true">
      <svg viewBox="0 0 160 150" fill="none" stroke={blue} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 113v6l68 28 68-28v-6" fill="#97bbdc" />
        <path d={plate} fill="#e5f3ff" />
        <path d="m26 113 54 22 54-22" strokeDasharray="2 4" />
        <Drawing />
      </svg>
    </div>
  )
}
