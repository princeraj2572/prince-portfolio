// Illustrations only. The values below are made up, not real people's data.

// [field, on the page, sent to the AI]. The tokens match the extension's own names.
const fields = [
  ["Email", "asha@example.com", "[EMAIL]"],
  ["Phone", "00000 00000", "[PHONE]"],
  ["Aadhaar", "0000 1111 2222", "[AADHAAR_LIKE_ID]"],
  ["Card", "4111 1111 1111 1111", "[CREDIT_CARD]"],
  ["Password", "notebook-42", "[PASSWORD]"],
  ["Order", "2 notebooks", "2 notebooks"],
  ["Delivery", "Friday", "Friday"],
] as const;

export function RedactArt() {
  return (
    <div className="redact">
      <div><span>Field</span><span>On the page</span><span>Sent to the AI</span></div>
      {fields.map(([field, value, sent]) => (
        <div key={field} data-hit={value !== sent}>
          <span>{field}</span>
          <span><i>{value}</i></span>
          <span><b>{sent}</b></span>
        </div>
      ))}
    </div>
  );
}

export function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="window">
      <div className="window-bar">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}

// Sheets of paper behind the landing area, back to front.
const waves = ["#f6d9e6", "#e8b0cd", "#cb80ad", "#9f5689", "#6b3a63", "#3f2247"].map((color, i) => {
  const y = (x: number) => 690 + i * 74 - ((x - 560) / 880) ** 2 * (560 - i * 22) + 18 * Math.sin(x / 150 + i * 1.1);
  const between = (x: number) => `${x} ${((y(x - 24) + y(x + 24)) / 2).toFixed(1)}`;
  // Curves that meet halfway between points, so the edge has no corners.
  // They run past the page on every side, so moving a wave never shows where it ends.
  const edge = Array.from({ length: 33 }, (_, step) => step * 48 - 48).map((x) => `Q${x} ${y(x).toFixed(1)} ${between(x + 24)}`);
  return { color, d: `M-72 1200L${between(-72)}${edge.join("")}V1200Z` };
});

export function WavesBackdrop() {
  return waves.map(({ color, d }, i) => (
    // One svg per wave, so each moves without being redrawn. Stretched, not cropped, to stay below the name on phones.
    <svg key={color} viewBox="0 0 1440 1133" preserveAspectRatio="none" style={{ "--i": i } as React.CSSProperties}>
      <filter id={`wave-shadow-${i}`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="-3" dy="-4" stdDeviation="9" floodColor="#3a1636" floodOpacity=".3" />
      </filter>
      <path d={d} fill={color} filter={`url(#wave-shadow-${i})`} />
    </svg>
  ));
}

export function GlassesArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <g fill="#fff" fillOpacity=".14" stroke="#fff" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="42" y="54" width="78" height="60" rx="22" />
        <rect x="144" y="54" width="78" height="60" rx="22" />
        <path d="M120 78q12-10 24 0M42 72l-16-8M222 72l16-8" fill="none" />
      </g>
      <rect x="206" y="44" width="22" height="16" rx="5" fill="#fff" />
      <circle cx="217" cy="52" r="4.5" fill="#1e2f52" />
      <g fill="#fff">
        <circle cx="81" cy="73" r="6" />
        <path d="M70 101v-8a11 11 0 0 1 22 0v8z" />
        <ellipse cx="183" cy="92" rx="17" ry="6" />
      </g>
      <g fill="none" stroke="#ffb454" strokeWidth="2.5">
        <rect x="64" y="62" width="34" height="43" rx="3" />
        <rect x="160" y="80" width="46" height="24" rx="3" />
      </g>
    </svg>
  );
}

export function RankArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      {[104, 82, 60, 36].map((score, i) => (
        <g key={score} transform={`translate(40 ${17 + i * 34})`}>
          <rect width="184" height="28" rx="9" fill="#fff" />
          <circle cx="16" cy="14" r="8" fill={i ? "#d8cfe6" : "#c4586a"} />
          <rect x="34" y="10.5" width="136" height="7" rx="3.5" fill="#efe7f1" />
          <rect x="34" y="10.5" width={score} height="7" rx="3.5" fill={i ? "#a994c4" : "#c4586a"} />
        </g>
      ))}
    </svg>
  );
}

const finders = [[0, 0], [9, 0], [0, 9]] as const;

/** An entry pass. The code is a pattern, not a real QR code. */
export function TicketArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <rect x="77" y="15" width="110" height="135" rx="12" fill="#fff" />
      <rect x="90" y="27" width="52" height="8" rx="4" fill="#5a2f5c" />
      <rect x="90" y="41" width="34" height="5" rx="2.5" fill="#d9cdd6" />
      <circle cx="169" cy="36" r="8" fill="#c4586a" />
      <path d="M85 58h94" stroke="#d9cdd6" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="77" cy="58" r="6" fill="#8b5270" />
      <circle cx="187" cy="58" r="6" fill="#bd7c80" />
      <g transform="translate(99.5 72)" fill="#3a2140">
        {Array.from({ length: 169 }, (_, i) => {
          const col = i % 13;
          const row = Math.floor(i / 13);
          const inFinder = finders.some(([x, y]) => col >= x - 1 && col < x + 5 && row >= y - 1 && row < y + 5);
          if (inFinder || (col * 7 + row * 11 + col * row) % 5 > 1) return null;
          return <rect key={i} x={col * 5} y={row * 5} width="5" height="5" />;
        })}
        {finders.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x * 5} ${y * 5})`}>
            <rect x="1.5" y="1.5" width="17" height="17" rx="3" fill="none" stroke="#3a2140" strokeWidth="3" />
            <rect x="6.5" y="6.5" width="7" height="7" rx="1" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** A question, an answer with two citations, and the two sources. */
export function AnswerArt() {
  const cite = (x: number, y: number, n: number) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r="6" fill="#4f8cff" />
      <text x={x} y={y + 3} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">{n}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <rect x="106" y="17" width="88" height="23" rx="11.5" fill="#1f2430" />
      <rect x="118" y="26" width="64" height="5" rx="2.5" fill="#7d8496" />
      <rect x="70" y="48" width="124" height="60" rx="12" fill="#fff" />
      <g fill="#e1e3ec">
        <rect x="82" y="60" width="100" height="6" rx="3" />
        <rect x="82" y="75" width="68" height="6" rx="3" />
        <rect x="82" y="90" width="52" height="6" rx="3" />
      </g>
      {cite(162, 78, 1)}
      {cite(146, 93, 2)}
      {[70, 136].map((x, i) => (
        <g key={x}>
          <rect x={x} y="116" width="58" height="32" rx="8" fill="#fff" fillOpacity=".85" />
          {cite(x + 13, 132, i + 1)}
          <rect x={x + 24} y="125" width="26" height="5" rx="2.5" fill="#d3d6e0" />
          <rect x={x + 24} y="135" width="18" height="5" rx="2.5" fill="#e1e3ec" />
        </g>
      ))}
    </svg>
  );
}

/** A podium. */
export function BoardArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      {[[56, 92, 2], [108, 62, 1], [160, 108, 3]].map(([x, y, place]) => (
        <g key={place}>
          <circle cx={x + 24} cy={y - 18} r="12" fill={place === 1 ? "#ffb454" : "#fff"} />
          <rect x={x} y={y} width="48" height="120" rx="10" fill="#fff" fillOpacity={place === 1 ? 1 : 0.82} />
          <text x={x + 24} y={y + 32} textAnchor="middle" fontSize="22" fontWeight="700" fill="#2c5a4d">{place}</text>
        </g>
      ))}
    </svg>
  );
}

const parts = [[30, 66, "#4f8cff"], [106, 66, "#ffb454"], [182, 28, "#7fb7a3"], [182, 104, "#d9666f"]] as const;

export function DiagramArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <path d="M82 83h24M158 83h12M182 45h-12v76h12" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="5 4" />
      {parts.map(([x, y, fill]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <rect width="52" height="34" rx="9" fill="#fff" />
          <circle cx="14" cy="17" r="6" fill={fill} />
          <rect x="25" y="11" width="19" height="4.5" rx="2.25" fill="#d5d5e6" />
          <rect x="25" y="19" width="13" height="4.5" rx="2.25" fill="#e6e6f0" />
        </g>
      ))}
    </svg>
  );
}

/** A price talked down over three messages. */
export function HaggleArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice" fontSize="16" fontWeight="700" textAnchor="middle">
      <rect x="48" y="22" width="84" height="34" rx="17" fill="#fff" />
      <text x="90" y="44.5" fill="#5a2f5c">$399</text>
      <rect x="132" y="65" width="84" height="34" rx="17" fill="#1f2430" />
      <text x="174" y="87.5" fill="#fff">$250</text>
      <rect x="48" y="108" width="84" height="34" rx="17" fill="#fff" />
      <text x="90" y="130.5" fill="#2f8f63">Deal</text>
    </svg>
  );
}

export function PortalArt() {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <rect x="36" y="26" width="192" height="160" rx="12" fill="#fff" />
      <path d="M48 26h32v160H36V38a12 12 0 0 1 12-12z" fill="#e8eff3" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx="58" cy={44 + i * 21} r="6" fill={i === 1 ? "#24465a" : "#b9cdd6"} />
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={92 + i * 43} y="40" width="36" height="28" rx="7" fill={["#24465a", "#f2c35b", "#7fb7a3"][i]} />
      ))}
      {[82, 104, 126, 148].map((y, i) => (
        <g key={y}>
          <rect x="92" y={y} width={[70, 58, 76, 62][i]} height="7" rx="3.5" fill="#dbe4e8" />
          <rect x="192" y={y - 2} width="22" height="11" rx="5.5" fill={i % 2 ? "#f6dfa6" : "#c5e0d4"} />
        </g>
      ))}
    </svg>
  );
}

export function PapersArt({ subject }: { subject: string }) {
  return (
    <svg viewBox="0 0 264 165" preserveAspectRatio="xMidYMid slice">
      <rect x="92" y="24" width="92" height="124" rx="9" fill="#fff" fillOpacity=".55" transform="rotate(9 138 86)" />
      <rect x="86" y="22" width="92" height="124" rx="9" fill="#fff" fillOpacity=".75" transform="rotate(-6 132 84)" />
      <rect x="86" y="22" width="92" height="124" rx="9" fill="#fff" />
      <text x="98" y="50" fontSize="20" fontWeight="700" fill="#1f2430">{subject}</text>
      {[64, 84, 104, 124].map((y, i) => (
        <g key={y}>
          <rect x="98" y={y} width="10" height="10" rx="3" fill={i < 2 ? "#4f8cff" : "#e1e3ec"} />
          {i < 2 && <path d={`m100.5 ${y + 5} 2 2 3.5-4`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
          <rect x="114" y={y + 2.5} width={[50, 42, 52, 36][i]} height="5" rx="2.5" fill="#e1e3ec" />
        </g>
      ))}
    </svg>
  );
}

/** A web page with the private parts boxed. */
export function ScanArt() {
  return (
    <svg className="scan" viewBox="0 0 400 290">
      <rect x="10" y="10" width="120" height="130" rx="14" fill="#e6e6ec" />
      <circle cx="70" cy="62" r="21" fill="#b9b9c4" />
      <path d="M30 140v-8a40 34 0 0 1 80 0v8z" fill="#b9b9c4" />
      <g fill="#e1e1e7">
        <rect x="156" y="18" width="150" height="14" rx="7" />
        <rect x="156" y="52" width="224" height="9" rx="4.5" />
        <rect x="156" y="74" width="196" height="9" rx="4.5" />
        <rect x="156" y="112" width="130" height="9" rx="4.5" fill="#c4586a" />
      </g>
      <g fill="#fff" stroke="#dcdce1" strokeWidth="2">
        <rect x="16" y="166" width="224" height="40" rx="10" />
        <rect x="16" y="226" width="224" height="40" rx="10" />
      </g>
      <g fill="#c4586a">
        {[36, 52, 68, 84, 100, 116].map((x) => <circle key={x} cx={x} cy="186" r="4.5" />)}
        {[30, 76, 122, 168].map((x) => <rect key={x} x={x} y="241" width="36" height="9" rx="4.5" />)}
      </g>
      <rect x="276" y="226" width="106" height="40" rx="20" fill="#0066cc" />
      <rect x="302" y="242" width="54" height="8" rx="4" fill="#fff" />
      <g fill="#f4a259" fillOpacity=".14" stroke="#f4a259" strokeWidth="3">
        <rect x="42" y="34" width="56" height="58" rx="5" />
        <rect x="147" y="102" width="148" height="29" rx="5" />
        <rect x="10" y="160" width="236" height="52" rx="12" />
        <rect x="10" y="220" width="236" height="52" rx="12" />
      </g>
    </svg>
  );
}

const trees = [[34, 150, 1], [58, 144, 1.2], [92, 139, 0.9], [214, 122, 0.8], [238, 110, 0.9], [462, 108, 0.8], [668, 100, 1.1], [700, 95, 1.3], [736, 92, 1]] as const;

/** A hill temple, sal trees and a waterfall, for Ranchi. */
export function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 768 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="#1d1020">
        <path d="M0 200v-50c60-14 110-12 170-6 50-34 120-76 190-78 70 2 118 42 160 66v68z" />
        <path d="M500 200v-84q8-10 40-12 60 2 110-2t118-14v112z" />
        <g transform="translate(360 68)">
          <path d="M-34 0v-16h68V0zM-15-16c0-22 6-36 15-46 9 10 15 24 15 46zM-1-80h2v20h-2zM1-80l15 5-15 5z" />
        </g>
        {trees.map(([x, y, s]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M-1.5 6v-16h3V6zM0-38c7 0 10 8 10 16S6-8 0-8s-10-6-10-14 3-16 10-16z"
          />
        ))}
      </g>
      <path d="M572 105v84M580 105v88M588 105v80M596 105v86" stroke="#f6d3cb" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
