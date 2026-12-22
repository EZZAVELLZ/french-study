export type ItemState = {
  item_id: string;
  status: string;
  reviews: number;
  next_due_at: string | null;
};

export type GrammarState = {
  topic_id: string;
  completed: boolean;
  score: number | null;
};

export type ListeningState = {
  session_id: string;
  completed: boolean;
  score: number | null;
};

export type Progress = {
  items: ItemState[];
  grammar: GrammarState[];
  listening: ListeningState[];
};

const STORAGE_KEY = "ezra-french-study-progress";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function emptyProgress(): Progress {
  return { items: [], grammar: [], listening: [] };
}

export function readProgress(): Progress {
  if (!canUseStorage()) return emptyProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      grammar: Array.isArray(parsed.grammar) ? parsed.grammar : [],
      listening: Array.isArray(parsed.listening) ? parsed.listening : [],
    };
  } catch {
    return emptyProgress();
  }
}

function writeProgress(progress: Progress): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markItem(itemId: string, known: boolean): void {
  const progress = readProgress();
  const existing = progress.items.find((row) => row.item_id === itemId);
  const reviews = (existing?.reviews ?? 0) + 1;
  const days = known ? (reviews >= 3 ? 7 : reviews === 2 ? 3 : 1) : 0;
  const due = new Date();
  due.setDate(due.getDate() + days);
  const next: ItemState = {
    item_id: itemId,
    status: known ? "known" : "learning",
    reviews,
    next_due_at: due.toISOString(),
  };
  progress.items = [...progress.items.filter((row) => row.item_id !== itemId), next];
  writeProgress(progress);
}

export function markGrammar(topicId: string, score: number): void {
  const progress = readProgress();
  const next: GrammarState = { topic_id: topicId, completed: true, score };
  progress.grammar = [...progress.grammar.filter((row) => row.topic_id !== topicId), next];
  writeProgress(progress);
}

export function markListening(sessionId: string, score: number): void {
  const progress = readProgress();
  const next: ListeningState = { session_id: sessionId, completed: true, score };
  progress.listening = [...progress.listening.filter((row) => row.session_id !== sessionId), next];
  writeProgress(progress);
}
