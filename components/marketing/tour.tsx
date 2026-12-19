"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const slides = [
  {
    tab: "Project timer",
    title: "See where your",
    accent: "team’s time goes.",
    copy: "Track hours by project in a browser or on Windows. Each session goes straight into your team’s timesheets.",
    link: "time-tracking",
    action: "Try the timer",
  },
  {
    tab: "Reports",
    title: "Compare hours",
    accent: "across projects.",
    copy: "Check how much time each project took this week, this month or since it started. Open a project to see who worked on it.",
    link: "reports",
    action: "Explore reports",
  },
  {
    tab: "AI summaries",
    title: "Review the day",
    accent: "in a few lines.",
    copy: "For people with AI enabled, ClockMetric summarises work visible in sampled Windows screenshots. Check the original captures for context.",
    link: "daily-ai-summaries",
    action: "See a sample",
  },
];
function Bars({ hours }: { hours: number[] }) {
  return (
    <div className="tour-bars">
      {hours.map((h, i) => (
        <div key={i}>
          <b>{h}h</b>
          <i style={{ height: h * 8 + "%", animationDelay: i * 80 + "ms" }} />
          <small>{["Mon", "Tue", "Wed", "Thu", "Fri"][i]}</small>
        </div>
      ))}
    </div>
  );
}
function Clock({ elapsed }: { elapsed: number }) {
  return (
    <div className="time-face">
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <defs>
          <linearGradient id="sweep">
            <stop stopColor="#ff6424" />
            <stop offset="1" stopColor="#ffb343" />
          </linearGradient>
        </defs>
        <circle
          cx="200"
          cy="200"
          r="178"
          fill="none"
          stroke="#35435b"
          strokeWidth="9"
        />
        <circle
          className="time-arc"
          cx="200"
          cy="200"
          r="178"
          transform="rotate(-90 200 200)"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="72 100"
          stroke="url(#sweep)"
          strokeWidth="9"
          fill="none"
        />
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            d={i % 5 ? "M200 36v7" : "M200 35v15"}
            stroke={i % 5 ? "#67748b" : "#fff"}
            strokeWidth={i % 5 ? 1.6 : 3}
            transform={"rotate(" + i * 6 + " 200 200)"}
          />
        ))}
      </svg>
      <div>
        <span>
          <i /> Project timer
        </span>
        <strong>
          {[
            Math.floor(elapsed / 3600),
            Math.floor(elapsed / 60) % 60,
            elapsed % 60,
          ]
            .map((v) => String(v).padStart(2, "0"))
            .join(":")}
        </strong>
        <small>Website redesign</small>
      </div>
    </div>
  );
}
export function Tour() {
  const [slide, setSlide] = useState(0),
    [play, setPlay] = useState(false),
    [seconds, setSeconds] = useState(4932);
  const start = useRef(0);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setPlay(!mq.matches);
    }
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!play) return;
    const advance = setInterval(
      () => setSlide((i) => (i + 1) % slides.length),
      8500,
    );
    const tick = setInterval(() => setSeconds((t) => t + 1), 1000);
    return () => {
      clearInterval(advance);
      clearInterval(tick);
    };
  }, [play]);
  function choose(i: number) {
    setPlay(false);
    setSlide((i + slides.length) % slides.length);
  }
  const s = slides[slide];
  return (
    <section
      className="tour"
      aria-label="ClockMetric product tour"
      aria-roledescription="carousel"
      onFocus={(e) => {
        if (e.target.matches(":focus-visible:not(.tour-play)")) setPlay(false);
      }}
      onMouseEnter={() => setPlay(false)}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 65) choose(slide + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="cm-container">
        <div className="tour-grid">
          <div className="tour-copy">
            <div className="tour-kicker">Time tracking for remote teams</div>
            <div aria-live={play ? "off" : "polite"}>
              <div key={slide} className="tour-in">
                <h1>
                  {s.title} <em>{s.accent}</em>
                </h1>
                <p>{s.copy}</p>
              </div>
            </div>
            <div className="tour-links">
              <Link href="/signup" className="cm-button">
                Start 14-day free trial <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={"/features/" + s.link + "#feature-demo"}
                className="tour-link"
              >
                {s.action}{" "}
                <span className="cm-up" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
          <div className="tour-art" aria-hidden="true">
            <div className="orbits" />
            <div key={slide} className="scenes">
              {slide === 0 ? (
                <>
                  <Clock elapsed={seconds} />
                  <div className="tour-badge">
                    <b>✓</b>Project selected
                  </div>
                  <div className="mini-chart">
                    <small>This week</small>
                    <strong>32h</strong>
                    <Bars hours={[6, 8, 5, 7, 6]} />
                  </div>
                </>
              ) : slide === 1 ? (
                <div className="tour-paper">
                  <small>Team report · This week</small>
                  <strong>64 hours</strong>
                  {["Website redesign", "Client support", "Marketing"].map(
                    (v, i) => (
                      <div key={v} className="project-bar">
                        {v}
                        <b>{[32, 20, 12][i]}h</b>
                        <div>
                          <i style={{ width: [100, 62.5, 37.5][i] + "%" }} />
                        </div>
                      </div>
                    ),
                  )}
                </div>
              ) : (
                <div className="tour-paper">
                  <small>Daily AI summary · Alex Morgan</small>
                  <strong>Website redesign</strong>
                  {[
                    "A design file showed two layouts for the homepage.",
                    "The mobile preview showed a shorter navigation menu.",
                    "A review document listed edits to the pricing page.",
                  ].map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="tour-controls">
          <span>Interactive preview</span>
          {slides.map((item, i) => (
            <button
              key={i}
              aria-pressed={i === slide}
              onClick={() => choose(i)}
            >
              <small>0{i + 1}</small>
              {item.tab}
            </button>
          ))}
          <button
            className="tour-play"
            aria-label={play ? "Pause tour" : "Play tour"}
            onClick={() => setPlay(!play)}
          >
            {play ? (
              <svg viewBox="0 0 24 24" width="18" aria-hidden="true">
                <path fill="currentColor" d="M6 4h4v16H6zM14 4h4v16h-4z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" aria-hidden="true">
                <path fill="currentColor" d="M6 3l15 9-15 9z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
