"use client";
import Link from "next/link";
import { useState } from "react";
export function PricingCalculator() {
  const [team, setTeam] = useState(10),
    [ai, setAI] = useState(0);
  function change(n: number) {
    setTeam(n);
    setAI(Math.min(ai, n));
  }
  return (
    <section className="cm-section cm-warm" id="pricing">
      <div className="cm-container estimate">
        <div>
          <p className="cm-eyebrow">MONTHLY PRICING · AUD</p>
          <h2>Choose who gets AI summaries.</h2>
          <p>
            Pay A$10 per person each month, or A$13 with daily AI summaries. You
            can mix both plans in one workspace.
          </p>
          <p>
            Count active, approved employees and Working Admins. Admins without
            time tracking are free.
          </p>
          <Link className="cm-button" href="/signup">
            Start 14-day free trial →
          </Link>
        </div>
        <div className="estimate-box">
          {["People who track time", "Of those, people with AI"].map(
            (label, i) => {
              const n = i ? ai : team,
                update = i ? setAI : change,
                min = i ? 0 : 1,
                max = i ? team : 100,
                id = i ? "ai-count" : "employee-count";
              return (
                <div key={id}>
                  <label htmlFor={id}>
                    {label}
                    <b>{n}</b>
                  </label>
                  <div className="estimate-row">
                    <button
                      disabled={n <= min}
                      onClick={() => update(n - 1)}
                      aria-label={"Decrease " + label.toLowerCase()}
                    >
                      −
                    </button>
                    <input
                      type="range"
                      id={id}
                      min={min}
                      max={max}
                      value={n}
                      onChange={(e) => update(Number(e.target.value))}
                    />
                    <button
                      disabled={n >= max}
                      onClick={() => update(n + 1)}
                      aria-label={"Increase " + label.toLowerCase()}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            },
          )}
          <p>
            {team - ai} × A$10 without AI &nbsp; + &nbsp; {ai} × A$13 with AI
          </p>
          <label>
            Monthly estimate{" "}
            <output htmlFor="employee-count ai-count" aria-live="polite">
              A${team * 10 + ai * 3}
            </output>
          </label>
        </div>
      </div>
    </section>
  );
}
