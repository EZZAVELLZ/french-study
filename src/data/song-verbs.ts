export type SongVerb = {
  infinitive: string;
  en: string;
  irregular: boolean;
  auxiliary: "avoir" | "être";
  participle: string;
  present: string[];
  futureStem: string;
  pastSimple: string[];
  imperfectStem?: string;
  subjunctive?: string[];
  imperative?: string[];
  reflexive?: boolean;
  core?: boolean;
  note?: string;
  family?: string;
};

const split = (s: string) => s.split(" ");

function regular(infinitive: string, en: string, family: string, note?: string): SongVerb {
  const reflexive = infinitive.startsWith("se ") || infinitive.startsWith("s'");
  const base = reflexive ? infinitive.replace(/^se |^s'/, "") : infinitive;
  if (base.endsWith("ir")) {
    const s = base.slice(0, -2);
    return {
      infinitive, en, irregular: false, auxiliary: reflexive ? "être" : "avoir",
      participle: s + "i",
      present: [s + "is", s + "is", s + "it", s + "issons", s + "issez", s + "issent"],
      futureStem: base,
      pastSimple: [s + "is", s + "is", s + "it", s + "îmes", s + "îtes", s + "irent"],
      reflexive, note, family,
    };
  }
  const s = base.slice(0, -2);
  const soft = s.endsWith("c") ? s.slice(0, -1) + "ç" : s.endsWith("g") ? s + "e" : s;
  return {
    infinitive, en, irregular: false, auxiliary: reflexive ? "être" : "avoir",
    participle: s + "é",
    present: [s + "e", s + "es", s + "e", soft + "ons", s + "ez", s + "ent"],
    futureStem: base,
    pastSimple: [soft + "ai", soft + "as", soft + "a", soft + "âmes", soft + "âtes", s + "èrent"],
    reflexive, note, family,
  };
}

function irregular(
  infinitive: string, en: string, present: string, futureStem: string, participle: string,
  pastSimple: string, extra: Partial<SongVerb> = {},
): SongVerb {
  return {
    infinitive, en, irregular: true, auxiliary: "avoir", participle,
    present: split(present), futureStem, pastSimple: split(pastSimple), ...extra,
  };
}

const DIRE = irregular("dire", "to say; to tell", "dis dis dit disons dites disent", "dir", "dit",
  "dis dis dit dîmes dîtes dirent", {
    core: true,
    note: "The vous form is dites. Dire quelque chose à quelqu'un: the person receiving the words is an indirect object, as in je te dis la vérité.",
    family: "redire, contredire, interdire, prédire, le dicton (saying)",
  });
const VENIR = irregular("venir", "to come", "viens viens vient venons venez viennent", "viendr", "venu",
  "vins vins vint vînmes vîntes vinrent", {
    core: true, auxiliary: "être",
    note: "Compound tenses use être, and the participle agrees with the subject. Venir de + infinitive means to have just done something.",
    family: "revenir, devenir, prévenir, la venue",
  });
const SORTIR = irregular("sortir", "to go out", "sors sors sort sortons sortez sortent", "sortir", "sorti",
  "sortis sortis sortit sortîmes sortîtes sortirent", {
    core: true, auxiliary: "être",
    note: "When sortir means to go out, it uses être: elle est sortie.",
    family: "la sortie, ressortir",
  });
const ASSEOIR = irregular("s'asseoir", "to sit down", "assieds assieds assied asseyons asseyez asseyent", "assiér", "assis",
  "assis assis assit assîmes assîtes assirent", {
    core: true, auxiliary: "être", reflexive: true,
    note: "Reflexive verbs use être. Assis agrees with the subject: assis, assise, assis, assises. An alternative conjugation is given under s'asseoir (alternative forms).",
    family: "asseoir (to seat), assis (seated), se rasseoir (to sit down again)",
  });

function derived(base: SongVerb, prefix: string, en: string, extra: Partial<SongVerb> = {}): SongVerb {
  return {
    ...base,
    infinitive: prefix + base.infinitive,
    en,
    core: false,
    present: base.present.map((f) => prefix + f),
    futureStem: prefix + base.futureStem,
    participle: prefix + base.participle,
    pastSimple: base.pastSimple.map((f) => prefix + f),
    note: undefined,
    family: undefined,
    ...extra,
  };
}

const ETRE = irregular("être", "to be", "suis es est sommes êtes sont", "ser", "été",
  "fus fus fut fûmes fûtes furent", {
    imperfectStem: "ét",
    subjunctive: split("sois sois soit soyons soyez soient"),
    imperative: split("sois soyons soyez"),
    family: "l'être (being)",
    note: "Auxiliary for venir, sortir (to go out) and all reflexive verbs.",
  });
const AVOIR = irregular("avoir", "to have", "ai as a avons avez ont", "aur", "eu",
  "eus eus eut eûmes eûtes eurent", {
    subjunctive: split("aie aies ait ayons ayez aient"),
    imperative: split("aie ayons ayez"),
    family: "il y a (there is, there are)",
    note: "Auxiliary for dire, oublier and most other verbs.",
  });
const ALLER = irregular("aller", "to go", "vais vas va allons allez vont", "ir", "allé",
  "allai allas alla allâmes allâtes allèrent", {
    auxiliary: "être",
    subjunctive: split("aille ailles aille allions alliez aillent"),
    imperative: split("va allons allez"),
    note: "Aller + infinitive forms the futur proche.",
    family: "s'en aller (to leave), l'aller (outward journey)",
  });

export const SONG_VERBS: SongVerb[] = [
  DIRE,
  VENIR,
  SORTIR,
  { ...regular("oublier", "to forget", "l'oubli, oublieux, inoubliable", "The stem ends in i, so imparfait and subjunctive nous and vous forms have two i's: nous oubliions, vous oubliiez. Oublier de + infinitive means to forget to do something."), core: true },
  ASSEOIR,
  {
    ...ASSEOIR,
    infinitive: "s'asseoir",
    en: "to sit down (alternative forms)",
    present: split("assois assois assoit assoyons assoyez assoient"),
    futureStem: "assoir",
    note: "Both sets of forms are correct. The forms with assey- are common in everyday French.",
  },
  { ...regular("danser", "to dance", "la danse, danseur, danseuse, dansant", "This verb appears in the title of the song."), core: true },
  { ...SORTIR, en: "to take out", auxiliary: "avoir", core: false, note: "With a direct object, sortir uses avoir: j'ai sorti les clés (I took out the keys)." },
  regular("étudier", "to study", "l'étude, étudiant, étudiante, studieux"),
  regular("travailler", "to work", "le travail, les travaux, travailleur"),
  regular("taffer", "to work (slang)", "le taf"),
  regular("dépenser", "to spend", "la dépense, dépensier"),
  regular("créditer", "to credit an account", "le crédit, créditeur"),
  irregular("devoir", "to have to; to owe", "dois dois doit devons devez doivent", "devr", "dû",
    "dus dus dut dûmes dûtes durent", {
      family: "le devoir (duty, homework), la dette, le débiteur",
      note: "The masculine singular participle dû has a circumflex. The other forms are due, dus and dues.",
    }),
  regular("s'endetter", "to get into debt", "la dette, endetté"),
  regular("rembourser", "to repay", "le remboursement"),
  regular("emprunter", "to borrow", "l'emprunt (loan, borrowing)"),
  regular("aimer", "to love; to like", "l'amour, amoureux"),
  regular("divorcer", "to get divorced", "le divorce, divorcé", "The c becomes ç before a or o to keep the soft sound: nous divorçons."),
  regular("approcher", "to approach", "proche, la proximité"),
  regular("se rapprocher", "to get closer", "proche, le rapprochement"),
  regular("fatiguer", "to tire; to make tired", "la fatigue, fatigué, fatigant"),
  regular("se fatiguer", "to get tired", "la fatigue"),
  regular("réveiller", "to wake someone up", "le réveil, éveiller"),
  regular("se réveiller", "to wake up", "le réveil"),
  regular("veiller", "to stay up; to keep watch", "la veille, la veillée"),
  regular("assourdir", "to deafen", "sourd, la surdité, assourdissant"),
  derived(DIRE, "re", "to say again"),
  derived(DIRE, "contre", "to contradict", { present: split("contredis contredis contredit contredisons contredisez contredisent") }),
  derived(DIRE, "inter", "to forbid", { present: split("interdis interdis interdit interdisons interdisez interdisent") }),
  derived(DIRE, "pré", "to predict", { present: split("prédis prédis prédit prédisons prédisez prédisent") }),
  derived(VENIR, "re", "to come back"),
  derived(VENIR, "de", "to become"),
  derived(VENIR, "pré", "to warn", { auxiliary: "avoir", note: "Prévenir takes a direct object and uses avoir: je t'ai prévenu." }),
  derived(SORTIR, "res", "to go out again"),
  regular("merder", "to mess up (vulgar)", "la merde, merdique"),
  regular("emmerder", "to annoy (vulgar)", "la merde"),
  ETRE,
  AVOIR,
  ALLER,
];

export type SongTense = { name: string; hint: string; rows: { subject: string; form: string }[] };

const SUBJECTS = ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"];
const REFLEXIVE = ["me", "te", "se", "nous", "vous", "se"];

function add(stem: string, endings: string[]) {
  return endings.map((ending) => stem + ending);
}

function participles(v: SongVerb) {
  const p = v.participle;
  if (p === "dû") return { m: "dû", f: "due", mp: "dus", fp: "dues" };
  const m = p;
  const f = p + "e";
  const mp = /[sx]$/.test(p) ? p : p + "s";
  const fp = p + "es";
  return { m, f, mp, fp };
}

function vowel(s: string) {
  return /^[aeiouyàâéèêëîïôûœ]/i.test(s);
}

function attach(pronoun: string, rest: string) {
  if (["je", "me", "te", "se"].includes(pronoun) && vowel(rest)) return pronoun[0] + "'" + rest;
  return pronoun + " " + rest;
}

export function courseConjugations(v: SongVerb): SongTense[] {
  const base = v.infinitive.replace(/^se |^s'/, "");
  const nous = v.present[3].replace(/ons$/, "");
  const impStem = v.imperfectStem ?? nous;
  let imperfect: string[];
  if (v.imperfectStem) {
    imperfect = add(impStem, ["ais", "ais", "ait", "ions", "iez", "aient"]);
  } else {
    const plain = impStem.endsWith("ç") ? impStem.slice(0, -1) + "c" : impStem;
    imperfect = [impStem + "ais", impStem + "ais", impStem + "ait", plain + "ions", plain + "iez", impStem + "aient"];
  }
  const future = add(v.futureStem, ["ai", "as", "a", "ons", "ez", "ont"]);
  const conditional = add(v.futureStem, ["ais", "ais", "ait", "ions", "iez", "aient"]);
  const third = v.present[5].replace(/ent$/, "");
  const subjunctive = v.subjunctive ?? [third + "e", third + "es", third + "e", imperfect[3], imperfect[4], third + "ent"];

  const ps = v.pastSimple;
  const psStem = ps[0].slice(0, -2);
  const psVowel = ps[0].slice(-2, -1);
  const circumflex: Record<string, string> = { a: "â", i: "î", u: "û" };
  const imperfectSubjunctive = [
    psStem + psVowel + "sse",
    psStem + psVowel + "sses",
    psVowel === "n" ? ps[0].slice(0, -3) + "înt" : psStem + circumflex[psVowel] + "t",
    psStem + psVowel + "ssions",
    psStem + psVowel + "ssiez",
    psStem + psVowel + "ssent",
  ];
  // For -er verbs the first passé simple form ends in -ai.
  if (ps[0].endsWith("ai") && !v.irregular || base === "aller") {
    const s = ps[0].slice(0, -2);
    const plain = s.endsWith("ç") ? s.slice(0, -1) + "c" : s;
    imperfectSubjunctive.splice(0, 6, s + "asse", s + "asses", s + "ât", plain + "assions", plain + "assiez", s + "assent");
  }

  const aux = v.auxiliary === "être" ? ETRE : AVOIR;
  const auxImperfect = v.auxiliary === "être"
    ? split("étais étais était étions étiez étaient")
    : split("avais avais avait avions aviez avaient");
  const auxFuture = add(aux.futureStem, ["ai", "as", "a", "ons", "ez", "ont"]);
  const auxConditional = add(aux.futureStem, ["ais", "ais", "ait", "ions", "iez", "aient"]);

  const pp = participles(v);
  function participle(i: number) {
    if (v.auxiliary !== "être") return v.participle;
    if (i === 0 || i === 1) return `${pp.m} (${pp.f})`;
    if (i === 2) return `${pp.m} (${pp.f})`;
    return `${pp.mp} (${pp.fp})`;
  }

  function rows(forms: string[], compound = false, prefix = "") {
    return forms.map((form, i) => {
      let body = compound ? `${form} ${participle(i)}` : form;
      if (v.reflexive) body = attach(REFLEXIVE[i], body);
      const subject = SUBJECTS[i];
      let text: string;
      if (i === 0) text = attach("je", body);
      else text = `${subject} ${body}`;
      if (prefix) {
        if (i === 0 && vowel(body)) text = `que ${attach("je", body)}`;
        else if (i === 2) text = `qu'il / qu'elle / qu'on ${body}`;
        else if (i === 5) text = `qu'ils / qu'elles ${body}`;
        else text = `que ${text}`;
      }
      return { subject, form: text };
    });
  }

  const tuImperative = !v.irregular && base.endsWith("er") ? v.present[0] : v.present[1];
  const imperative = v.imperative ?? [tuImperative, v.present[3], v.present[4]];
  const impSubjects = ["tu", "nous", "vous"];
  const impReflexive = ["toi", "nous", "vous"];
  const negativeReflexive = ["te", "nous", "vous"];

  function negative(text: string) {
    return (vowel(text) ? "n'" : "ne ") + text + " pas";
  }

  const imperativeRows = imperative.map((form, i) => ({
    subject: impSubjects[i],
    form: v.reflexive ? `${form}-${impReflexive[i]}` : form,
  }));
  const negativeImperative = imperative.map((form, i) => ({
    subject: impSubjects[i],
    form: negative(v.reflexive ? attach(negativeReflexive[i], form) : form),
  }));

  const presentParticiple = base === "être" ? "étant" : base === "avoir" ? "ayant" : impStem + "ant";
  const gerund = v.reflexive ? attach("se", presentParticiple) : presentParticiple;
  const pastInfinitive = v.reflexive
    ? `s'être ${pp.m} (${pp.f})`
    : `${v.auxiliary} ${v.participle}`;
  const compoundParticiple = v.reflexive
    ? `s'étant ${pp.m} (${pp.f})`
    : `${v.auxiliary === "être" ? "étant" : "ayant"} ${v.participle}`;

  return [
    { name: "Présent", hint: "Present: what happens now or regularly, and general truths.", rows: rows(v.present) },
    { name: "Passé composé", hint: "Completed past: I said, I came.", rows: rows(aux.present, true) },
    { name: "Imparfait", hint: "Past description or habit: I used to say, I was saying.", rows: rows(imperfect) },
    { name: "Plus-que-parfait", hint: "An action before another past action: I had said.", rows: rows(auxImperfect, true) },
    { name: "Futur proche", hint: "Near future: aller + infinitive, I am going to say.", rows: ALLER.present.map((f, i) => {
        const infinitive = v.reflexive ? attach(REFLEXIVE[i], base) : base;
        const body = `${f} ${infinitive}`;
        return { subject: SUBJECTS[i], form: i === 0 ? attach("je", body) : `${SUBJECTS[i]} ${body}` };
      }) },
    { name: "Futur simple", hint: "Future: I will say.", rows: rows(future) },
    { name: "Futur antérieur", hint: "An action completed before a future point: I will have said.", rows: rows(auxFuture, true) },
    { name: "Conditionnel présent", hint: "Conditional: I would say.", rows: rows(conditional) },
    { name: "Conditionnel passé", hint: "Past conditional: I would have said.", rows: rows(auxConditional, true) },
    { name: "Subjonctif présent", hint: "Used after expressions such as il faut que (it is necessary that).", rows: rows(subjunctive, false, "que") },
    { name: "Subjonctif passé", hint: "Subjunctive for an earlier or completed action.", rows: rows(aux.subjunctive!, true, "que") },
    { name: "Impératif présent", hint: "Commands and suggestions.", rows: imperativeRows },
    { name: "Impératif négatif", hint: "Negative commands.", rows: negativeImperative },
    { name: "Passé simple", hint: "Literary past, mainly found in written stories.", rows: rows(ps) },
    { name: "Passé antérieur", hint: "Literary past completed just before another past action.", rows: rows(aux.pastSimple, true) },
    { name: "Subjonctif imparfait", hint: "Literary subjunctive.", rows: rows(imperfectSubjunctive, false, "que") },
    {
      name: "Subjonctif plus-que-parfait",
      hint: "Literary subjunctive for an action completed before a past point.",
      rows: rows(v.auxiliary === "être"
        ? split("fusse fusses fût fussions fussiez fussent")
        : split("eusse eusses eût eussions eussiez eussent"), true, "que"),
    },
    {
      name: "Infinitifs et participes",
      hint: "Infinitives, participles and the form used after en.",
      rows: [
        { subject: "Infinitif", form: v.infinitive },
        { subject: "Infinitif passé", form: pastInfinitive },
        { subject: "Participe présent", form: presentParticiple },
        { subject: "Gérondif", form: v.reflexive ? `en ${attach("se", presentParticiple)}` : `en ${gerund}` },
        { subject: "Participe passé", form: `${pp.m}, ${pp.f}, ${pp.mp}, ${pp.fp}` },
        { subject: "Participe passé composé", form: compoundParticiple },
      ],
    },
  ];
}
