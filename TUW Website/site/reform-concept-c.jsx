// reform-concept-c.jsx — "The Parthenon, under construction": columns = domains, citizens = foundation

function Column({ d }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch", minWidth: 0 }}>
      {/* capital */}
      <div style={{ height: 16, background: "var(--stone-200)", borderRadius: "4px 4px 0 0", margin: "0 -6px", boxShadow: "inset 0 -2px 0 rgba(13,35,48,0.08)" }} />
      {/* shaft = reform blocks */}
      <div style={{ display: "flex", flexDirection: "column", gap: 5, padding: "8px 6px", background: "linear-gradient(90deg, rgba(13,35,48,0.06), transparent 12%, transparent 88%, rgba(13,35,48,0.08))" }}>
        {d.reforms.map(([name], i) => (
          <div key={i} style={{
            background: "var(--paper-white)", border: "1px solid var(--border)", borderTop: `3px solid ${d.color}`,
            borderRadius: 3, padding: "9px 8px", textAlign: "center", fontSize: 12.5, fontWeight: 700,
            color: "var(--ink)", lineHeight: 1.2, boxShadow: "0 1px 1px rgba(9,50,76,0.05)",
          }}>{name}</div>
        ))}
      </div>
      {/* base / domain header */}
      <div style={{ background: d.color, color: "var(--paper-white)", padding: "12px 8px 13px", borderRadius: "0 0 4px 4px", margin: "0 -6px", textAlign: "center", boxShadow: "0 6px 14px rgba(9,50,76,0.12)" }}>
        <Icon name={d.icon} size={26} color="var(--paper-white)" />
        <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: "-0.01em", marginTop: 2 }}>{d.name}</div>
        <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 11.5, opacity: 0.92, lineHeight: 1.2, marginTop: 1 }}>{d.q}</div>
      </div>
    </div>
  );
}

function ConceptC() {
  const ROLES = [
    { icon: "magnifying-glass", t: "Researchers", s: "design the blocks" },
    { icon: "megaphone-fill", t: "Advocates", s: "raise the columns" },
    { icon: "bank-fill", t: "Funders & institutions", s: "supply the stone" },
    { icon: "handshake-fill", t: "Navigators", s: "help citizens build" },
  ];
  return (
    <div className="rl">
      <div className="rl-keyline" />
      <div className="rl-pad" style={{ paddingBottom: 18 }}>
        <p className="rl-eyebrow">Civic education · The reform landscape</p>
        <h1 className="rl-h1">One structure, <em>many hands</em>.</h1>
        <p className="rl-lede" style={{ maxWidth: "66ch" }}>
          Picture the reform landscape as a temple still being built. Each column is a part of the system; the blocks
          are the reforms that raise it. It all rests on one foundation &mdash; the citizens.
        </p>
      </div>

      <div style={{ padding: "0 60px 52px" }}>
        {/* PEDIMENT */}
        <div style={{ position: "relative", height: 132, margin: "0 auto", width: "86%" }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "var(--parchment)", border: "3px solid var(--ink)",
            clipPath: "polygon(50% 0, 100% 100%, 0 100%)", display: "grid", placeItems: "end center",
          }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 30, letterSpacing: "0.1em", color: "var(--ink)" }}>DEMOCRACY</div>
            <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 15, color: "var(--ink-soft)" }}>of, by, and for the people</div>
          </div>
        </div>
        {/* ENTABLATURE */}
        <div style={{ background: "var(--navy-900)", color: "var(--cream)", textAlign: "center", padding: "9px 0", margin: "0 auto", width: "94%", letterSpacing: "0.16em", fontFamily: "var(--font-display)", fontSize: 13, borderRadius: 2 }}>
          ★ THE GOAL EVERY REFORM SERVES ★
        </div>

        {/* COLUMNS + left level axis */}
        <div style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: 10, marginTop: 6 }}>
          <div style={{ position: "relative", borderRight: "2px dashed var(--border)", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", padding: "10px 0 70px" }}>
            <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: 10.5, fontWeight: 800, letterSpacing: "0.14em", color: "var(--ink-faint)" }}>NATIONAL</span>
            <span style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: 10.5, fontWeight: 800, letterSpacing: "0.14em", color: "var(--ink-faint)" }}>LOCAL</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 18 }}>
            {DOMAINS.map(d => <Column key={d.id} d={d} />)}
          </div>
        </div>

        {/* STYLOBATE — the steps / foundation = citizens */}
        <div style={{ marginTop: 4 }}>
          <div style={{ height: 14, background: "var(--stone-300)", margin: "0 2%", borderRadius: 1 }} />
          <div style={{ height: 16, background: "var(--stone-200)", margin: "0 0", borderRadius: 1 }} />
          <div style={{
            background: "var(--steel-400)", color: "var(--navy-950)", padding: "16px 24px", marginTop: 0,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 16, borderRadius: "0 0 4px 4px",
            boxShadow: "0 10px 24px rgba(9,50,76,0.16)",
          }}>
            <Icon name="users-three-fill" size={30} color="var(--navy-950)" />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 19, letterSpacing: "0.08em", color: "var(--navy-950)" }}>CITIZENS &amp; NEIGHBORS</div>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy-900)" }}>the foundation &mdash; remove it and everything above falls</div>
            </div>
            <Icon name="flag-fill" size={28} color="var(--navy-950)" />
          </div>
        </div>

        {/* WHO BUILDS IT */}
        <div style={{ marginTop: 20, background: "var(--navy-900)", borderRadius: 10, padding: "16px 22px" }}>
          <p className="rl-band-label" style={{ color: "var(--cream)", marginBottom: 12 }}>
            <Icon name="brain-fill" size={18} color="var(--cream)" /> Who builds and tends it
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
            {ROLES.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 9, background: i === 3 ? "var(--brick-600)" : "rgba(249,226,169,0.14)", display: "grid", placeItems: "center", flex: "none" }}>
                  <Icon name={r.icon} size={23} color={i === 3 ? "var(--paper-white)" : "var(--cream)"} />
                </div>
                <div>
                  <div style={{ color: "var(--parchment)", fontWeight: 800, fontSize: 14.5 }}>{r.t}</div>
                  <div style={{ color: "var(--steel-300)", fontSize: 12, fontFamily: "var(--font-serif)", fontStyle: "italic" }}>{r.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="rl-foot" style={{ marginTop: 16 }}>
          Navigators are the ones who hand you a trowel. <b>The temple is never finished &mdash; that&rsquo;s the work.</b>
        </p>
      </div>
    </div>
  );
}

window.ConceptC = ConceptC;
