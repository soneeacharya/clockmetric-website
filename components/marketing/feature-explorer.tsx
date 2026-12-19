"use client";
import Link from "next/link";
import { useState } from "react";
import { featureCatalog } from "@/lib/marketing";
const groups = [
  ["Time & projects", 1, 4, 5, 9],
  ["Screenshots & AI", 2, 3, 0],
  ["Team management", 6, 8, 7],
] as const;
export function FeatureExplorer() {
  const [group, set] = useState(0);
  return (
    <>
      <div
        className="cm-feature-filters"
        role="group"
        aria-label="Filter features"
      >
        {groups.map(([label], i) => (
          <button key={label} aria-pressed={group === i} onClick={() => set(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="feature-list" aria-live="polite" key={group}>
        {groups[group].map((n) => {
          if (typeof n === "string") return null;
          const f = featureCatalog[n];
          return (
            <Link key={n} id={f.slug} href={"/features/" + f.slug}>
              <span className="feature-symbol" aria-hidden="true">
                {f.icon}
              </span>
              <div>
                <h3>{f.name}</h3>
                <p>{f.description}</p>
              </div>
              <b aria-hidden="true">
                <span className="cm-up" aria-hidden="true">
                  →
                </span>
              </b>
            </Link>
          );
        })}
      </div>
    </>
  );
}
