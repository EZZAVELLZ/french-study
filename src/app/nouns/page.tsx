import Link from "next/link";
import { NOUN_TOPICS, nounsByTopic } from "@/data/catalog";

export default function NounsPage() {
  return (
    <main>
      <h1>Nouns by topic</h1>
      <p className="lede">Learn each noun with its article. Topics follow the curriculum.</p>
      <div className="grid two">
        {NOUN_TOPICS.map((topic) => {
          const nouns = nounsByTopic(topic.id);
          return (
            <Link className="card" key={topic.id} href={`/nouns/${topic.id}`}>
              <h2>{topic.label}</h2>
              <p className="muted">{nouns.length} nouns loaded</p>
            </Link>
          );
        })}
      </div>
      <section className="card" style={{ marginTop: 16 }}>
        <h2>Professional French</h2>
        <p className="muted">
          Engineering, manufacturing and business French will come later. The first version focuses on everyday French.
        </p>
      </section>
    </main>
  );
}
