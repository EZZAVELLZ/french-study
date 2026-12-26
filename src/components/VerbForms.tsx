"use client";

import { conjugationFor, formsForTense, SUBJECTS, tenseLabel, tensesForWeek } from "@/data/conjugations";
import { SpeakButton } from "./SpeakButton";
import { FrenchText } from "./WeekFrench";

export function VerbForms({ french, week }: { french: string; week: number }) {
  const verb = conjugationFor(french);
  if (!verb) return null;
  const tenses = tensesForWeek(week);

  return (
    <div className="verb-forms">
      {tenses.map((tense) => {
        const forms = formsForTense(verb, tense);
        const spoken = forms.join(". ");
        return (
          <details className="paradigm fold" key={tense}>
            <summary>{tenseLabel(tense)}</summary>
            <div className="paradigm-head">
              <SpeakButton text={spoken} label="Hear the forms" />
            </div>
            <dl>
              {SUBJECTS.map((subject, index) => (
                <div className="paradigm-row" key={subject}>
                  <dt>{subject}</dt>
                  <dd><FrenchText text={forms[index]} /></dd>
                </div>
              ))}
            </dl>
          </details>
        );
      })}
      {verb.note ? <p className="muted small">{verb.note}</p> : null}
      {verb.auxiliary === "être" && tensesForWeek(week).includes("passe-compose") ? (
        <p className="muted small">With être, the past participle agrees with the subject.</p>
      ) : null}
    </div>
  );
}
