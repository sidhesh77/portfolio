import type { Project } from "./profile";

function Whiteboard() {
  return (
    <>
      <defs>
        <pattern id="dot" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1" fill="#a797d9" opacity=".65" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#dot)" />
      <g transform="rotate(-7 190 120)" className="lift">
        <rect x="84" y="54" width="222" height="134" rx="12" fill="#fffeff" stroke="#d2caf3" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5">
          <path d="M132 131q59-13 122 2M155 143q28-8 62-5" stroke="#ff8652" />
          <path d="M123 84l-9-10m19 6-1-12m-14 27-13-2" stroke="#9160fb" />
          <path d="M259 152q-5 27 12 12t15-10" stroke="#9868fa" />
        </g>
        <text x="195" y="122" textAnchor="middle" fontFamily="Caveat" fontSize="39" fontWeight="600" fill="#221b3d">CanvasSync</text>
      </g>
      <g className="pointer" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round">
        <path d="M282 59l-41 15 15 6 6 16z" fill="#fa6c33" transform="rotate(-7 262 76)" />
        <path d="M103 128l12 43 8-17 18-5z" fill="#7545ee"/>
      </g>
      <g fill="#fff" fontSize="12" fontWeight="600">
        <rect x="280" y="33" width="62" height="24" rx="8" fill="#fa6c33"/>
        <text x="311" y="49" textAnchor="middle">Alex</text>
        <rect x="56" y="171" width="56" height="24" rx="8" fill="#7545ee"/>
        <text x="84" y="187" textAnchor="middle">You</text>
      </g>
    </>
  );
}

function Envelope() {
  return (
    <>
      <defs>
        <linearGradient id="back" x2=".25" y2="1">
          <stop stopColor="#ff9358"/><stop offset="1" stopColor="#d83c05"/>
        </linearGradient>
        <linearGradient id="sides" x2=".5" y2="1">
          <stop stopColor="#ffbf85"/><stop offset="1" stopColor="#ff6a22"/>
        </linearGradient>
        <linearGradient id="flap" x2=".12" y2="1">
          <stop stopColor="#ffa770"/><stop offset="1" stopColor="#ff6620"/>
        </linearGradient>
        <linearGradient id="paper" x2="0" y2="1">
          <stop stopColor="white"/><stop offset="1" stopColor="#ffddc2"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="#ff9950" strokeWidth="2" strokeDasharray="5 6" strokeLinecap="round">
        <path d="M-10 167Q58 153 68 116C79 58 5 127 110 139M275 114Q353 119 353 80C353 52 308 76 339 87Q372 100 420 49" />
      </g>
      <g transform="rotate(-10 200 124)" className="lift">
        <path d="M118 104q0-7 7-11l66-50q9-7 18 0l66 50q7 4 7 11v84q0 12-12 12H130q-12 0-12-12z" fill="url(#back)" />
        <g className="letter">
          <rect x="133" y="61" width="134" height="119" rx="9" fill="url(#paper)" stroke="white"/>
          <text x="200" y="126" textAnchor="middle" fontWeight="680" fontSize="56" fill="#ff6924">@</text>
        </g>
        <path d="M118 99l82 55 82-55v90q0 11-11 11H129q-11 0-11-11z" fill="url(#sides)"/>
        <path d="M119 193l73-54q8-5 16 0l73 54q-2 7-11 7H130q-9 0-11-7" fill="url(#flap)" stroke="#ffb077" strokeWidth="1" />
      </g>
      <path d="M299 44q2 15 15 17-13 2-15 16-2-14-15-16 13-2 15-17M99 164q2 10 11 11-9 1-11 11-1-10-10-11 9-1 10-11" fill="#ff873d"/>
    </>
  );
}

function Network() {
  return (
    <>
      <defs>
        <radialGradient id="ocean" cx=".35" cy=".27" r=".73">
          <stop stopColor="#cfe9ff"/><stop offset=".7" stopColor="#7ab8ff"/><stop offset="1" stopColor="#4d90f8"/>
        </radialGradient>
        <pattern id="network" patternUnits="userSpaceOnUse" width="24" height="24">
          <path d="M24 0H0v24" fill="none" stroke="#a7ccf7"/>
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#network)"/>
      <g transform="rotate(18 200 120)" stroke="#2f71dc" strokeWidth="1.25" fill="none" className="lift">
        <circle cx="200" cy="120" r="83" fill="url(#ocean)" />
        {[22,42,60,74].map(r => <ellipse key={r} cx="200" cy="120" rx={r} ry="83"/>)}
        <path d="M200 37v166m-83-83h166M120 98h160m-160 44h160M128 78h144m-144 84h144M142 61h116m-116 118h116M161 47h78m-78 146h78" />
      </g>
      <g fill="none" stroke="#174caf" strokeWidth="1.8">
        <path strokeDasharray="4 4" d="M117 129C38 198 166 180 243 139S349 40 274 76" />
        <circle cx="122" cy="172" r="5" fill="white"/><circle cx="292" cy="105" r="5" fill="white"/>
      </g>
      <g fontFamily="Geist Mono Variable" fontSize="13" fontWeight="500" textAnchor="middle" className="pointer">
        <rect x="58" y="63" width="93" height="32" rx="8" fill="#fff"/>
        <text x="104.5" y="84" fill="#184288">example.com</text>
        <rect x="236" y="151" width="105" height="32" rx="8" fill="#17469b"/>
        <text x="288" y="172" fill="#fff">192.0.2.1</text>
      </g>
    </>
  );
}

export function Art({ id }: { id: Project["id"] }) {
  return (
    <svg viewBox="0 0 400 240" className={"art " + id} aria-hidden="true">
      {id === "canvas" ? <Whiteboard /> : id === "email" ? <Envelope /> : <Network />}
    </svg>
  );
}
