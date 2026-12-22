"use client";

import { useEffect, useState } from "react";
import { catalogSummary } from "@/data/catalog";
import { CATEGORIES } from "@/data/types";
import { emptyProgress, readProgress, type Progress } from "@/lib/progress";

export function ProgressPanel() {
  const [progress, setProgress] = useState<Progress | null>(null);

  useEffect(() => {
    setProgress(readProgress());
  }, []);

  const snapshot = progress ?? emptyProgress();
  const known = snapshot.items.filter((item) => item.status === "known").length;
  const studied = snapshot.items.length;
  const grammarDone = snapshot.grammar.filter((topic) => topic.completed).length;
  const listenDone = snapshot.listening.filter((session) => session.completed).length;

  return (
    <main>
      <h1>Progress</h1>
      <p className="lede">
        Honest totals: {catalogSummary.loadedItems} of {catalogSummary.targetItems} items are loaded, across{" "}
        {catalogSummary.loadedWeeks} of {catalogSummary.targetWeeks} weeks. Progress is saved in this browser.
      </p>
      <div className="grid two">
        <section className="card">
          <div className="kicker">Vocabulary loaded</div>
          <div className="stat">
            {catalogSummary.loadedItems} / {catalogSummary.targetItems}
          </div>
          <div className="bar">
            <span style={{ width: `${(catalogSummary.loadedItems / catalogSummary.targetItems) * 100}%` }} />
          </div>
        </section>
        <section className="card">
          <div className="kicker">Known so far</div>
          <div className="stat">{progress ? known : "…"}</div>
          <p className="muted">{studied} items studied at least once</p>
        </section>
        <section className="card">
          <div className="kicker">Grammar</div>
          <div className="stat">
            {grammarDone} / {catalogSummary.grammarTotal}
          </div>
        </section>
        <section className="card">
          <div className="kicker">Listening sessions</div>
          <div className="stat">{listenDone} / 28</div>
          <p className="muted">Seven days for each loaded week</p>
        </section>
      </div>
      <section className="card" style={{ marginTop: 14 }}>
        <h2>Loaded by category</h2>
        {CATEGORIES.map((category) => (
          <div className="item-row" key={category}>
            <span>{catalogSummary.categoryLabels[category]}</span>
            <span>
              {catalogSummary.counts[category]} / {catalogSummary.targets[category]}
            </span>
          </div>
        ))}
      </section>
    </main>
  );
}
