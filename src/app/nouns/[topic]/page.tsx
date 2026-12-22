import { NOUN_TOPICS, nounsByTopic } from "@/data/catalog";
import type { NounTopic } from "@/data/types";
import { SpeakButton } from "@/components/SpeakButton";

export function generateStaticParams() {
  return NOUN_TOPICS.map((topic) => ({ topic: topic.id }));
}

export default async function NounTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const meta = NOUN_TOPICS.find((item) => item.id === topic);
  if (!meta) {
    return (
      <div className="card">
        <h1>Unknown topic</h1>
      </div>
    );
  }
  const nouns = nounsByTopic(topic as NounTopic);
  return (
    <main>
      <h1>{meta.label}</h1>
      <p className="lede">{nouns.length} nouns loaded for this topic.</p>
      <div className="list">
        {nouns.map((item) => (
          <article className="card" key={item.id}>
            <div className="french" style={{ fontSize: "1.5rem" }}>
              {item.french}
            </div>
            <div className="pron">{item.pronunciation}</div>
            <p>{item.english}</p>
            <div className="example">
              <div>{item.exampleFr}</div>
              <div className="muted">{item.exampleEn}</div>
            </div>
            <div className="row" style={{ marginTop: 10 }}>
              <SpeakButton text={item.french} />
              <SpeakButton text={item.exampleFr} label="Hear sentence" />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
