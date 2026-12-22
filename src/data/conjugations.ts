export const SUBJECTS = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"] as const;

export type PersonForms = readonly [string, string, string, string, string, string];

export type ParticipleAgreement = {
  m: string;
  f: string;
  mp: string;
  fp: string;
};

export type VerbConjugation = {
  infinitive: string;
  present: PersonForms;
  imperfect: PersonForms;
  auxiliary: "avoir" | "être";
  participle: string;
  agreement?: ParticipleAgreement;
  note?: string;
};

const AVOIR_PRESENT: PersonForms = ["ai", "as", "a", "avons", "avez", "ont"];
const ETRE_PRESENT: PersonForms = ["suis", "es", "est", "sommes", "êtes", "sont"];
const ALLER_PRESENT: PersonForms = ["vais", "vas", "va", "allons", "allez", "vont"];

export const VERB_CONJUGATIONS: Record<string, VerbConjugation> = {
  aller: {
    infinitive: "aller",
    present: ["vais", "vas", "va", "allons", "allez", "vont"],
    imperfect: ["allais", "allais", "allait", "allions", "alliez", "allaient"],
    auxiliary: "être",
    participle: "allé",
    agreement: { m: "allé", f: "allée", mp: "allés", fp: "allées" },
  },
  être: {
    infinitive: "être",
    present: ["suis", "es", "est", "sommes", "êtes", "sont"],
    imperfect: ["étais", "étais", "était", "étions", "étiez", "étaient"],
    auxiliary: "avoir",
    participle: "été",
  },
  avoir: {
    infinitive: "avoir",
    present: ["ai", "as", "a", "avons", "avez", "ont"],
    imperfect: ["avais", "avais", "avait", "avions", "aviez", "avaient"],
    auxiliary: "avoir",
    participle: "eu",
  },
  faire: {
    infinitive: "faire",
    present: ["fais", "fais", "fait", "faisons", "faites", "font"],
    imperfect: ["faisais", "faisais", "faisait", "faisions", "faisiez", "faisaient"],
    auxiliary: "avoir",
    participle: "fait",
  },
  prendre: {
    infinitive: "prendre",
    present: ["prends", "prends", "prend", "prenons", "prenez", "prennent"],
    imperfect: ["prenais", "prenais", "prenait", "prenions", "preniez", "prenaient"],
    auxiliary: "avoir",
    participle: "pris",
  },
  vouloir: {
    infinitive: "vouloir",
    present: ["veux", "veux", "veut", "voulons", "voulez", "veulent"],
    imperfect: ["voulais", "voulais", "voulait", "voulions", "vouliez", "voulaient"],
    auxiliary: "avoir",
    participle: "voulu",
  },
  pouvoir: {
    infinitive: "pouvoir",
    present: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"],
    imperfect: ["pouvais", "pouvais", "pouvait", "pouvions", "pouviez", "pouvaient"],
    auxiliary: "avoir",
    participle: "pu",
    note: "In a question, je peux can also be puis-je.",
  },
  devoir: {
    infinitive: "devoir",
    present: ["dois", "dois", "doit", "devons", "devez", "doivent"],
    imperfect: ["devais", "devais", "devait", "devions", "deviez", "devaient"],
    auxiliary: "avoir",
    participle: "dû",
  },
  dire: {
    infinitive: "dire",
    present: ["dis", "dis", "dit", "disons", "dites", "disent"],
    imperfect: ["disais", "disais", "disait", "disions", "disiez", "disaient"],
    auxiliary: "avoir",
    participle: "dit",
  },
  venir: {
    infinitive: "venir",
    present: ["viens", "viens", "vient", "venons", "venez", "viennent"],
    imperfect: ["venais", "venais", "venait", "venions", "veniez", "venaient"],
    auxiliary: "être",
    participle: "venu",
    agreement: { m: "venu", f: "venue", mp: "venus", fp: "venues" },
  },
  parler: {
    infinitive: "parler",
    present: ["parle", "parles", "parle", "parlons", "parlez", "parlent"],
    imperfect: ["parlais", "parlais", "parlait", "parlions", "parliez", "parlaient"],
    auxiliary: "avoir",
    participle: "parlé",
  },
  manger: {
    infinitive: "manger",
    present: ["mange", "manges", "mange", "mangeons", "mangez", "mangent"],
    imperfect: ["mangeais", "mangeais", "mangeait", "mangions", "mangiez", "mangeaient"],
    auxiliary: "avoir",
    participle: "mangé",
  },
  boire: {
    infinitive: "boire",
    present: ["bois", "bois", "boit", "buvons", "buvez", "boivent"],
    imperfect: ["buvais", "buvais", "buvait", "buvions", "buviez", "buvaient"],
    auxiliary: "avoir",
    participle: "bu",
  },
  dormir: {
    infinitive: "dormir",
    present: ["dors", "dors", "dort", "dormons", "dormez", "dorment"],
    imperfect: ["dormais", "dormais", "dormait", "dormions", "dormiez", "dormaient"],
    auxiliary: "avoir",
    participle: "dormi",
  },
  lire: {
    infinitive: "lire",
    present: ["lis", "lis", "lit", "lisons", "lisez", "lisent"],
    imperfect: ["lisais", "lisais", "lisait", "lisions", "lisiez", "lisaient"],
    auxiliary: "avoir",
    participle: "lu",
  },
  écrire: {
    infinitive: "écrire",
    present: ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"],
    imperfect: ["écrivais", "écrivais", "écrivait", "écrivions", "écriviez", "écrivaient"],
    auxiliary: "avoir",
    participle: "écrit",
  },
  voir: {
    infinitive: "voir",
    present: ["vois", "vois", "voit", "voyons", "voyez", "voient"],
    imperfect: ["voyais", "voyais", "voyait", "voyions", "voyiez", "voyaient"],
    auxiliary: "avoir",
    participle: "vu",
  },
  savoir: {
    infinitive: "savoir",
    present: ["sais", "sais", "sait", "savons", "savez", "savent"],
    imperfect: ["savais", "savais", "savait", "savions", "saviez", "savaient"],
    auxiliary: "avoir",
    participle: "su",
  },
  connaître: {
    infinitive: "connaître",
    present: ["connais", "connais", "connaît", "connaissons", "connaissez", "connaissent"],
    imperfect: ["connaissais", "connaissais", "connaissait", "connaissions", "connaissiez", "connaissaient"],
    auxiliary: "avoir",
    participle: "connu",
  },
  mettre: {
    infinitive: "mettre",
    present: ["mets", "mets", "met", "mettons", "mettez", "mettent"],
    imperfect: ["mettais", "mettais", "mettait", "mettions", "mettiez", "mettaient"],
    auxiliary: "avoir",
    participle: "mis",
  },
  partir: {
    infinitive: "partir",
    present: ["pars", "pars", "part", "partons", "partez", "partent"],
    imperfect: ["partais", "partais", "partait", "partions", "partiez", "partaient"],
    auxiliary: "être",
    participle: "parti",
    agreement: { m: "parti", f: "partie", mp: "partis", fp: "parties" },
    note: "Partir takes être when it means to leave.",
  },
  sortir: {
    infinitive: "sortir",
    present: ["sors", "sors", "sort", "sortons", "sortez", "sortent"],
    imperfect: ["sortais", "sortais", "sortait", "sortions", "sortiez", "sortaient"],
    auxiliary: "être",
    participle: "sorti",
    agreement: { m: "sorti", f: "sortie", mp: "sortis", fp: "sorties" },
    note: "Sortir takes être when it means to go out. With a direct object it takes avoir: j'ai sorti les clés.",
  },
  arriver: {
    infinitive: "arriver",
    present: ["arrive", "arrives", "arrive", "arrivons", "arrivez", "arrivent"],
    imperfect: ["arrivais", "arrivais", "arrivait", "arrivions", "arriviez", "arrivaient"],
    auxiliary: "être",
    participle: "arrivé",
    agreement: { m: "arrivé", f: "arrivée", mp: "arrivés", fp: "arrivées" },
  },
  rester: {
    infinitive: "rester",
    present: ["reste", "restes", "reste", "restons", "restez", "restent"],
    imperfect: ["restais", "restais", "restait", "restions", "restiez", "restaient"],
    auxiliary: "être",
    participle: "resté",
    agreement: { m: "resté", f: "restée", mp: "restés", fp: "restées" },
  },
  trouver: {
    infinitive: "trouver",
    present: ["trouve", "trouves", "trouve", "trouvons", "trouvez", "trouvent"],
    imperfect: ["trouvais", "trouvais", "trouvait", "trouvions", "trouviez", "trouvaient"],
    auxiliary: "avoir",
    participle: "trouvé",
  },
  chercher: {
    infinitive: "chercher",
    present: ["cherche", "cherches", "cherche", "cherchons", "cherchez", "cherchent"],
    imperfect: ["cherchais", "cherchais", "cherchait", "cherchions", "cherchiez", "cherchaient"],
    auxiliary: "avoir",
    participle: "cherché",
  },
  donner: {
    infinitive: "donner",
    present: ["donne", "donnes", "donne", "donnons", "donnez", "donnent"],
    imperfect: ["donnais", "donnais", "donnait", "donnions", "donniez", "donnaient"],
    auxiliary: "avoir",
    participle: "donné",
  },
  demander: {
    infinitive: "demander",
    present: ["demande", "demandes", "demande", "demandons", "demandez", "demandent"],
    imperfect: ["demandais", "demandais", "demandait", "demandions", "demandiez", "demandaient"],
    auxiliary: "avoir",
    participle: "demandé",
  },
  répondre: {
    infinitive: "répondre",
    present: ["réponds", "réponds", "répond", "répondons", "répondez", "répondent"],
    imperfect: ["répondais", "répondais", "répondait", "répondions", "répondiez", "répondaient"],
    auxiliary: "avoir",
    participle: "répondu",
  },
  attendre: {
    infinitive: "attendre",
    present: ["attends", "attends", "attend", "attendons", "attendez", "attendent"],
    imperfect: ["attendais", "attendais", "attendait", "attendions", "attendiez", "attendaient"],
    auxiliary: "avoir",
    participle: "attendu",
  },
  ouvrir: {
    infinitive: "ouvrir",
    present: ["ouvre", "ouvres", "ouvre", "ouvrons", "ouvrez", "ouvrent"],
    imperfect: ["ouvrais", "ouvrais", "ouvrait", "ouvrions", "ouvriez", "ouvraient"],
    auxiliary: "avoir",
    participle: "ouvert",
  },
  fermer: {
    infinitive: "fermer",
    present: ["ferme", "fermes", "ferme", "fermons", "fermez", "ferment"],
    imperfect: ["fermais", "fermais", "fermait", "fermions", "fermiez", "fermaient"],
    auxiliary: "avoir",
    participle: "fermé",
  },
  commencer: {
    infinitive: "commencer",
    present: ["commence", "commences", "commence", "commençons", "commencez", "commencent"],
    imperfect: ["commençais", "commençais", "commençait", "commencions", "commenciez", "commençaient"],
    auxiliary: "avoir",
    participle: "commencé",
  },
  finir: {
    infinitive: "finir",
    present: ["finis", "finis", "finit", "finissons", "finissez", "finissent"],
    imperfect: ["finissais", "finissais", "finissait", "finissions", "finissiez", "finissaient"],
    auxiliary: "avoir",
    participle: "fini",
  },
  choisir: {
    infinitive: "choisir",
    present: ["choisis", "choisis", "choisit", "choisissons", "choisissez", "choisissent"],
    imperfect: ["choisissais", "choisissais", "choisissait", "choisissions", "choisissiez", "choisissaient"],
    auxiliary: "avoir",
    participle: "choisi",
  },
  comprendre: {
    infinitive: "comprendre",
    present: ["comprends", "comprends", "comprend", "comprenons", "comprenez", "comprennent"],
    imperfect: ["comprenais", "comprenais", "comprenait", "comprenions", "compreniez", "comprenaient"],
    auxiliary: "avoir",
    participle: "compris",
  },
  apprendre: {
    infinitive: "apprendre",
    present: ["apprends", "apprends", "apprend", "apprenons", "apprenez", "apprennent"],
    imperfect: ["apprenais", "apprenais", "apprenait", "apprenions", "appreniez", "apprenaient"],
    auxiliary: "avoir",
    participle: "appris",
  },
  vivre: {
    infinitive: "vivre",
    present: ["vis", "vis", "vit", "vivons", "vivez", "vivent"],
    imperfect: ["vivais", "vivais", "vivait", "vivions", "viviez", "vivaient"],
    auxiliary: "avoir",
    participle: "vécu",
  },
  croire: {
    infinitive: "croire",
    present: ["crois", "crois", "croit", "croyons", "croyez", "croient"],
    imperfect: ["croyais", "croyais", "croyait", "croyions", "croyiez", "croyaient"],
    auxiliary: "avoir",
    participle: "cru",
  },
  suivre: {
    infinitive: "suivre",
    present: ["suis", "suis", "suit", "suivons", "suivez", "suivent"],
    imperfect: ["suivais", "suivais", "suivait", "suivions", "suiviez", "suivaient"],
    auxiliary: "avoir",
    participle: "suivi",
  },
};

export type WeekTense = "present" | "passe-compose" | "futur-proche" | "imparfait";

export function tensesForWeek(week: number): WeekTense[] {
  if (week === 1) return ["present"];
  if (week === 2) return ["passe-compose", "futur-proche", "present"];
  if (week === 3) return ["imparfait", "present"];
  return ["present"];
}

export function tenseLabel(tense: WeekTense): string {
  if (tense === "present") return "Present";
  if (tense === "passe-compose") return "Passé composé";
  if (tense === "futur-proche") return "Futur proche";
  return "Imparfait";
}

function startsWithVowelSound(form: string): boolean {
  return /^[aeiouàâäéèêëîïôùûüh]/i.test(form);
}

export function withSubject(subject: string, form: string): string {
  if (subject === "je" && startsWithVowelSound(form)) return `j'${form}`;
  return `${subject} ${form}`;
}

function agreedParticiple(verb: VerbConjugation, index: number): string {
  if (!verb.agreement) return verb.participle;
  const { m, f, mp, fp } = verb.agreement;
  if (index === 0 || index === 1) return `${m} / ${f}`;
  if (index === 2) return `il ${m} · elle ${f} · on ${m}`;
  if (index === 3) return `${mp} / ${fp}`;
  if (index === 4) return `${m} / ${f} / ${mp} / ${fp}`;
  return `ils ${mp} · elles ${fp}`;
}

export function formsForTense(verb: VerbConjugation, tense: WeekTense): string[] {
  if (tense === "present") {
    return SUBJECTS.map((subject, index) => withSubject(subject, verb.present[index]));
  }
  if (tense === "imparfait") {
    return SUBJECTS.map((subject, index) => withSubject(subject, verb.imperfect[index]));
  }
  if (tense === "futur-proche") {
    return SUBJECTS.map((subject, index) => `${withSubject(subject, ALLER_PRESENT[index])} ${verb.infinitive}`);
  }
  const auxiliary = verb.auxiliary === "être" ? ETRE_PRESENT : AVOIR_PRESENT;
  return SUBJECTS.map((subject, index) => {
    const aux = withSubject(subject, auxiliary[index]);
    if (verb.auxiliary === "être" && verb.agreement) {
      if (index === 2) return `il est ${verb.agreement.m} · elle est ${verb.agreement.f} · on est ${verb.agreement.m}`;
      if (index === 5) return `ils sont ${verb.agreement.mp} · elles sont ${verb.agreement.fp}`;
      return `${aux} ${agreedParticiple(verb, index)}`;
    }
    return `${aux} ${verb.participle}`;
  });
}

export function conjugationFor(french: string): VerbConjugation | undefined {
  return VERB_CONJUGATIONS[french];
}
