import React from 'react'
import {
  ArrowUpRight, Bell, Bookmark, ChartNoAxesCombined, ChevronRight, Compass, Heart, House,
  LockKeyhole, MapPin, Menu, Plane, Search, ShoppingBag, SlidersHorizontal, User, Wallet,
} from 'lucide-react'

function Phone({ kind, children }) {
  return (
    <div className={'device device-' + kind}>
      <div className="device-back" />
      <div className="device-rail" />
      <div className="device-button" />
      <div className="device-face">
        <svg viewBox="0 0 240 470" className="device-interface" aria-hidden="true">
          {children}
          <text x="21" y="23" fontWeight="700" fontSize="11">9:41</text>
          <path d="M184 21v-3m4 3v-5m4 5v-8m4 8V11" stroke="currentColor" strokeWidth="2.6"/>
          <rect x="202" y="13" width="17" height="8" rx="2" fill="none" stroke="currentColor"/>
          <rect x="204" y="15" width="13" height="4" rx="1" fill="currentColor"/>
        </svg>
        <div className="device-camera" />
        <div className="device-home" />
      </div>
    </div>
  )
}

function NavBar({ icons, active }) {
  return (
    <g className="device-foot" transform="translate(0 410)">
      <path d="M0 0h240" stroke="#dce5ef" />
      {icons.map((Icon,i) => <Icon key={i} x={22+i*59} y="13" size={19} color={i === 0 ? active : '#78899e'} />)}
    </g>
  )
}

function Travel() {
  return (
    <Phone kind="primary">
      <defs>
        <linearGradient id="trip-sky" x2="0" y2="1">
          <stop stopColor="#6bafe6"/><stop offset=".5" stopColor="#ffe0ad"/><stop offset="1" stopColor="#f98a55"/>
        </linearGradient>
        <linearGradient id="trip-lake" x2="0" y2="1">
          <stop stopColor="#7ad7cf"/><stop offset=".75" stopColor="#125878"/><stop offset="1" stopColor="#103751"/>
        </linearGradient>
        <clipPath id="trip-frame"><rect width="212" height="177" rx="18"/></clipPath>
      </defs>
      <Compass x="15" y="43" size={20} color="#e96412"/>
      <text x="40" y="59" fontWeight="800" fontSize="17">Roam</text>
      <Bell x="204" y="44" size={18}/>
      <circle cx="218" cy="46" r="3" fill="#ff731d" />
      <text x="14" y="96" fontSize="28" fontWeight="800" letterSpacing="-1.4">Explore places</text>
      <rect x="14" y="110" width="212" height="32" rx="16" fill="#eef3f8" />
      <Search x="25" y="119" size={14}/>
      <text x="46" y="130" fontSize="11" fill="#53667d">Where to next?</text>
      <SlidersHorizontal x="200" y="119" size={14}/>
      <g transform="translate(14 154)" clipPath="url(#trip-frame)">
        <rect width="212" height="124" fill="url(#trip-sky)"/>
        <circle cx="145" cy="48" r="24" fill="#fff3ce"/>
        <path d="M0 88 55 43 97 72 125 53 149 69 189 46 212 67V118H0" fill="#9b9cb3"/>
        <path d="M0 84 34 53 45 59 85 17 108 52 119 48 163 107H0" fill="#466991"/>
        <path d="M85 17 108 52 119 48 163 107 93 66 97 58 78 42" fill="#284875"/>
        <path d="M51 53 85 17 104 46 86 33 88 43 78 38 63 54 71 37" fill="#fff7ed"/>
        <path d="M0 62 45 77 93 100 146 94 212 56V118H0" fill="#23617a"/>
        <path d="M0 99H212V177H0" fill="url(#trip-lake)"/>
        <path d="M35 101h107m-94 5h35m18 5h54m-32 5h16m-84 4h43" stroke="#fff" opacity=".58"/>
        <path d="M0 81 67 113 0 123M212 75 154 107 212 119" fill="#103e55"/>
        {Array.from({length: 23}, (_,i) => (
          <path key={i} d="M-5 0 0-25 5 0Z" fill="#0e3c50"
            transform={'translate('+(i<12 ? i*5 : 212-(i-12)*5)+' '+(91+i%12*1.75)+') scale('+(1.2-i%12*.08)+')'}/>
        ))}
        <circle cx="185" cy="24" r="14" fill="#fff" opacity=".92"/>
        <Heart x="177" y="16" size={16} color="#ec6619"/>
        <g fill="white">
          <text x="13" y="145" fontWeight="700" fontSize="19">Lake Como</text>
          <MapPin x="13" y="151" size={13} color="white"/>
          <text x="29" y="162" fontSize="11">Italy</text>
        </g>
        <circle cx="183" cy="146" r="16" fill="#ff751d"/>
        <ArrowUpRight x="173" y="136" size={20} color="white"/>
      </g>
      <text x="15" y="356" fontWeight="700" fontSize="15">Upcoming trip</text>
      <circle cx="31" cy="382" r="15" fill="#ffede0"/>
      <Plane x="23" y="374" size={16} color="#d55b11"/>
      <text x="54" y="386" fontWeight="700" fontSize="13">Milan → Rome</text>
      <ChevronRight x="202" y="374" size={16}/>
      <NavBar icons={[Compass, Bookmark, Plane, User]} active="#e96412"/>
    </Phone>
  )
}

function Finance() {
  return (
    <Phone kind="finance">
      <defs>
        <linearGradient id="account-fill" x2="0" y2="1">
          <stop stopColor="#3584ff" stopOpacity=".46"/><stop offset="1" stopColor="#3584ff" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <ChartNoAxesCombined x="16" y="46" size={22} color="#2563eb"/>
      <text x="44" y="64" fontSize="21" fontWeight="800">Pulse</text>
      <text x="17" y="104" fontSize="14">Total balance</text>
      <text x="15" y="139" fontSize="30" fontWeight="800">$24,860</text>
      <text x="17" y="162" fill="#087665" fontSize="13" fontWeight="700">+18.4% this month</text>
      <g className="device-chart">
        <path d="M0 192h240M0 226h240M0 260h240" stroke="#dae6f5" strokeDasharray="4 4"/>
        <path d="M0 256 28 231 49 241 83 198 102 212 127 192 149 219 191 175 240 149V288H0" fill="url(#account-fill)"/>
        <path className="balance-line" pathLength="1" d="M0 256 28 231 49 241 83 198 102 212 127 192 149 219 191 175 240 149" stroke="#2367ef" strokeWidth="4" fill="none" strokeLinejoin="round"/>
        <circle cx="83" cy="198" r="6" fill="#2469ed" stroke="white" strokeWidth="3"/>
      </g>
      <text x="16" y="314" fontSize="18" fontWeight="700">Activity</text>
      {['Shopping','Travel'].map((name,i) => (
        <g key={name} transform={'translate(15 '+(326+i*41)+')'}>
          <circle cx="15" cy="15" r="15" fill={i ? '#ffebdb' : '#dfeaff'}/>
          {i ? <Plane x="6" y="6" size={18}/> : <ShoppingBag x="6" y="6" size={18}/>}
          <text x="39" y="20" fontSize="14" fontWeight="600">{name}</text>
        </g>
      ))}
      <NavBar icons={[House, Wallet, ChartNoAxesCombined, User]} active="#2469ed"/>
    </Phone>
  )
}

function Store() {
  return (
    <Phone kind="store">
      <defs>
        <linearGradient id="headband" x2=".8" y2=".5">
          <stop stopColor="#984118"/><stop offset=".44" stopColor="#ffb375"/><stop offset="1" stopColor="#da5211"/>
        </linearGradient>
        <radialGradient id="earcup" cx=".32" cy=".23" r=".8">
          <stop stopColor="#ffcf98"/><stop offset=".63" stopColor="#ff883b"/><stop offset="1" stopColor="#c8490b"/>
        </radialGradient>
      </defs>
      <rect x="14" y="39" width="212" height="26" rx="13" fill="#f2f2f2"/>
      <LockKeyhole x="70" y="46" size={12}/>
      <text x="86" y="56" fontSize="12">aura.audio</text>
      <Menu x="16" y="81" size={19}/>
      <text x="120" y="98" fontWeight="800" textAnchor="middle" fontSize="24" letterSpacing="-1">aura.</text>
      <ShoppingBag x="202" y="80" size={20}/>
      <rect x="12" y="113" width="216" height="183" rx="14" fill="#fff0e3"/>
      <ellipse cx="138" cy="276" rx="58" ry="5" fill="#8b3c15" opacity=".12"/>
      <g transform="rotate(-20 132 205)">
        <path d="M81 227V193a53 53 0 0 1 106 0v34" stroke="#813917" strokeWidth="17" fill="none"/>
        <path d="M81 225V190a53 53 0 0 1 106 0v35" stroke="url(#headband)" strokeWidth="15" fill="none"/>
        <path d="M80 181a55 55 0 0 1 94-28" stroke="#ffd3a8" strokeWidth="2" fill="none"/>
        {[0,1].map(i => (
          <g key={i} transform={i ? 'translate(268 0) scale(-1 1)' : undefined}>
            <rect x="83" y="201" width="27" height="65" rx="13" fill="#a33a10"/>
            <rect x="88" y="201" width="22" height="62" rx="11" fill="url(#headband)"/>
            <rect x="64" y="202" width="32" height="60" rx="16" fill="url(#earcup)"/>
            <ellipse cx="74" cy="231" rx="10" ry="24" fill="url(#earcup)" stroke="#ffb570"/>
          </g>
        ))}
      </g>
      <text x="222" y="325" fontSize="21" textAnchor="end" fontWeight="800">Studio One</text>
      <text x="222" y="349" fontSize="14" textAnchor="end">Wireless · $249</text>
      {['#1e293b','#e8d6bd','#ff7622'].map((color,i) =>
        <circle key={color} cx={154+i*28} cy="378" r="10" fill={color} />)}
      <g className="device-foot">
        <rect x="15" y="404" width="210" height="37" rx="18" fill="#18283d"/>
        <text x="149" y="428" fontSize="15" fontWeight="700" textAnchor="middle" fill="#fff">Add to bag</text>
        <ShoppingBag x="191" y="414" size={16} color="white"/>
      </g>
    </Phone>
  )
}

export default function HeroPhones() {
  return (
    <div className="handsetStage" role="img" aria-label="Mobile app and web design concepts for finance, travel booking and an online audio store">
      <div className="device-spread">
        <Finance />
        <Store />
        <Travel />
      </div>
    </div>
  )
}
