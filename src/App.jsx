import { useState, useRef } from "react";
import { DEMO_INPUT, MOCK_RESULT, FEATURES, STEPS } from "./data";

/* ── small reusable pieces ─────────────────────────── */

function Pill({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full tracking-wide ${className}`}
    >
      {children}
    </span>
  );
}

function BulletList({ items, dotColor = "bg-blue-500" }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-sm text-gray-500 leading-relaxed">
          <span className={`mt-2 shrink-0 w-1.5 h-1.5 rounded-full ${dotColor}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ResultCard({ icon, iconBg, label, title, children, className = "" }) {
  return (
    <div
      className={`bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow duration-200 ${className}`}
    >
      <div className={`w-9 h-9 ${iconBg} rounded-xl flex items-center justify-center text-base mb-4`}>
        {icon}
      </div>
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
      {title && <p className="font-sora font-semibold text-gray-800 mb-4">{title}</p>}
      {children}
    </div>
  );
}

/* ── Navbar ─────────────────────────────────────────── */
function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-sora font-bold text-lg text-blue-600 flex items-center gap-2">
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse-dot" />
          SimpBill
        </div>
        <div className="flex items-center gap-6">
          <a href="#tool" className="text-sm text-gray-500 hover:text-blue-600 transition-colors hidden sm:block">
            Try It
          </a>
          <a href="#features" className="text-sm text-gray-500 hover:text-blue-600 transition-colors hidden sm:block">
            Features
          </a>
          <a href="#how-it-works" className="text-sm text-gray-500 hover:text-blue-600 transition-colors hidden sm:block">
            How It Works
          </a>
          <Pill className="bg-blue-50 text-blue-700">Hackathon MVP</Pill>
        </div>
      </div>
    </nav>
  );
}

/* ── Hero ────────────────────────────────────────────── */
function Hero() {
  return (
    <section
      className="relative overflow-hidden text-center py-24 px-6"
      style={{ background: "linear-gradient(180deg,#F0F7FF 0%,#FFFFFF 100%)" }}
    >
      {/* soft glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full opacity-60"
        style={{ background: "radial-gradient(ellipse,rgba(59,130,246,0.10) 0%,transparent 70%)" }}
      />

      <div className="relative max-w-3xl mx-auto">
        <Pill className="bg-blue-50 text-blue-700 mb-6">
          <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse-dot" />
          Civic AI · Open Government
        </Pill>

        <h1 className="font-sora font-bold leading-none tracking-tight mb-4"
            style={{ fontSize: "clamp(3rem,9vw,5.5rem)" }}>
          Simp<span className="text-blue-600">Bill</span>
        </h1>

        <p className="text-xl text-gray-400 font-light mb-2 tracking-tight">Bills made simple.</p>

        <p className="text-base text-gray-500 max-w-lg mx-auto mb-10 leading-relaxed font-light">
          Paste any bill, ordinance, or public notice and get a clear, neutral explanation in seconds.
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          <a
            href="#tool"
            className="inline-flex items-center gap-2 px-7 py-3 bg-blue-600 text-white rounded-xl font-sora font-semibold text-sm hover:bg-blue-800 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200"
          >
            ✦ Try Demo
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-7 py-3 border border-gray-200 text-gray-700 rounded-xl font-sora font-semibold text-sm hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
          >
            How It Works →
          </a>
        </div>

        <div className="flex justify-center gap-12 mt-16 pt-10 border-t border-gray-100 flex-wrap">
          {[
            { num: "10K+", lbl: "Bills Simplified" },
            { num: "8th", lbl: "Grade Reading Level" },
            { num: "50+", lbl: "Languages Ready" },
            { num: "100%", lbl: "Neutral & Unbiased" },
          ].map((s) => (
            <div key={s.lbl} className="text-center">
              <div className="font-sora font-bold text-3xl text-blue-600">{s.num}</div>
              <div className="text-xs text-gray-400 uppercase tracking-widest mt-1">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Tool + Results ─────────────────────────────────── */
function ToolSection() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const [result, setResult] = useState(null);
  const resultsRef = useRef(null);

  function handleSimplify() {
    if (!input.trim()) {
      document.getElementById("billInput").focus();
      return;
    }
    setStatus("loading");
    setResult(null);

    setTimeout(() => {
      setResult(MOCK_RESULT);
      setStatus("done");
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }, 2200);
  }

  return (
    <section id="tool" className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* header */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">The Tool</p>
          <h2 className="font-sora font-bold text-4xl tracking-tight mb-3">
            Understand any bill in seconds
          </h2>
          <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
            Paste raw legislative text, city ordinances, or public policy notices — we'll do the rest.
          </p>
        </div>

        {/* tool card */}
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-4">
            <p className="font-sora font-semibold text-sm text-gray-700">Paste your document below</p>
            <button
              onClick={() => setInput(DEMO_INPUT)}
              className="text-xs text-blue-600 border border-dashed border-blue-300 px-3 py-1 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Load demo →
            </button>
          </div>

          <textarea
            id="billInput"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={7}
            placeholder={"Paste a bill, ordinance, city proposal, or public notice here…\n\nExample: 'The city proposes increasing downtown parking meter fees by 20% to fund public transportation improvements.'"}
            className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-sm text-gray-700 placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-y leading-relaxed transition-all"
            style={{ minHeight: 180 }}
          />

          <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
            <span className="flex items-center gap-2 text-xs text-gray-400">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
              No legal jargon. No bias. Just plain English.
            </span>
            <button
              onClick={handleSimplify}
              disabled={status === "loading"}
              className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-sora font-semibold text-sm hover:bg-blue-800 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
            >
              {status === "loading" ? "⏳ Analyzing…" : "✦ Simplify Bill"}
            </button>
          </div>
        </div>

        {/* loading */}
        {status === "loading" && (
          <div className="text-center py-14">
            <div
              className="w-10 h-10 border-[3px] border-blue-100 border-t-blue-500 rounded-full animate-spin-slow mx-auto mb-4"
            />
            <p className="text-sm text-gray-400">Analyzing bill and generating plain-English summary…</p>
          </div>
        )}

        {/* results */}
        {status === "done" && result && (
          <div ref={resultsRef} className="mt-10 animate-slide-in">
            <div className="text-center mb-8">
              <p className="font-sora font-bold text-2xl tracking-tight">✓ Analysis Complete</p>
              <p className="text-sm text-gray-400 mt-1">Here's what this bill means for you and your community</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Summary — full width */}
              <ResultCard
                icon="📋" iconBg="bg-blue-50"
                label="Plain-English Summary"
                title="What this bill actually says"
                className="sm:col-span-2"
              >
                <BulletList items={result.summary} dotColor="bg-blue-500" />
              </ResultCard>

              {/* Who */}
              <ResultCard icon="👥" iconBg="bg-purple-50" label="Who This Affects" title="Impacted groups">
                <div className="flex flex-wrap gap-2">
                  {result.who.map((w) => (
                    <span key={w} className="text-xs font-medium px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                      {w}
                    </span>
                  ))}
                </div>
              </ResultCard>

              {/* Benefits */}
              <ResultCard icon="✅" iconBg="bg-green-50" label="Potential Benefits" title="Reasons this could help">
                <BulletList items={result.benefits} dotColor="bg-green-500" />
              </ResultCard>

              {/* Concerns */}
              <ResultCard icon="⚠️" iconBg="bg-amber-50" label="Possible Concerns" title="Things to watch for">
                <BulletList items={result.concerns} dotColor="bg-amber-500" />
              </ResultCard>

              {/* Why — full width, accented */}
              <div
                className="sm:col-span-2 rounded-2xl p-6 border border-blue-100"
                style={{ background: "linear-gradient(135deg,#EBF2FF,#fff)" }}
              >
                <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center text-base mb-4">🏛️</div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Why This Matters</p>
                <p className="text-base font-medium text-gray-800 leading-relaxed italic">"{result.why}"</p>
              </div>

              {/* Questions — full width */}
              <ResultCard
                icon="🎤" iconBg="bg-red-50"
                label="Questions to Ask Officials"
                title="Bring these to your next town hall"
                className="sm:col-span-2"
              >
                <ul className="space-y-3">
                  {result.questions.map((q, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-500 bg-gray-50 rounded-lg px-4 py-3 border-l-2 border-blue-400 leading-relaxed"
                    >
                      {q}
                    </li>
                  ))}
                </ul>
              </ResultCard>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ── Features ────────────────────────────────────────── */
function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">Accessibility First</p>
          <h2 className="font-sora font-bold text-4xl tracking-tight mb-3">Built for every citizen</h2>
          <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
            Civic information should be accessible to everyone — not just lawyers and policy wonks.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow duration-200 animate-fade-up"
              style={{ animationDelay: `${i * 0.08}s`, opacity: 0 }}
            >
              <div className="text-2xl mb-4">{f.icon}</div>
              <p className="font-sora font-semibold text-sm text-gray-800 mb-2">{f.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              {f.badges && (
                <div className="flex gap-2 mt-3 flex-wrap">
                  {f.badges.map((b) => (
                    <span key={b} className="text-xs font-semibold px-2.5 py-0.5 bg-blue-50 text-blue-600 rounded-full">
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How It Works ────────────────────────────────────── */
function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600 mb-2">How It Works</p>
          <h2 className="font-sora font-bold text-4xl tracking-tight">Three steps to civic clarity</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className="bg-white border border-gray-100 rounded-2xl p-8 text-center hover:shadow-md transition-shadow duration-200 animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
            >
              <div className="w-11 h-11 rounded-full bg-blue-600 text-white font-sora font-bold text-lg flex items-center justify-center mx-auto mb-5">
                {step.num}
              </div>
              <p className="font-sora font-semibold text-sm text-gray-800 mb-2">{step.title}</p>
              <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-10 px-6 text-center">
      <p className="font-sora font-bold text-blue-600 text-base mb-1">✦ SimpBill</p>
      <p className="text-sm text-gray-400">Making civic life easier to understand.</p>
      <div className="flex justify-center gap-2 mt-4 flex-wrap">
        {["Civic AI", "Open Government", "Accessibility", "Transparency", "Public Participation", "Governance Hackathon"].map(
          (t) => (
            <span key={t} className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              {t}
            </span>
          )
        )}
      </div>
    </footer>
  );
}

/* ── App ─────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <div className="bg-blue-600 text-white text-center py-2 px-4 text-xs font-medium tracking-wide">
        🏛️ Built for the Governance &amp; Accessibility Hackathon · Powered by AI · Making civic life easier to understand
      </div>
      <Navbar />
      <Hero />
      <ToolSection />
      <Features />
      <HowItWorks />
      <Footer />
    </>
  );
}
