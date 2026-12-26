"use client";

import { createContext, useContext, type ReactNode } from "react";
import { irregularSegments } from "@/data/irregular-verbs";
import type { VocabItem } from "@/data/types";

type Translations = Record<string, string[]>;

const WeekContext = createContext<Translations | null>(null);

export function WeekFrenchProvider({ translations, children }: { translations: Translations; children: ReactNode }) {
  return <WeekContext.Provider value={translations}>{children}</WeekContext.Provider>;
}

export function useWeekFrench(): boolean {
  return useContext(WeekContext) !== null;
}

export function isVocabPhrase(item: VocabItem): boolean {
  const french = item.french.trim();
  if (item.category === "expression") return /[\s'’-]/u.test(french) || ["Bonjour", "Bonsoir", "Au revoir"].includes(french);
  if (item.category === "verb") return false;
  if (french.includes(" / ")) return false;
  if (item.category === "noun") {
    const rest = french.replace(/^(le|la|les|un|une|des)\s+/i, "").replace(/^(l|d)['’]/i, "");
    return /[\s'’]/u.test(rest);
  }
  return /[\s'’-]/u.test(french);
}

export function FrenchText({ text }: { text: string }) {
  const enabled = useWeekFrench();
  if (!enabled) return <>{text}</>;
  return (
    <>
      {irregularSegments(text).map((segment, index) =>
        segment.irregular ? (
          <mark
            key={index}
            className="irregular-verb"
            title={`Irregular verb: ${segment.irregular}`}
            data-irregular={segment.irregular}
          >
            {segment.text}
            <span className="irregular-sr"> (irregular verb)</span>
          </mark>
        ) : (
          <span key={index}>{segment.text}</span>
        ),
      )}
    </>
  );
}

export function IrregularLegend() {
  return (
    <div className="irregular-legend">
      <p>
        <mark className="irregular-verb">suis</mark>{" "}
        <strong>Irregular verb:</strong> words with a yellow background and a double underline are irregular verbs,
        including conjugated forms and past participles. Spelling-change verbs such as manger and commencer belong to
        the regular -er family.
      </p>
      <p>
        <strong>Direct translation</strong> follows the French words. <strong>Natural translation</strong> gives what a
        French speaker means. Sometimes the two are the same.
      </p>
    </div>
  );
}

export function EnglishTranslation({
  fr,
  en,
  className = "muted",
}: {
  fr: string;
  en: string;
  className?: string;
}) {
  const translations = useContext(WeekContext);
  const translation = translations?.[fr];
  if (!translation) return <div className={className}>{en}</div>;
  return (
    <div className="translations">
      <div>
        <span className="translation-label">Direct translation:</span> <span lang="en">{translation[0]}</span>
      </div>
      <div>
        <span className="translation-label">Natural translation:</span>{" "}
        <span lang="en">{translation[1] ?? en}</span>
      </div>
    </div>
  );
}

// Grammar explanations mix English and French. Avoid marking English words and listed endings.
export function MixedFrenchText({ text }: { text: string }) {
  const enabled = useWeekFrench();
  if (!enabled) return <>{text}</>;
  const segments = irregularSegments(text);
  let offset = 0;
  return (
    <>
      {segments.map((segment, index) => {
        const start = offset;
        offset += segment.text.length;
        let irregular = segment.irregular;
        if (irregular) {
          const before = text.slice(0, start);
          const previous = before.match(/(\p{L}+)[\s']*$/u)?.[1].toLowerCase() ?? "";
          const word = segment.text.toLowerCase();
          const frenchSubject = ["il", "elle", "on", "tu", "je", "qui"].includes(previous);
          if (before.endsWith("-")) irregular = undefined;
          if (["a", "as"].includes(word)) {
            const after = text.slice(offset);
            if (!frenchSubject && !(word === "a" && /^\s+(été|pris|dit|fait)\b/u.test(after))) irregular = undefined;
          }
          if (["part", "joins", "lit", "son"].includes(word) && !frenchSubject) irregular = undefined;
        }
        return irregular ? (
          <mark key={index} className="irregular-verb" title={`Irregular verb: ${irregular}`} data-irregular={irregular}>
            {segment.text}
            <span className="irregular-sr"> (irregular verb)</span>
          </mark>
        ) : (
          <span key={index}>{segment.text}</span>
        );
      })}
    </>
  );
}
