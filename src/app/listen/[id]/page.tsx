import { listeningSessions, sessionById, vocabulary } from "@/data/catalog";
import { ListenSession } from "@/components/ListenSession";

export function generateStaticParams() {
  return listeningSessions().map((session) => ({ id: session.id }));
}

export default async function ListenSessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = sessionById(id);
  if (!session) {
    return (
      <div className="card">
        <h1>Session not found</h1>
      </div>
    );
  }
  const distractors = vocabulary.map((item) => item.exampleEn);
  return <ListenSession session={session} distractors={distractors} />;
}
