import type { Metadata } from "next";
import Link from "next/link";
import { SongCourse } from "@/components/SongCourse";

export const metadata: Metadata = {
  title: "Stromae: Alors on danse — Ezra's French",
  description: "A French course on the vocabulary, expressions, grammar and verbs in Stromae's Alors on danse.",
};

export default function SongCoursePage() {
  return (
    <main className="book song-course">
      <p className="kicker"><Link href="/">Contents</Link></p>
      <h1>Stromae: Alors on danse (A2–B1)</h1>
      <p className="lede">
        A dedicated course on the words, expressions, grammar and verbs used in a passage from the song.
      </p>
      <SongCourse />
      <p><Link href="/">Back to contents</Link></p>
    </main>
  );
}
