import { useState } from "react";

const NAV_LINKS = ["Products", "Clinical Solutions", "Research", "Support", "About"];

const PRODUCTS = [
  {
    id: 1,
    name: "SunTech CT40",
    category: "Continuous Monitoring",
    badge: "OR / ICU",
    badgeColor: "#1355A0",
    description:
      "Designed for the most demanding clinical environments. Delivers accurate, continuous BP monitoring throughout surgical procedures and intensive care.",
    specs: ["Non-invasive continuous BP", "Compatible with major OR monitors", "Automated artifact rejection"],
    img: "https://eo-medical.com/wp-content/uploads/2019/02/SunTech-CT40.jpg",
    color: "#EBF2FC",
  },
  {
    id: 2,
    name: "Oscar 2",
    category: "Ambulatory Monitoring",
    badge: "24-hr ABPM",
    badgeColor: "#0F6E56",
    description:
      "The gold standard in ambulatory blood pressure monitoring. Worn throughout a patient's daily routine for a complete 24-hour BP profile.",
    specs: ["SphygmoCor PWA integration", "Patient activity log", "Quiet night-time mode"],
    img: null,
    icon: "❤️",
    color: "#E1F5EE",
  },
  {
    id: 3,
    name: "Tango M2",
    category: "Exercise Stress Testing",
    badge: "Stress Test",
    badgeColor: "#854F0B",
    description:
      "The only automated BP monitor validated for use during exercise stress testing. Accurate readings even at peak exertion.",
    specs: ["Validated per BHS/ESH standards", "Works with all major stress systems", "Motion-tolerant algorithm"],
    img: null,
    icon: "📈",
    color: "#FAEEDA",
  },
];

const STATS = [
  { value: "40+", label: "Years of innovation" },
  { value: "150+", label: "Countries served" },
  { value: "99.4%", label: "Clinical accuracy rate" },
  { value: "1M+", label: "Devices in the field" },
];

const SOLUTIONS = [
  {
    icon: "🏥",
    title: "Hospital & Surgical",
    desc: "Perioperative BP monitoring built for OR, ICU, and recovery environments.",
  },
  {
    icon: "🚶",
    title: "Ambulatory & Remote",
    desc: "24-hour ABPM that fits patients' lives and feeds data directly to your EHR.",
  },
  {
    icon: "🏃",
    title: "Cardiology & Stress",
    desc: "Exercise-tolerant BP systems validated for cardiology stress labs.",
  },
  {
    icon: "🔬",
    title: "Clinical Research",
    desc: "Regulatory-grade BP endpoints trusted in FDA-reviewed cardiovascular trials.",
  },
];

export default function SuntechHome() {
  const [activeProduct, setActiveProduct] = useState(0);
  const product = PRODUCTS[activeProduct];

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#F8F9FB", minHeight: "100vh", color: "#1a1a2e" }}>

      {/* Nav */}
      <nav style={{ background: "#fff", borderBottom: "1px solid #E8EAF0", position: "sticky", top: 0, zIndex: 100, padding: "0 48px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: "#1355A0", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontSize: 16 }}>♥</span>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1355A0", letterSpacing: "-0.01em" }}>SunTech Medical</div>
            <div style={{ fontSize: 10, color: "#888", textTransform: "uppercase", letterSpacing: "0.08em" }}>Blood Pressure Excellence</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" style={{ fontSize: 13, color: "#555", textDecoration: "none", fontWeight: 450 }}
              onMouseEnter={e => e.target.style.color = "#1355A0"}
              onMouseLeave={e => e.target.style.color = "#555"}>{l}</a>
          ))}
        </div>
        <button style={{ background: "#1355A0", color: "#fff", border: "none", borderRadius: 8, padding: "8px 20px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
          Contact Sales
        </button>
      </nav>

      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg, #0d2d5e 0%, #1355A0 60%, #1a6fc4 100%)", color: "#fff", padding: "80px 48px 72px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
        <div style={{ maxWidth: 560 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 20 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#7EE8A2", display: "inline-block" }}></span>
            Clinical-grade technology since 1984
          </div>
          <h1 style={{ fontSize: 44, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.025em", margin: "0 0 20px" }}>
            Precision blood pressure.<br />
            <span style={{ color: "#93C5FD" }}>Every reading matters.</span>
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.75)", margin: "0 0 32px", maxWidth: 460 }}>
            Headquartered in North Carolina's Research Triangle, SunTech Medical has spent over four decades developing the world's most accurate and reliable blood pressure monitoring technology.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ background: "#fff", color: "#1355A0", border: "none", borderRadius: 8, padding: "12px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              Explore Products
            </button>
            <button style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 8, padding: "12px 28px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
              Clinical Evidence →
            </button>
          </div>
        </div>

        {/* Hero stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, flexShrink: 0 }}>
          {STATS.map((s) => (
            <div key={s.label} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "20px 22px", minWidth: 140 }}>
              <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section style={{ padding: "64px 48px" }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1355A0", marginBottom: 8 }}>Our Products</div>
          <h2 style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em", margin: 0 }}>Built for every clinical setting</h2>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
          {PRODUCTS.map((p, i) => (
            <button key={p.id} onClick={() => setActiveProduct(i)}
              style={{ padding: "8px 20px", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", border: "1px solid", transition: "all 0.15s",
                background: activeProduct === i ? "#1355A0" : "#fff",
                color: activeProduct === i ? "#fff" : "#555",
                borderColor: activeProduct === i ? "#1355A0" : "#E2E5EC" }}>
              {p.name}
            </button>
          ))}
        </div>

        {/* Product card */}
        <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #E8EAF0", overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          {/* Image side */}
          <div style={{ background: product.color, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 340, position: "relative", overflow: "hidden" }}>
            {product.img ? (
              <img src={product.img} alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
                onError={e => { e.target.style.display = "none"; }} />
            ) : (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 80, marginBottom: 12 }}>{product.icon}</div>
                <div style={{ fontSize: 13, color: "#666", fontWeight: 500 }}>{product.name}</div>
              </div>
            )}
            <div style={{ position: "absolute", top: 16, left: 16, background: product.badgeColor, color: "#fff", fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 6, letterSpacing: "0.04em", textTransform: "uppercase" }}>
              {product.badge}
            </div>
          </div>

          {/* Info side */}
          <div style={{ padding: "40px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.09em", color: "#888", marginBottom: 8 }}>{product.category}</div>
            <h3 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 14px" }}>{product.name}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: "#555", margin: "0 0 28px" }}>{product.description}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
              {product.specs.map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "#333" }}>
                  <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#EBF2FC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#1355A0", fontSize: 10, fontWeight: 700 }}>✓</span>
                  </div>
                  {s}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ background: "#1355A0", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
                Product details
              </button>
              <button style={{ background: "transparent", color: "#1355A0", border: "1px solid #1355A0", borderRadius: 8, padding: "10px 22px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
                Request a demo
              </button>
            </div>
          </div>
        </div>

        {/* Mini product grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 14 }}>
          {PRODUCTS.map((p, i) => (
            <div key={p.id} onClick={() => setActiveProduct(i)}
              style={{ background: "#fff", border: `1px solid ${activeProduct === i ? "#1355A0" : "#E8EAF0"}`, borderRadius: 12, padding: "16px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "border-color 0.15s" }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                {p.img ? "🩺" : p.icon}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: activeProduct === i ? "#1355A0" : "#1a1a2e" }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{p.category}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical Solutions */}
      <section style={{ background: "#fff", padding: "64px 48px", borderTop: "1px solid #E8EAF0", borderBottom: "1px solid #E8EAF0" }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1355A0", marginBottom: 8 }}>Clinical Solutions</div>
          <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.02em", margin: 0 }}>Wherever care is delivered</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
          {SOLUTIONS.map((s) => (
            <div key={s.title} style={{ padding: "24px 20px", border: "1px solid #E8EAF0", borderRadius: 12, background: "#F8F9FB", cursor: "pointer", transition: "box-shadow 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(19,85,160,0.08)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: "#666", lineHeight: 1.65 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust bar */}
      <section style={{ padding: "48px 48px", textAlign: "center" }}>
        <div style={{ fontSize: 12, color: "#999", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Trusted in clinical research and patient care worldwide</div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 40, flexWrap: "wrap" }}>
          {["FDA Cleared", "CE Marked", "ESH Validated", "BHS Protocol", "AAMI SP10"].map((t) => (
            <div key={t} style={{ fontSize: 13, fontWeight: 600, color: "#555", padding: "8px 18px", border: "1px solid #E2E5EC", borderRadius: 8, background: "#fff" }}>{t}</div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#0d2d5e", color: "#fff", padding: "56px 48px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 32 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Ready to improve patient outcomes?</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", margin: 0 }}>Talk to a clinical specialist about the right solution for your setting.</p>
        </div>
        <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
          <button style={{ background: "#fff", color: "#1355A0", border: "none", borderRadius: 8, padding: "12px 28px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
            Request a demo
          </button>
          <button style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 8, padding: "12px 28px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
            Download brochure
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#0a1f3d", color: "rgba(255,255,255,0.45)", padding: "24px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
        <span>© 2026 SunTech Medical, Inc. — Research Triangle, NC</span>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Compliance", "Contact"].map(l => (
            <a key={l} href="#" style={{ color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </footer>
    </div>
  );

}
