"use client";

import { useState } from "react";
import { courseExpressions, courseVocabulary, type CourseExample, type CourseWord } from "@/data/song-course";
import { noblePractice, sentencePractice, songLessons, songQuiz, writtenPractice } from "@/data/song-lessons";
import { courseConjugations, SONG_VERBS, type SongVerb } from "@/data/song-verbs";
import { Fold } from "./Fold";
import { SpeakButton } from "./SpeakButton";
import { FrenchText, IrregularLegend, WeekFrenchProvider } from "./WeekFrench";

function Translation({ example }: { example: CourseExample }) {
  return (
    <div className="translations">
      <div><span className="translation-label">Direct translation:</span> <span lang="en">{example.direct}</span></div>
      <div><span className="translation-label">Natural translation:</span> <span lang="en">{example.natural}</span></div>
    </div>
  );
}

function Example({ example }: { example: CourseExample }) {
  return (
    <div className="example song-example">
      <div className="song-example-line">
        <div lang="fr" className="french"><FrenchText text={example.fr} /></div>
        <SpeakButton text={example.fr} label="Listen" />
      </div>
      <Translation example={example} />
    </div>
  );
}

const IRREGULAR_WORDS = new Set(["dire", "venir", "sortir", "assis"]);

function Vocabulary({ words }: { words: CourseWord[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="vocab-table-wrap">
      <p className="muted small">Click a word to see its meaning, grammar, word family and an example.</p>
      <div className="vocab-table" role="list">
        {words.map((word) => {
          const expanded = open === word.fr;
          const irregular = IRREGULAR_WORDS.has(word.fr);
          return (
            <div role="listitem" key={word.fr} className={expanded ? "song-vocab-item expanded" : "song-vocab-item"}>
              <button
                type="button"
                className={expanded ? "word-btn open" : "word-btn"}
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : word.fr)}
                lang="fr"
              >
                {irregular ? <Irregular text={word.fr} /> : word.fr}
              </button>
              {expanded ? (
                <article className="entry song-entry">
                  <div className="entry-head">
                    <div className="french entry-french" lang="fr">
                      {irregular ? <Irregular text={word.fr} /> : word.fr}
                    </div>
                    <SpeakButton text={word.fr} label="Hear the word" />
                  </div>
                  <p className="entry-english">{word.en}</p>
                  {irregular ? <p className="irregular-label">Irregular verb</p> : null}
                  <p><strong>Grammar:</strong> {word.grammar}</p>
                  {word.note ? <p><strong>Usage:</strong> {word.note}</p> : null}
                  <p><strong>Word family and related words:</strong> {word.family}</p>
                  <Example example={word.example} />
                </article>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Irregular({ text }: { text: string }) {
  return (
    <mark className="irregular-verb" title="Irregular verb">
      {text}
      <span className="irregular-sr"> (irregular verb)</span>
    </mark>
  );
}

const AUXILIARY_FORMS = new Set(
  ("ai as a avons avez ont suis es est sommes êtes sont avais avait avions aviez avaient étais était étions étiez étaient " +
    "aurai auras aura aurons aurez auront serai seras sera serons serez seront aurais aurait aurions auriez auraient " +
    "serais serait serions seriez seraient aie aies ait ayons ayez aient sois soit soyons soyez soient " +
    "eus eut eûmes eûtes eurent fus fut fûmes fûtes furent fusse fusses fût fussions fussiez fussent " +
    "eusse eusses eût eussions eussiez eussent vais vas va allons allez vont être avoir ayant étant").split(" "),
);

const NON_VERBS = new Set([
  "je", "j", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles", "que", "qu",
  "me", "m", "te", "t", "se", "s", "toi", "ne", "n", "pas", "en",
]);

function ConjugationText({ text, verb }: { text: string; verb: SongVerb }) {
  return (
    <>
      {text.split(/([\p{L}]+)/u).map((part, i) => {
        if (!/^[\p{L}]+$/u.test(part)) return <span key={i}>{part}</span>;
        const lower = part.toLowerCase();
        if (NON_VERBS.has(lower)) return <span key={i}>{part}</span>;
        if (verb.irregular || AUXILIARY_FORMS.has(lower)) return <Irregular key={i} text={part} />;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function VerbCard({ verb }: { verb: SongVerb }) {
  const [opened, setOpened] = useState(false);
  const label = `${verb.infinitive} — ${verb.en}${verb.irregular ? " (irregular)" : ""}`;
  return (
    <details className="fold song-verb" onToggle={(event) => {
      if (event.currentTarget.open) setOpened(true);
    }}>
      <summary>{label}</summary>
      {opened ? (
        <div className="fold-body">
          <p>
            <strong lang="fr">{verb.irregular ? <Irregular text={verb.infinitive} /> : verb.infinitive}</strong>
            {" "}· {verb.irregular ? "Irregular verb" : "Regular verb"} · Auxiliary: <span lang="fr">{verb.auxiliary}</span>
            {" "}· Past participle: <span lang="fr">{verb.irregular ? <Irregular text={verb.participle} /> : verb.participle}</span>
          </p>
          {verb.note ? <p>{verb.note}</p> : null}
          {verb.family ? <p><strong>Word family:</strong> {verb.family}</p> : null}
          {verb.auxiliary === "être" ? (
            <p className="muted small">Feminine participles are shown in brackets. For a single person, use the form that matches that person.</p>
          ) : null}
          {courseConjugations(verb).map((tense) => (
            <Fold key={tense.name} title={tense.name} className="paradigm">
              <p className="muted small" title={tense.hint}>{tense.hint}</p>
              <dl>
                {tense.rows.map((row, i) => (
                  <div className="paradigm-row" key={i}>
                    <dt>{row.subject}</dt>
                    <dd lang="fr"><ConjugationText text={row.form} verb={verb} /></dd>
                  </div>
                ))}
              </dl>
            </Fold>
          ))}
        </div>
      ) : null}
    </details>
  );
}

function Reveal({ example, toFrench }: { example: CourseExample; toFrench: boolean }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="song-practice">
      {toFrench ? (
        <p><strong lang="en">{example.natural}</strong></p>
      ) : (
        <p lang="fr" className="french"><FrenchText text={example.fr} /></p>
      )}
      <button type="button" className="btn ghost" aria-expanded={shown} onClick={() => setShown(!shown)}>
        {shown ? "Hide answer" : toFrench ? "Show French" : "Show English"}
      </button>
      {shown ? (toFrench ? <Example example={example} /> : <Translation example={example} />) : null}
    </div>
  );
}

function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answered = Object.keys(answers).length;
  const score = songQuiz.filter((q, i) => answers[i] === q.answer).length;
  return (
    <div>
      {songQuiz.map((q, i) => {
        const chosen = answers[i];
        return (
          <fieldset className="song-quiz" key={q.question}>
            <legend>{i + 1}. {q.question}</legend>
            <div className="song-options">
              {q.options.map((option, j) => (
                <button
                  type="button"
                  key={option}
                  className={
                    chosen === undefined
                      ? "btn ghost"
                      : j === q.answer
                        ? "btn ghost song-correct"
                        : j === chosen
                          ? "btn ghost song-wrong"
                          : "btn ghost"
                  }
                  aria-pressed={chosen === j}
                  onClick={() => setAnswers((prev) => ({ ...prev, [i]: j }))}
                >
                  {option}
                </button>
              ))}
            </div>
            {chosen !== undefined ? (
              <p role="status"><strong>{chosen === q.answer ? "Correct. " : "Incorrect. "}</strong>{q.explanation}</p>
            ) : null}
          </fieldset>
        );
      })}
      <p><strong>Score: {score} / {songQuiz.length}</strong> ({answered} answered)</p>
      <button type="button" className="btn ghost" onClick={() => setAnswers({})}>Reset quiz</button>
    </div>
  );
}

export function SongCourse() {
  return (
    <WeekFrenchProvider translations={{}}>
      <IrregularLegend />

      <Fold title="1. About this course" id="about">
        <p>
          This course is based on a passage from Stromae&apos;s song <cite>Alors on danse</cite> (2010). The passage links
          everyday experiences in a chain: studying leads to work, work to money, and money to spending and debt. It then
          moves through love, family and wider crises, before turning to going out as a way to forget one&apos;s troubles.
        </p>
        <p>
          The lessons use individual words, short grammatical fragments and original example sentences. Listen to the
          original recording by Stromae to hear the passage in context.
        </p>
        <p>
          Start with the vocabulary, then read the explanations of expressions and grammar. Study the verbs and finish
          with the practice sections. Try to answer each question aloud before revealing the answer.
        </p>
        <p>
          The song uses informal and vulgar language. Each slang entry gives its register and a neutral alternative.
        </p>
      </Fold>

      <Fold title="2. Vocabulary" id="vocabulary">
        {courseVocabulary.map((group) => (
          <Fold key={group.id} title={`${group.title} (${group.words.length} words)`} id={`vocabulary-${group.id}`}>
            <Vocabulary words={group.words} />
          </Fold>
        ))}
      </Fold>

      <Fold title="3. Expressions and possible interpretations" id="expressions">
        {courseExpressions.map((expression) => (
          <Fold key={expression.title} title={expression.title}>
            {expression.explanation.map((p) => <p key={p}>{p}</p>)}
            {expression.examples.map((example) => <Example key={example.fr} example={example} />)}
          </Fold>
        ))}
      </Fold>

      <Fold title="4. Grammar" id="grammar">
        {songLessons.map((lesson) => (
          <Fold key={lesson.title} title={lesson.title}>
            {lesson.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {lesson.table ? (
              <div className="song-table-wrap" tabIndex={0} role="region" aria-label={lesson.title}>
                <table className="song-table">
                  <thead>
                    <tr>{lesson.table.headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {lesson.table.rows.map((row) => (
                      <tr key={row.join("|")}>
                        {row.map((cell, i) => <td key={i}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {lesson.examples.map((example) => <Example key={example.fr} example={example} />)}
          </Fold>
        ))}
      </Fold>

      <Fold title="5. Verb conjugations" id="verbs">
        <p>
          Open a verb, then choose a tense. Each tense includes all six persons, except commands, which use tu, nous and vous.
          The literary tenses are included for reference.
        </p>
        <Fold title="Verbs from the passage and the title">
          {SONG_VERBS.filter((v) => v.core).map((v) => <VerbCard key={v.infinitive + v.en} verb={v} />)}
        </Fold>
        <Fold title="Related verbs and auxiliary verbs">
          {SONG_VERBS.filter((v) => !v.core).map((v) => <VerbCard key={v.infinitive + v.en} verb={v} />)}
        </Fold>
      </Fold>

      <Fold title="6. Build sentences step by step" id="build">
        <p>
          Read the English, say the French aloud, and then check your answer. Repeat each sentence before moving to the next,
          longer one.
        </p>
        {noblePractice.map((group) => (
          <Fold key={group.title} title={group.title}>
            {group.steps.map((step) => <Reveal key={step.fr} example={step} toFrench />)}
          </Fold>
        ))}
      </Fold>

      <Fold title="7. Sentence practice" id="sentences">
        <p>Translate each sentence, then reveal the answer to compare.</p>
        {sentencePractice.map((example, i) => (
          <Reveal key={example.fr} example={example} toFrench={i % 2 === 0} />
        ))}
      </Fold>

      <Fold title="8. Grammar quiz" id="quiz">
        <Quiz />
      </Fold>

      <Fold title="9. Writing exercises" id="writing">
        {writtenPractice.map((item, i) => (
          <div className="song-practice" key={item.question}>
            <p><strong>{i + 1}.</strong> {item.question}</p>
            <Fold title="Show answer">
              <p>{item.answer}</p>
            </Fold>
          </div>
        ))}
      </Fold>
    </WeekFrenchProvider>
  );
}
