import React, { useEffect } from "react";
import {
 Globe, Mail,
  BookOpen, BarChart3, FolderOpen, FileText as FileIcon,
  FolderEdit
} from "lucide-react";

/* -----------------------------------------------------------
   Fonts: bold grotesk for headlines, monospace for eyebrows,
   body copy, data, and code.
------------------------------------------------------------ */
const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap');
    .f-head { font-family: 'Inter', system-ui, sans-serif; }
    .f-mono { font-family: 'IBM Plex Mono', monospace; }
    html { scroll-behavior: smooth; }
    @media (prefers-reduced-motion: reduce) {
      .reveal { transition: none !important; opacity: 1 !important; transform: none !important; }
      html { scroll-behavior: auto; }
    }
  `}</style>
);

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const Reveal = ({ children, delay = 0, className = "" }) => (
  <div
    className={`reveal ${className}`}
    style={{
      opacity: 0,
      transform: "translateY(16px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}
  >
    {children}
  </div>
);
const RevealCss = () => (
  <style>{`.reveal.is-visible { opacity: 1 !important; transform: translateY(0) !important; }`}</style>
);

/* Palette — deep navy canvas, warm parchment cards */
const P = {
  navy: "#0E1B36",
  navyLine: "#28395F",
  navyCardBorder: "#233254",
  cream: "#F3EEDD",
  creamLine: "#E1D9BF",
  ink: "#152040",
  inkSoft: "#4B5570",
  white: "#F6F4EA",
  mist: "#A7B4CF",
  eyebrow: "#8CA0C9",
  blueLink: "#7FA0DE",
};

const Eyebrow = ({ children, color = P.eyebrow }) => (
  <div className="f-mono uppercase text-xs font-semibold" style={{ color, letterSpacing: "0.14em" }}>
    {children}
  </div>
);

const SectionHeading = ({ eyebrow, title, sub }) => (
  <Reveal>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="f-head font-extrabold text-3xl md:text-4xl mt-3 mb-4" style={{ color: P.white }}>
      {title}
    </h2>
    {sub && (
      <p className="f-mono text-sm md:text-[15px] max-w-2xl leading-relaxed" style={{ color: P.mist }}>
        {sub}
      </p>
    )}
  </Reveal>
);

/* =============================================================
   MAIN PAGE
============================================================= */
export default function ExecReportingCaseStudy() {
  useReveal();

  const jumpLinks = [
    { label: "The Business Problem", href: "#problem" },
    { label: "What I Built", href: "#approach" },
    { label: "The Generated Report", href: "#report" },
    { label: "Key Findings", href: "#insights" },
    { label: "Recommendations", href: "#recommendations" },
    { label: "Project Links", href: "#resources" },
  ];

  const metrics = [
    { label: "Manual analysis replaced", value: "Weekly", caption: "Report regenerates with zero manual work" },
    { label: "Northeast rebound caught", value: "+29.6%", caption: "Flagged automatically vs. own baseline" },
    { label: "Excel formulas verified", value: "104 / 104", caption: "Zero calculation errors on recalculation" },
  ];

  const painPoints = [
    "Dashboards show what changed, not what to do about it — someone still has to translate the chart into a written summary",
    "Anomalies get missed when nobody happens to be specifically looking for them that week",
    "Writing a consistent executive narrative by hand doesn't scale past a handful of regions",
    "No single deliverable combined the KPI logic, the chart, and the plain-English explanation",
  ];

  const approach = [
    "Modeled a realistic weekly sales dataset — 4 regions, 4 categories, 26 weeks — with a real anomaly seeded in for the case study",
    "Wrote SQL to compute week-over-week change, each region against its own trailing 4-week average, and an automatic flag for any region falling more than 15% below baseline",
    "Built a prompt layer around the Gemini API that receives only the verified KPI JSON — never raw rows — and is instructed to separate stated fact from inferred cause",
    "Generated the revenue-trend chart in Python and combined it with the AI narrative and a KPI table into a single Word report using docx-js",
    "Built a parallel Excel workbook with formula-driven (SUMIFS) pivots so every number can be checked independently of the narrative",
  ];

  const deepDive = [
    {
      title: "SQL layer",
      body: "Week-over-week revenue, region-vs-trailing-average, category totals, and marketing efficiency are all computed as plain SQL. The anomaly flag — more than 15% below a region's own baseline — is a query, not a model judgment call.",
    },
    {
      title: "Gemini API narrative",
      body: "Google's Gemini API receives only the pre-computed KPI JSON. The prompt requires it to state only what the numbers support and label any inferred cause explicitly, rather than presenting a guess as settled fact.",
    },
    {
      title: "Chart + report assembly",
      body: "Matplotlib builds the trend chart with the anomaly window shaded; docx-js assembles the chart, narrative, and KPI table into a client-ready Word document — regenerated weekly with no manual formatting.",
    },
    {
      title: "Excel workbook",
      body: "A parallel raw-data workbook with a SUMIFS-driven weekly pivot and native chart, so the underlying numbers are checkable without touching the SQL or the narrative.",
    },
  ];

  const insights = [
    {
      tag: "ANOMALY",
      title: "Northeast dropped ~20% below its own baseline — caught automatically",
      body: "The SQL anomaly query flagged weeks 19–20 without being told where to look, catching a distribution disruption that pulled the region well below its trailing 4-week average.",
    },
    {
      tag: "RECOVERY",
      title: "The same region rebounded 29.6% two weeks later",
      body: "Northeast closed week 26 at $49,337 — 29.6% above its own trailing average — reclaiming its position as the top-performing region. A flat week-over-week number alone would have hidden this story.",
    },
    {
      tag: "EFFICIENCY",
      title: "West converts marketing spend better than Northeast",
      body: "$9.27 in revenue per marketing dollar in the West, versus $8.97 in the Northeast — worth watching once Northeast's disruption-related spend rolls off.",
    },
    {
      tag: "MIX",
      title: "Skincare leads every category by a wide margin",
      body: "$1.51M cumulative revenue across the period, nearly double Fragrance's $666K — a stable structural fact underneath the week-to-week regional noise.",
    },
  ];

  const resources = [
    { icon: BookOpen, iconColor: "#8C7CF0", title: "GitHub Repository", body: "Full pipeline code — SQL, KPI extraction, Gemini narrative prompt, report assembly" , href : "https://github.com/kritikajain14/Automated-Executive-Reporting-pipeline" },
    { icon: FileIcon, iconColor: P.mist, title: "Generated Report", body: "The Word document shown on this page, produced end-to-end by this pipeline" , href : "https://docs.google.com/document/d/1r2u0fuYXkDQo6BkIoP85pDtNku0anIv4/edit?usp=sharing&ouid=116774302842142903584&rtpof=true&sd=true" },
    { icon: FolderOpen, iconColor: "#E0B85C", title: "Dataset (synthetic)", body: "Weekly sales CSV — revenue, units, marketing spend by region and category" , href:"https://drive.google.com/file/d/1oZ9vAbCcBHXvj-PARyjFjXwiuPCrcQEI/view?usp=sharing" },
    { icon: BarChart3, iconColor: "#6FA5E8", title: "KPI SQL Queries", body: "SQL logic used to calculate the executive reporting metrics" , href : "https://drive.google.com/file/d/1Ih9_UOdW-5eOAgw938S-_E1RoL8eu9cZ/view?usp=sharing"},]

    const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/kritikajain14" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kritika-jain-b89334234/" },
  { label: "Portfolio", href: "https://kritika-jain-portfolio-ten-omega-65.vercel.app/" },
  { label: "Email", href: "mailto:jainkritika2020@gmail.com" },
];

  return (
    <div className="min-h-screen w-full" style={{ background: P.navy }}>
      <FontStyles />
      <RevealCss />

      {/* ============ TOP NAV ============ */}
      <header className="flex items-center justify-between px-6 md:px-16 py-6 border-b" style={{ borderColor: P.navyLine }}>
        <div className="flex items-center gap-3">
          <div className="f-head font-bold text-sm w-9 h-9 rounded-full flex items-center justify-center" style={{ background: P.cream, color: P.ink }}>
            KJ
          </div>
          <div>
            <div className="f-head font-bold text-base md:text-lg" style={{ color: P.white }}>
              Automated Executive Reporting Pipeline
            </div>
            <div className="f-mono text-xs" style={{ color: P.mist }}>
              SQL · KPI Automation · Gemini API · Reporting
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#report" className="f-mono text-sm" style={{ color: P.mist }}>Report</a>
          <a href="#resources" className="f-mono text-sm px-5 py-2 rounded-full border" style={{ borderColor: P.mist, color: P.white }}>
            View Repo
          </a>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="px-6 md:px-16 pt-14 pb-6">
        <Reveal>
          <div className="rounded-2xl p-8 md:p-12 max-w-5xl mx-auto" style={{ background: P.cream }}>
            <h1 className="f-head font-extrabold text-3xl md:text-5xl leading-tight mb-6" style={{ color: P.ink }}>
              A dashboard still needs someone to read it. This writes the memo.
            </h1>
            <p className="f-mono text-sm md:text-base leading-relaxed mb-3" style={{ color: P.inkSoft }}>
              A synthetic weekly sales reporting pipeline for a fictional D2C wellness brand.
              Instead of stopping at a chart, it computes KPIs in SQL, sends only the verified
              numbers to the Gemini API, and gets back an executive-ready narrative — then
              assembles the full report automatically, no manual work in between.
            </p>
            <p className="f-mono text-xs" style={{ color: P.inkSoft, opacity: 0.75 }}>
              All data in this project — revenue, units sold, marketing spend — is synthetic. No
              real company data is used.
            </p>

            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t" style={{ borderColor: P.creamLine }}>
              {["SQL", "Python", "Gemini API", "Node.js / docx", "openpyxl"].map((s) => (
                <span key={s} className="f-mono text-xs px-3 py-1.5 rounded-full border" style={{ borderColor: P.inkSoft, color: P.ink }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ JUMP TO (functional anchors) ============ */}
      <section className="px-6 md:px-16 py-10">
        <div className="max-w-5xl mx-auto">
          <Reveal><Eyebrow>Jump to</Eyebrow></Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {jumpLinks.map((link, i) => (
              <Reveal delay={i * 40} key={link.label}>
                <a
                  href={link.href}
                  className="f-head font-semibold text-sm text-center px-4 py-5 rounded-xl block transition-opacity hover:opacity-85"
                  style={{ background: P.cream, color: P.ink }}
                >
                  {link.label}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHAT I ACHIEVED ============ */}
      <section className="px-6 md:px-16 py-14">
        <div className="max-w-5xl mx-auto">
          <SectionHeading eyebrow="By the numbers" title="What this pipeline actually does" />
          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {metrics.map((m, i) => (
              <Reveal delay={i * 90} key={m.label}>
                <div className="rounded-xl p-6" style={{ background: P.cream }}>
                  <div className="f-mono text-xs mb-3" style={{ color: P.inkSoft }}>{m.label}</div>
                  <div className="f-head font-extrabold text-4xl mb-2" style={{ color: P.ink }}>{m.value}</div>
                  <div className="f-mono text-xs" style={{ color: P.inkSoft, opacity: 0.8 }}>{m.caption}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ THE PROBLEM ============ */}
      <section id="problem" className="px-6 md:px-16 py-14 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="The business problem"
            title="A chart still needs an analyst to explain it."
            sub="Weekly reporting usually means someone opening a dashboard, scanning for what changed, and writing a summary by hand — every week, for every region."
          />
          <Reveal delay={120}>
            <div className="rounded-xl p-8 mt-8 grid md:grid-cols-2 gap-x-10 gap-y-6" style={{ background: P.cream }}>
              {painPoints.map((p) => (
                <div key={p} className="flex gap-3">
                  <span className="f-mono" style={{ color: P.inkSoft }}>—</span>
                  <p className="f-mono text-sm leading-relaxed" style={{ color: P.ink }}>{p}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ WHAT I BUILT ============ */}
      <section id="approach" className="px-6 md:px-16 py-14 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="What I built"
            title="An end-to-end pipeline, not just a script"
            sub="I designed and built the SQL KPI layer, the Gemini narrative prompt, and the report assembly myself — from raw data to a client-ready Word document."
          />
          <Reveal delay={120}>
            <div className="rounded-xl p-8 mt-8 space-y-5" style={{ background: P.cream }}>
              {approach.map((step, i) => (
                <div key={step} className="flex gap-4">
                  <span className="f-mono font-semibold shrink-0" style={{ color: P.blueLink }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="f-mono text-sm leading-relaxed" style={{ color: P.ink }}>{step}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section className="px-6 md:px-16 py-14">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="How it works"
            title="Four layers, one direction"
            sub="Data, SQL logic, AI narrative, and delivery — each doing one job."
          />
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {deepDive.map((d, i) => (
              <Reveal delay={i * 90} key={d.title}>
                <div className="rounded-xl p-7 h-full border" style={{ background: P.navy, borderColor: P.navyCardBorder }}>
                  <h3 className="f-head font-bold text-lg mb-3" style={{ color: P.white }}>{d.title}</h3>
                  <p className="f-mono text-sm leading-relaxed" style={{ color: P.mist }}>{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ KEY FINDINGS ============ */}
      <section id="insights" className="px-6 md:px-16 py-14 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Key findings"
            title="What the pipeline caught, on a single real run"
            sub="Four things the SQL and the Gemini narrative surfaced automatically, from one week of data."
          />
          <div className="mt-10 space-y-0">
            {insights.map((ins, i) => (
              <Reveal delay={i * 80} key={ins.tag}>
                <div className="pl-6 py-6 border-l-2" style={{ borderColor: P.navyLine }}>
                  <div className="f-mono text-xs font-semibold mb-2" style={{ color: P.blueLink, letterSpacing: "0.1em" }}>
                    → {ins.tag}
                  </div>
                  <h3 className="f-head font-bold text-xl mb-2" style={{ color: P.white }}>{ins.title}</h3>
                  <p className="f-mono text-sm leading-relaxed" style={{ color: P.mist }}>{ins.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ RECOMMENDATIONS (real content, not filler) ============ */}
      <section id="recommendations" className="px-6 md:px-16 py-14 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Recommendations"
            title="What the report itself recommended"
            sub="This is the action item Gemini generated directly from the KPI data on the report shown above — not written after the fact."
          />
          <Reveal delay={120}>
            <div className="rounded-xl p-8 mt-8" style={{ background: P.cream }}>
              <p className="f-mono text-sm leading-relaxed" style={{ color: P.ink }}>
                Have the Northeast team document what specifically drove the week 25–26 rebound
                — promo activity, restocked SKUs, or demand catch-up — so it can be deliberately
                repeated. Separately, review whether Northeast's marketing spend can be trimmed
                toward the West's efficiency benchmark ($9.27 vs. $8.97 revenue per marketing
                dollar) without slowing the recovery.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ PROJECT RESOURCES ============ */}
      <section id="resources" className="px-6 md:px-16 py-14 scroll-mt-20">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            eyebrow="Project resources"
            title="Explore the project"
            sub="The complete pipeline code, the generated report, and the dataset behind this case study."
          />
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {resources.map((r, i) => (
              <Reveal delay={i * 90} key={r.title}>
                <a
                  // href="https://github.com/kritikajain14/Automated-Executive-Reporting-pipeline"
                  href={r.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl p-6 flex items-start gap-4 transition-transform hover:-translate-y-0.5"
                  style={{ background: P.cream }}
                >
                  <r.icon size={26} color={r.iconColor} strokeWidth={1.8} className="shrink-0 mt-1" />
                  <div>
                    <div className="f-head font-bold text-base mb-1" style={{ color: P.ink }}>{r.title}</div>
                    <div className="f-mono text-xs leading-relaxed" style={{ color: P.inkSoft }}>{r.body}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
{/* ============ ABOUT THE ANALYST ============ */}
<section id="about" className="px-6 md:px-16 py-10 sm:py-14 pb-20">
  <div className="max-w-5xl mx-auto">
    <Reveal>
      <div
        className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 overflow-hidden"
        style={{
          background: "#FFF6D6",
          border: "1px solid rgba(18, 53, 36, 0.1)",
        }}
      >
        {/* SECTION LABEL */}
        <div
          className="f-mono uppercase text-xs font-semibold mb-6"
          style={{
            color: "#123524",
            letterSpacing: "0.14em",
          }}
        >
          About the Analyst
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 sm:gap-8 md:items-center">

          {/* LEFT — ABOUT */}
          <div className="md:col-span-3 min-w-0">

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 sm:items-center mb-5 sm:mb-6">

              <div>
                <h3
                  className="f-head text-xl sm:text-2xl font-extrabold"
                  style={{ color: "#123524" }}
                >
                  Kritika Jain
                </h3>

                <p
                  className="f-mono text-sm font-semibold"
                  style={{ color: "#2E5A43" }}
                >
                  Data Analyst
                </p>
              </div>

            </div>

            <p
              className="f-mono text-sm sm:text-base leading-relaxed mb-6 sm:mb-7"
              style={{ color: "#2E5A43" }}
            >
              I'm a data analyst focused on translating raw data into clear,
              actionable decisions. My strength lies in identifying the insight
              that matters most — the one that moves a business forward, rather
              than simply presenting numbers.
            </p>

            {/* SOCIAL LINKS */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {SOCIAL_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.label !== "Email" ? "_blank" : undefined}
                  rel={
                    l.label !== "Email"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                  style={{
                    border: "1px solid #123524",
                    color: "#123524",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#123524";
                    e.currentTarget.style.color = "#FFF6D6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.color = "#123524";
                  }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — TERMINAL / STACK */}
          <div className="md:col-span-2 flex justify-center min-w-0">
            <div
              className="w-full rounded-lg overflow-hidden border"
              style={{
                borderColor: "#28395F",
                background: "#0A1224",
              }}
            >

              {/* TERMINAL HEADER */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{ borderColor: "#28395F" }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#E4574B" }}
                />

                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#E0B84B" }}
                />

                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#5FB56A" }}
                />

                <span
                  className="f-mono text-xs ml-2"
                  style={{ color: "#A7B4CF" }}
                >
                  stack.json
                </span>
              </div>

              {/* TERMINAL CONTENT */}
              <pre
                className="f-mono text-xs leading-relaxed p-5 overflow-x-auto"
                style={{ color: "#A7B4CF" }}
              >
{`{
  "languages": "Python, SQL",
  "analysis": "Pandas, NumPy, SQLite",
  "ai": "Gemini API (Google)",
  "reporting": "docx-js, openpyxl",
  "tools": "Git, VS Code",
  "also_builds": "React, Node.js (MERN)"
}`}
              </pre>

            </div>
          </div>

        </div>
      </div>
    </Reveal>
  </div>
</section>

      <footer className="text-center pb-10">
        <span className="f-mono text-xs" style={{ color: P.mist }}>
          Synthetic dataset, 26 weeks · SQL + Gemini API · Automated Executive Reporting Pipeline
        </span>
      </footer>
    </div>
  );
}
