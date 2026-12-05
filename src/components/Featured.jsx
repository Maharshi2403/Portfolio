import { useEffect, useRef } from "react";
import { featuredProjects } from "../data/portfolio";
import { ArrowUpRight, GitHubIcon } from "./Icons";

function TerminalVisual() {
  return (
    <div className="viz terminal" aria-hidden="true">
      <div className="terminal__bar">
        <span />
        <span />
        <span />
        <em className="mono">nova chat</em>
      </div>
      <div className="terminal__body mono">
        <p>
          <span className="t-prompt">❯</span> nova chat --team dev
        </p>
        <p className="t-dim">team: dev · routing: coding → main, review → alt</p>
        <p>
          <span className="t-accent">architect</span> split work into 4 task cards
        </p>
        <div className="t-agents">
          <p>
            <span className="t-ok">●</span> implementer#1 <span className="t-dim">Edit src/api.rs</span>
          </p>
          <p>
            <span className="t-ok">●</span> implementer#2 <span className="t-dim">Edit src/store.rs</span>
          </p>
          <p>
            <span className="t-run">◌</span> test-writer <span className="t-dim">Bash cargo test</span>
          </p>
          <p>
            <span className="t-run">◌</span> reviewer <span className="t-dim">reading diff…</span>
          </p>
        </div>
        <div className="t-progress">
          <span style={{ width: "68%" }} />
        </div>
        <p className="t-dim">
          3/4 agents done · worktrees merged · <span className="t-ok">tests passed ✓</span>
        </p>
      </div>
    </div>
  );
}

const STAGES = [
  { label: "API", sub: "POST /order" },
  { label: "Ring buffer", sub: "Disruptor" },
  { label: "Validate", sub: "handler 1" },
  { label: "Reserve", sub: "atomic stock" },
  { label: "Complete", sub: "ticket issued" },
];

function PipelineVisual() {
  return (
    <div className="viz pipeline" aria-hidden="true">
      <div className="pipeline__ring">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} style={{ "--i": i }} />
        ))}
        <div className="pipeline__ring-core mono">
          <strong>4096</strong>
          slots
        </div>
      </div>
      <ol className="pipeline__stages">
        {STAGES.map((s, i) => (
          <li key={s.label} style={{ "--i": i }}>
            <span className="pipeline__node">{s.label}</span>
            <span className="pipeline__sub mono">{s.sub}</span>
          </li>
        ))}
      </ol>
      <div className="pipeline__live mono">
        <span className="pill__dot" /> SignalR · stock 142 → 141
      </div>
    </div>
  );
}

/** Demo video in a window frame. Plays (muted, looping) only while on screen. */
function VideoVisual({ src, poster, title }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className="viz terminal video-viz">
      <div className="terminal__bar">
        <span />
        <span />
        <span />
        <em className="mono">{title}</em>
      </div>
      <video
        ref={ref}
        src={src}
        poster={poster || undefined}
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={title}
      />
    </div>
  );
}

const VISUALS = { terminal: TerminalVisual, pipeline: PipelineVisual };

export default function Featured() {
  return (
    <div className="featured">
      {featuredProjects.map((p, i) => {
        const Visual = VISUALS[p.visual];
        return (
          <article
            className={`card spotlight reveal ${i % 2 ? "spotlight--reverse" : ""} ${p.video ? "spotlight--video" : ""}`}
            key={p.name}
          >
            <div className="spotlight__top">
              <div className="spotlight__info">
                <span className="spotlight__kicker mono">
                  <span className="spotlight__badge">Featured</span>
                  {p.kicker} · {p.year}
                </span>
                <h3 className="spotlight__title">{p.name}</h3>
                <p className="spotlight__summary">{p.summary}</p>
                <p className="spotlight__arch">{p.architecture}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="spotlight__links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
                      <GitHubIcon width={16} height={16} /> Source
                    </a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
                      Live demo <ArrowUpRight width={16} height={16} />
                    </a>
                  )}
                </div>
              </div>
              {p.video ? (
                <VideoVisual src={p.video} poster={p.videoPoster} title={p.videoTitle || `${p.name} demo`} />
              ) : (
                Visual && <Visual />
              )}
            </div>

            <ul className="spotlight__features">
              {p.features.map((f, j) => (
                <li key={f.title}>
                  <span className="spotlight__num mono">{String(j + 1).padStart(2, "0")}</span>
                  <h4>{f.title}</h4>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
