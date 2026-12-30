import Link from "next/link";
import { listeningSessions, LOADED_WEEKS, weekTitle } from "@/data/catalog";

export default function ListenPage() {
  const sessions = listeningSessions();
  return (
    <main>
      <h1>Daily listening</h1>
      <p className="lede">
        Each day: six sentences from that week. All six questions stay on the screen. Play the audio, choose the meaning, then check the French.
      </p>
      {Array.from({ length: LOADED_WEEKS }, (_, i) => i + 1).map((week) => (
        <section className="card" key={week} style={{ marginBottom: 12 }}>
          <h2>{weekTitle(week)}</h2>
          <div className="row">
            {sessions
              .filter((session) => session.week === week)
              .map((session) => (
                <Link className="btn ghost" key={session.id} href={`/listen/${session.id}`}>
                  Day {session.day}
                </Link>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
