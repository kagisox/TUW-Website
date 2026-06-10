// reform-concept-a.jsx — "The Reform Landscape": domains (what) over actors (who)

function ActorCard({ a, iconBg, iconColor, light }) {
  return (
    <div className="rl-actor">
      <div className="ic-wrap" style={{ background: iconBg, color: iconColor }}>
        <Icon name={a.icon} size={24} />
      </div>
      <div>
        <h4 style={{ color: light ? "var(--parchment)" : "var(--ink)" }}>{a.name}</h4>
        <p>{a.desc}</p>
      </div>
    </div>
  );
}

function ConceptA() {
  return (
    <div className="rl">
      <div className="rl-keyline" />
      <div className="rl-pad" style={{ paddingBottom: 34 }}>
        {/* header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40 }}>
          <div>
            <p className="rl-eyebrow">Civic education · The reform landscape</p>
            <h1 className="rl-h1">Democracy reform isn&rsquo;t one fight. It&rsquo;s a whole <em>landscape</em>.</h1>
            <p className="rl-lede">Hundreds of efforts, organized by the part of the system they target &mdash; and held up by the people they serve.</p>
          </div>
          <div className="rl-key" style={{ flexDirection: "column", alignItems: "flex-start", gap: 12, flex: "none" }}>
            <div className="rl-key-item" style={{ fontWeight: 800, color: "var(--ink)", textTransform: "uppercase", letterSpacing: "0.1em", fontSize: 12 }}>How to read this</div>
            <div className="rl-key-item"><Pips n={3} color="var(--navy-700)" /> Where it works: local → national</div>
            <div className="rl-key-item"><span className="rl-swatch" style={{ background: "var(--brick-600)" }} /> Each column = a part of the system</div>
          </div>
        </div>

        <hr className="rl-rule" style={{ margin: "26px 0 22px" }} />

        {/* DOMAINS row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, alignItems: "start" }}>
          {DOMAINS.map(d => (
            <div key={d.id} className="rl-stack" style={{ gap: 10 }}>
              <div className="rl-col-head" style={{ background: d.color }}>
                <span className="ic"><Icon name={d.icon} size={30} color="var(--paper-white)" /></span>
                <h3>{d.name}</h3>
                <p>{d.q}</p>
              </div>
              {d.reforms.map(([name, lvl], i) => (
                <div key={i} className="rl-chip" style={{ "--col": d.color }}>
                  <span>{name}</span>
                  <Pips n={lvl} color={d.color} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* FLOW band */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: 20, margin: "24px 0 22px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "flex-end" }}>
            <span style={{ color: "var(--brick-600)", fontWeight: 800, fontSize: 13.5, letterSpacing: "0.02em", textAlign: "right" }}>
              Citizens push up energy, legitimacy &amp; a mandate
            </span>
            <Icon name="arrow-up-right" size={20} color="var(--brick-600)" style={{ transform: "rotate(-45deg)" }} />
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 13, letterSpacing: "0.18em", color: "var(--ink-faint)", whiteSpace: "nowrap", padding: "0 6px" }}>
            ★ INFLUENCE FLOWS BOTH WAYS ★
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon name="arrow-up-right" size={20} color="var(--navy-700)" style={{ transform: "rotate(135deg)" }} />
            <span style={{ color: "var(--navy-700)", fontWeight: 800, fontSize: 13.5, letterSpacing: "0.02em" }}>
              Specialists send down knowledge, funding &amp; model reforms
            </span>
          </div>
        </div>

        {/* ACTORS — the foundation */}
        <div className="rl-stack" style={{ gap: 12 }}>
          <div className="rl-band rl-band--spec">
            <p className="rl-band-label" style={{ color: "var(--cream)" }}>
              <Icon name="brain-fill" size={18} color="var(--cream)" /> The specialists &mdash; the expert ecosystem
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
              {SPECIALISTS.map((a, i) => <ActorCard key={i} a={a} iconBg="rgba(249,226,169,0.14)" iconColor="var(--cream)" light />)}
            </div>
          </div>

          <div className="rl-band rl-band--nav">
            <p className="rl-band-label" style={{ color: "var(--brick-700)" }}>
              <Icon name="handshake-fill" size={18} color="var(--brick-600)" /> The navigators &mdash; who connect the two
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
              {NAVIGATORS.map((a, i) => <ActorCard key={i} a={a} iconBg="var(--brick-600)" iconColor="var(--paper-white)" />)}
            </div>
          </div>

          <div className="rl-band rl-band--cit" style={{ boxShadow: "0 10px 0 -2px rgba(13,35,48,0.12), 0 16px 30px rgba(9,50,76,0.10)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, marginBottom: 12 }}>
              <p className="rl-band-label" style={{ color: "var(--navy-800)", margin: 0 }}>
                <Icon name="flag-fill" size={18} color="var(--navy-800)" /> The foundation &mdash; you, the citizens. Nothing stands without it.
              </p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "var(--brick-600)", color: "var(--paper-white)", fontWeight: 800, fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", padding: "6px 12px", borderRadius: 999, flex: "none" }}>
                <Icon name="star-fill" size={13} color="var(--paper-white)" /> You are here
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 22 }}>
              {CITIZENS.map((a, i) => <ActorCard key={i} a={a} iconBg="var(--navy-700)" iconColor="var(--cream)" />)}
            </div>
          </div>
        </div>

        <p className="rl-foot" style={{ marginTop: 22 }}>
          The point isn&rsquo;t to back one reform. It&rsquo;s to see the whole field &mdash; and to notice that <b>you are part of it.</b>
        </p>
      </div>
    </div>
  );
}

window.ConceptA = ConceptA;
