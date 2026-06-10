// reform-concept-b.jsx — "Citizen at the Center": concentric actor rings, domains as spokes

function ConceptB() {
  const W = 1320, Hd = 1140;          // diagram container
  const cx = W / 2, cy = 560;          // circle center
  const r0 = 110, r1 = 222, r2 = 326, r3 = 442; // core, grassroots, navigators, specialists
  const rLabel = 500;
  const deg2rad = d => (d * Math.PI) / 180;
  const pt = (a, r) => [cx + r * Math.cos(deg2rad(a)), cy + r * Math.sin(deg2rad(a))];

  const centers = DOMAINS.map((d, k) => ({ d, a: -90 + 72 * k }));
  const boundaries = [0,1,2,3,4].map(k => -54 + 72 * k);

  const rings = [
    { r: (r0 + r1) / 2, t: "GRASSROOTS", s: "community groups", col: "var(--navy-800)" },
    { r: (r1 + r2) / 2, t: "NAVIGATORS", s: "civic educators", col: "var(--brick-700)" },
    { r: (r2 + r3) / 2, t: "SPECIALISTS", s: "experts · advocates · funders", col: "var(--cream)" },
  ];

  return (
    <div className="rl">
      <div className="rl-keyline" />
      <div className="rl-pad" style={{ paddingBottom: 18 }}>
        <p className="rl-eyebrow">Civic education · The reform landscape</p>
        <h1 className="rl-h1">Put the <em>citizen</em> at the center.</h1>
        <p className="rl-lede" style={{ maxWidth: "66ch" }}>
          The same landscape, seen as a system of orbits. You are the core; every other actor exists to serve the
          circle around you. The five reform domains cut across <em>all</em> of them.
        </p>
      </div>

      <div style={{ position: "relative", width: W, height: Hd, margin: "0 auto" }}>
        <svg width={W} height={Hd} viewBox={`0 0 ${W} ${Hd}`} style={{ position: "absolute", inset: 0 }}>
          <circle cx={cx} cy={cy} r={r3} fill="#09324c" />
          <circle cx={cx} cy={cy} r={r2} fill="#f9e2a9" />
          <circle cx={cx} cy={cy} r={r2} fill="none" stroke="#cb1e27" strokeWidth="4" />
          <circle cx={cx} cy={cy} r={r1} fill="#cdd8db" />
          <circle cx={cx} cy={cy} r={r0} fill="#15506f" />
          <circle cx={cx} cy={cy} r={r0} fill="none" stroke="#f9e2a9" strokeWidth="3" />

          {boundaries.map((a, i) => {
            const [x1, y1] = pt(a, r0 + 2);
            const [x2, y2] = pt(a, r3);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fbf3dd" strokeWidth="2.5" strokeOpacity="0.5" />;
          })}
          {centers.map(({ a }, i) => {
            const [x1, y1] = pt(a, r3);
            const [x2, y2] = pt(a, r3 + 14);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={DOMAINS[i].color} strokeWidth="5" />;
          })}

          {/* flow arrows along top axis */}
          <path d={`M ${cx-17} ${cy-r2+26} L ${cx-17} ${cy-r0-20}`} stroke="#cb1e27" strokeWidth="3.5" fill="none" strokeLinecap="round" markerEnd="url(#inArrow)" />
          <path d={`M ${cx+17} ${cy-r0-20} L ${cx+17} ${cy-r2+26}`} stroke="#c98a1e" strokeWidth="3.5" fill="none" strokeLinecap="round" markerEnd="url(#outArrow)" />
          <defs>
            <marker id="inArrow" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M1,1 L8,4.5 L1,8 Z" fill="#cb1e27" /></marker>
            <marker id="outArrow" markerWidth="9" markerHeight="9" refX="4.5" refY="4.5" orient="auto"><path d="M1,1 L8,4.5 L1,8 Z" fill="#c98a1e" /></marker>
          </defs>
        </svg>

        {/* center label */}
        <div style={{ position: "absolute", left: cx, top: cy, transform: "translate(-50%,-50%)", textAlign: "center", width: r0 * 1.7 }}>
          <Icon name="users-three-fill" size={42} color="var(--cream)" />
          <div style={{ fontFamily: "var(--font-display)", color: "var(--cream)", fontWeight: 700, letterSpacing: "0.08em", fontSize: 21, marginTop: 4 }}>CITIZENS</div>
          <div style={{ color: "var(--steel-200)", fontSize: 12, fontWeight: 600, lineHeight: 1.25, marginTop: 2 }}>vote · learn · show up</div>
        </div>

        {/* ring labels along bottom axis */}
        {rings.map((b, i) => {
          const [x, y] = pt(90, b.r);
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", textAlign: "center", width: 210 }}>
              <div style={{ fontWeight: 800, fontSize: 13, letterSpacing: "0.12em", color: b.col }}>{b.t}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: b.col, opacity: 0.82 }}>{b.s}</div>
            </div>
          );
        })}

        {/* domain chips at rim */}
        {centers.map(({ d, a }, i) => {
          const [x, y] = pt(a, rLabel);
          return (
            <div key={i} style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", width: 168, textAlign: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: 11, background: d.color, display: "grid", placeItems: "center", margin: "0 auto 6px", boxShadow: "0 6px 14px rgba(9,50,76,0.18)" }}>
                <Icon name={d.icon} size={27} color="var(--paper-white)" />
              </div>
              <div style={{ fontWeight: 800, fontSize: 16, color: "var(--ink)", letterSpacing: "-0.01em" }}>{d.name}</div>
              <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 13, color: "var(--ink-soft)", lineHeight: 1.25 }}>{d.q}</div>
            </div>
          );
        })}
      </div>

      <div className="rl-pad" style={{ paddingTop: 0, paddingBottom: 34 }}>
        <div className="rl-flow" style={{ justifyContent: "center", gap: 32 }}>
          <span className="up">▲ inward — citizens send legitimacy &amp; a mandate</span>
          <span className="down">▼ outward — specialists return knowledge &amp; resources</span>
        </div>
      </div>
    </div>
  );
}

window.ConceptB = ConceptB;
