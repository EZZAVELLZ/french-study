import {
  conjugationFor,
  withSubject,
  type PersonForms,
  type VerbConjugation,
} from "./conjugations";

const AVOIR_IMPERFECT: PersonForms = ["avais", "avais", "avait", "avions", "aviez", "avaient"];
const ETRE_IMPERFECT: PersonForms = ["étais", "étais", "était", "étions", "étiez", "étaient"];
const AVOIR_FUTURE: PersonForms = ["aurai", "auras", "aura", "aurons", "aurez", "auront"];
const ETRE_FUTURE: PersonForms = ["serai", "seras", "sera", "serons", "serez", "seront"];
const AVOIR_CONDITIONAL: PersonForms = ["aurais", "aurais", "aurait", "aurions", "auriez", "auraient"];
const ETRE_CONDITIONAL: PersonForms = ["serais", "serais", "serait", "serions", "seriez", "seraient"];
const CONDITIONAL_ENDINGS = ["ais", "ais", "ait", "ions", "iez", "aient"] as const;
const SUBJUNCTIVE_ENDINGS = ["e", "es", "e", "ions", "iez", "ent"] as const;
const PASSE_SIMPLE_ER = ["ai", "as", "a", "âmes", "âtes", "èrent"] as const;
const PASSE_SIMPLE_I = ["is", "is", "it", "îmes", "îtes", "irent"] as const;

export type ImperativeForms = { tu: string; nous: string; vous: string };

const SUBJUNCTIVE_IRREGULAR: Record<string, PersonForms> = {
  être: ["sois", "sois", "soit", "soyons", "soyez", "soient"],
  avoir: ["aie", "aies", "ait", "ayons", "ayez", "aient"],
  aller: ["aille", "ailles", "aille", "allions", "alliez", "aillent"],
  faire: ["fasse", "fasses", "fasse", "fassions", "fassiez", "fassent"],
  refaire: ["refasse", "refasses", "refasse", "refassions", "refassiez", "refassent"],
  défaire: ["défasse", "défasses", "défasse", "défassions", "défassiez", "défassent"],
  pouvoir: ["puisse", "puisses", "puisse", "puissions", "puissiez", "puissent"],
  savoir: ["sache", "saches", "sache", "sachions", "sachiez", "sachent"],
  vouloir: ["veuille", "veuilles", "veuille", "voulions", "vouliez", "veuillent"],
};

const IMPERATIVE_IRREGULAR: Record<string, ImperativeForms> = {
  être: { tu: "sois", nous: "soyons", vous: "soyez" },
  avoir: { tu: "aie", nous: "ayons", vous: "ayez" },
  aller: { tu: "va", nous: "allons", vous: "allez" },
  savoir: { tu: "sache", nous: "sachons", vous: "sachez" },
  vouloir: { tu: "veuille", nous: "veuillons", vous: "veuillez" },
};

const PASSE_SIMPLE_IRREGULAR: Record<string, PersonForms> = {
  être: ["fus", "fus", "fut", "fûmes", "fûtes", "furent"],
  avoir: ["eus", "eus", "eut", "eûmes", "eûtes", "eurent"],
  faire: ["fis", "fis", "fit", "fîmes", "fîtes", "firent"],
  refaire: ["refis", "refis", "refit", "refîmes", "refîtes", "refirent"],
  défaire: ["défis", "défis", "défit", "défîmes", "défîtes", "défirent"],
  élire: ["élus", "élus", "élut", "élûmes", "élûtes", "élurent"],
  rire: ["ris", "ris", "rit", "rîmes", "rîtes", "rirent"],
  sourire: ["souris", "souris", "sourit", "sourîmes", "sourîtes", "sourirent"],
  voir: ["vis", "vis", "vit", "vîmes", "vîtes", "virent"],
  mettre: ["mis", "mis", "mit", "mîmes", "mîtes", "mirent"],
  promettre: ["promis", "promis", "promit", "promîmes", "promîtes", "promirent"],
  permettre: ["permis", "permis", "permit", "permîmes", "permîtes", "permirent"],
  remettre: ["remis", "remis", "remit", "remîmes", "remîtes", "remirent"],
  prendre: ["pris", "pris", "prit", "prîmes", "prîtes", "prirent"],
  apprendre: ["appris", "appris", "apprit", "apprîmes", "apprîtes", "apprirent"],
  comprendre: ["compris", "compris", "comprit", "comprîmes", "comprîtes", "comprirent"],
  dire: ["dis", "dis", "dit", "dîmes", "dîtes", "dirent"],
  interdire: ["interdis", "interdis", "interdit", "interdîmes", "interdîtes", "interdirent"],
  venir: ["vins", "vins", "vint", "vînmes", "vîntes", "vinrent"],
  revenir: ["revins", "revins", "revint", "revînmes", "revîntes", "revinrent"],
  devenir: ["devins", "devins", "devint", "devînmes", "devîntes", "devinrent"],
  repartir: ["repartis", "repartis", "repartit", "repartîmes", "repartîtes", "repartirent"],
  tenir: ["tins", "tins", "tint", "tînmes", "tîntes", "tinrent"],
  retenir: ["retins", "retins", "retint", "retînmes", "retîntes", "retinrent"],
  maintenir: ["maintins", "maintins", "maintint", "maintînmes", "maintîntes", "maintinrent"],
  pouvoir: ["pus", "pus", "put", "pûmes", "pûtes", "purent"],
  vouloir: ["voulus", "voulus", "voulut", "voulûmes", "voulûtes", "voulurent"],
  devoir: ["dus", "dus", "dut", "dûmes", "dûtes", "durent"],
  savoir: ["sus", "sus", "sut", "sûmes", "sûtes", "surent"],
  boire: ["bus", "bus", "but", "bûmes", "bûtes", "burent"],
  lire: ["lus", "lus", "lut", "lûmes", "lûtes", "lurent"],
  croire: ["crus", "crus", "crut", "crûmes", "crûtes", "crurent"],
  connaître: ["connus", "connus", "connut", "connûmes", "connûtes", "connurent"],
  paraître: ["parus", "parus", "parut", "parûmes", "parûtes", "parurent"],
  vivre: ["vécus", "vécus", "vécut", "vécûmes", "vécûtes", "vécurent"],
  recevoir: ["reçus", "reçus", "reçut", "reçûmes", "reçûtes", "reçurent"],
  courir: ["courus", "courus", "courut", "courûmes", "courûtes", "coururent"],
  mourir: ["mourus", "mourus", "mourut", "mourûmes", "mourûtes", "moururent"],
  plaire: ["plus", "plus", "plut", "plûmes", "plûtes", "plurent"],
  résoudre: ["résolus", "résolus", "résolut", "résolûmes", "résolûtes", "résolurent"],
  naître: ["naquis", "naquis", "naquit", "naquîmes", "naquîtes", "naquirent"],
  écrire: ["écrivis", "écrivis", "écrivit", "écrivîmes", "écrivîtes", "écrivirent"],
  décrire: ["décrivis", "décrivis", "décrivit", "décrivîmes", "décrivîtes", "décrivirent"],
  inscrire: ["inscrivis", "inscrivis", "inscrivit", "inscrivîmes", "inscrivîtes", "inscrivirent"],
  conduire: ["conduisis", "conduisis", "conduisit", "conduisîmes", "conduisîtes", "conduisirent"],
  construire: ["construisis", "construisis", "construisit", "construisîmes", "construisîtes", "construisirent"],
  produire: ["produisis", "produisis", "produisit", "produisîmes", "produisîtes", "produisirent"],
  traduire: ["traduisis", "traduisis", "traduisit", "traduisîmes", "traduisîtes", "traduisirent"],
  réduire: ["réduisis", "réduisis", "réduisit", "réduisîmes", "réduisîtes", "réduisirent"],
};

function verbOrThrow(infinitive: string): VerbConjugation {
  const verb = conjugationFor(infinitive);
  if (!verb) throw new Error(`Missing conjugation for ${infinitive}`);
  return verb;
}

function withEndings(stem: string, endings: readonly string[]): PersonForms {
  return endings.map((ending) => `${stem}${ending}`) as unknown as PersonForms;
}

export function conditionalForms(verb: VerbConjugation): PersonForms {
  if (verb.conditional) return verb.conditional;
  if (!verb.future) throw new Error(`Missing future for ${verb.infinitive}`);
  const stem = verb.future[0].slice(0, -2);
  return withEndings(stem, CONDITIONAL_ENDINGS);
}

export function subjunctiveForms(verb: VerbConjugation): PersonForms {
  if (SUBJUNCTIVE_IRREGULAR[verb.infinitive]) return SUBJUNCTIVE_IRREGULAR[verb.infinitive];
  if (verb.subjunctive) return verb.subjunctive;
  const ils = verb.present[5];
  if (!ils.endsWith("ent")) throw new Error(`Cannot form subjunctive for ${verb.infinitive}`);
  const stem = ils.slice(0, -3);
  const nousStem = verb.imperfect[3].endsWith("ions") ? verb.imperfect[3].slice(0, -4) : verb.imperfect[3];
  return [
    `${stem}${SUBJUNCTIVE_ENDINGS[0]}`,
    `${stem}${SUBJUNCTIVE_ENDINGS[1]}`,
    `${stem}${SUBJUNCTIVE_ENDINGS[2]}`,
    `${nousStem}${SUBJUNCTIVE_ENDINGS[3]}`,
    `${nousStem}${SUBJUNCTIVE_ENDINGS[4]}`,
    `${stem}${SUBJUNCTIVE_ENDINGS[5]}`,
  ];
}

export function imperativeForms(verb: VerbConjugation): ImperativeForms {
  const irregular = IMPERATIVE_IRREGULAR[verb.infinitive];
  if (irregular) return irregular;
  let tu = verb.present[1];
  if (tu.endsWith("es")) tu = tu.slice(0, -1);
  return { tu, nous: verb.present[3], vous: verb.present[4] };
}

function erPasseSimple(infinitive: string): PersonForms {
  const stem = infinitive.slice(0, -2);
  return PASSE_SIMPLE_ER.map((ending, index) => {
    if (infinitive.endsWith("ger") && index < 5) return `${stem}e${ending}`;
    if (infinitive.endsWith("cer") && index < 5) return `${stem.slice(0, -1)}ç${ending}`;
    return `${stem}${ending}`;
  }) as unknown as PersonForms;
}

function iPasseSimple(stem: string): PersonForms {
  return withEndings(stem, PASSE_SIMPLE_I);
}

export function passeSimpleForms(verb: VerbConjugation): PersonForms {
  const irregular = PASSE_SIMPLE_IRREGULAR[verb.infinitive];
  if (irregular) return irregular;
  if (verb.infinitive.endsWith("er")) return erPasseSimple(verb.infinitive);
  if (verb.present[3].endsWith("issons")) return iPasseSimple(verb.infinitive.slice(0, -2));
  if (verb.infinitive.endsWith("re")) {
    const stem = verb.infinitive.slice(0, -2);
    if (verb.present[0] === `${stem}s` && verb.participle === `${stem}u`) return iPasseSimple(stem);
  }
  if (verb.present[3].endsWith("ons")) return iPasseSimple(verb.present[3].slice(0, -3));
  throw new Error(`Cannot form passé simple for ${verb.infinitive}`);
}

function auxiliaryImperfect(verb: VerbConjugation): PersonForms {
  return verb.auxiliary === "être" ? ETRE_IMPERFECT : AVOIR_IMPERFECT;
}

function auxiliaryFuture(verb: VerbConjugation): PersonForms {
  return verb.auxiliary === "être" ? ETRE_FUTURE : AVOIR_FUTURE;
}

export function compoundPhrase(subject: string, auxiliary: string, participle: string): string {
  return `${withSubject(subject, auxiliary)} ${participle}`;
}

export function agreedParticiple(verb: VerbConjugation, index: number): string {
  if (verb.auxiliary !== "être" || !verb.agreement) return verb.participle;
  const { m, f, mp, fp } = verb.agreement;
  if (index === 0 || index === 1) return `${m} / ${f}`;
  if (index === 2) return m;
  if (index === 3) return `${mp} / ${fp}`;
  if (index === 4) return `${m} / ${f} / ${mp} / ${fp}`;
  return mp;
}

export function compoundRows(
  verb: VerbConjugation,
  auxiliary: PersonForms,
): { subject: string; form: string }[] {
  if (verb.auxiliary !== "être" || !verb.agreement) {
    return ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"].map((subject, index) => ({
      subject,
      form: compoundPhrase(
        subject === "il/elle/on" ? "il" : subject === "ils/elles" ? "ils" : subject,
        auxiliary[index],
        verb.participle,
      ),
    }));
  }
  const { m, f, mp, fp } = verb.agreement;
  return [
    { subject: "je", form: `${compoundPhrase("je", auxiliary[0], m)} / ${f}` },
    { subject: "tu", form: `${compoundPhrase("tu", auxiliary[1], m)} / ${f}` },
    { subject: "il", form: compoundPhrase("il", auxiliary[2], m) },
    { subject: "elle", form: compoundPhrase("elle", auxiliary[2], f) },
    { subject: "on", form: compoundPhrase("on", auxiliary[2], m) },
    { subject: "nous", form: `${compoundPhrase("nous", auxiliary[3], mp)} / ${fp}` },
    { subject: "vous", form: `${compoundPhrase("vous", auxiliary[4], m)} / ${f} / ${mp} / ${fp}` },
    { subject: "ils", form: compoundPhrase("ils", auxiliary[5], mp) },
    { subject: "elles", form: compoundPhrase("elles", auxiliary[5], fp) },
  ];
}

export function plusQueParfaitAuxiliary(verb: VerbConjugation): PersonForms {
  return auxiliaryImperfect(verb);
}

export function futurAnterieurAuxiliary(verb: VerbConjugation): PersonForms {
  return auxiliaryFuture(verb);
}

export function conditionnelPasseAuxiliary(verb: VerbConjugation): PersonForms {
  return verb.auxiliary === "être" ? ETRE_CONDITIONAL : AVOIR_CONDITIONAL;
}

export function formsForStudyVerb(infinitive: string) {
  const verb = verbOrThrow(infinitive);
  return {
    verb,
    conditional: conditionalForms(verb),
    subjunctive: subjunctiveForms(verb),
    imperative: imperativeForms(verb),
    passeSimple: passeSimpleForms(verb),
  };
}

