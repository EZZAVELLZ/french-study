import Link from "next/link";
import { grammarTopics } from "@/data/catalog";

const GROUPS = [
  { title: "A1 and A2", match: (level: string) => level === "A1" || level === "A1/A2" || level === "A2" },
  { title: "A2/B1", match: (level: string) => level === "A2/B1" },
  { title: "B1", match: (level: string) => level === "B1" },
];

export default function GrammarPage() {
  return (
    <main>
      <h1>Grammar</h1>
      <p className="lede">
        Two topics sit with each week. The level is the level that week teaches, from A1 through B1.
      </p>
      {GROUPS.map((group) => {
        const topics = grammarTopics.filter((topic) => group.match(topic.level));
        if (topics.length === 0) return null;
        return (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <div className="list" style={{ marginBottom: 20 }}>
              {topics.map((topic) => (
                <Link className="card" key={topic.id} href={`/grammar/${topic.id}`}>
                  <div className="kicker">
                    {topic.order}. Week {topic.week} ({topic.level})
                  </div>
                  <h3>{topic.title}</h3>
                  <p className="muted">{topic.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
