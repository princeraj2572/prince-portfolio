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

/** A question, an answer with two citations, and the two sources. */
export function AnswerArt() {
  const cite = (x: number, y: number, n: number) => (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r="6" fill="#8d3a72" />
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
      <rect x="276" y="226" width="106" height="40" rx="20" fill="#8d3a72" />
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
