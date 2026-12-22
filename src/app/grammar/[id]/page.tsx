import { grammarTopics } from "@/data/catalog";
import { GrammarLesson } from "@/components/GrammarLesson";

export function generateStaticParams() {
  return grammarTopics.map((topic) => ({ id: topic.id }));
}

export default async function GrammarTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const topic = grammarTopics.find((item) => item.id === id);
  if (!topic) {
    return (
      <div className="card">
        <h1>Topic not found</h1>
      </div>
    );
  }
  return <GrammarLesson topic={topic} />;
}
