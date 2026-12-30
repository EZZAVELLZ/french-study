import { vocabulary } from "./catalog";
import { VERB_CONJUGATIONS } from "./conjugations";

const CORE: Record<string, string> = {
  je: "zhuh",
  tu: "tu",
  il: "eel",
  elle: "el",
  on: "ohn",
  nous: "noo",
  vous: "voo",
  ils: "eel",
  elles: "el",
  le: "luh",
  la: "lah",
  les: "lay",
  un: "uhn",
  une: "oon",
  des: "day",
  de: "duh",
  du: "du",
  à: "ah",
  au: "oh",
  aux: "oh",
  en: "ahn",
  et: "ay",
  ou: "oo",
  mais: "may",
  pas: "pah",
  ne: "nuh",
  que: "kuh",
  qui: "kee",
  ce: "suh",
  cet: "set",
  cette: "set",
  ces: "say",
  est: "ay",
  sont: "sohn",
  suis: "swee",
  es: "ay",
  sommes: "som",
  êtes: "et",
  ai: "ay",
  as: "ah",
  a: "ah",
  avons: "ah-vohn",
  avez: "ah-vay",
  ont: "ohn",
  vais: "vay",
  vas: "vah",
  va: "vah",
  allons: "ah-lohn",
  allez: "ah-lay",
  vont: "vohn",
  ai_avoir: "ay",
  été: "ay-tay",
  hier: "ee-yair",
  aujourd: "oh-zhoor",
  hui: "dwee",
  demain: "duh-man",
  maintenant: "mant-nahn",
  ici: "ee-see",
  oui: "wee",
  non: "nohn",
  si: "see",
  très: "tray",
  plus: "plu",
  moins: "mwan",
  bien: "byan",
  mal: "mahl",
  tout: "too",
  tous: "too",
  toute: "toot",
  toutes: "toot",
  mon: "mohn",
  ma: "mah",
  mes: "may",
  ton: "tohn",
  ta: "tah",
  tes: "tay",
  son: "sohn",
  sa: "sah",
  ses: "say",
  notre: "nohtr",
  nos: "noh",
  votre: "vohtr",
  vos: "voh",
  leur: "luhr",
  leurs: "luhr",
  avec: "ah-vek",
  sans: "sahn",
  pour: "poor",
  dans: "dahn",
  sur: "sur",
  sous: "soo",
  chez: "shay",
  vers: "vair",
  par: "pahr",
  comme: "kom",
  quand: "kahn",
  où: "oo",
  comment: "koh-mahn",
  parce: "pars",
  donc: "dohnk",
  alors: "ah-lohr",
  puis: "pwee",
  aussi: "oh-see",
  encore: "ahn-kor",
  déjà: "day-zhah",
  jamais: "zhah-may",
  rien: "ryan",
  personne: "pair-son",
  quelque: "kelk",
  chose: "shohz",
  huit: "weet",
  heures: "uhr",
  heure: "uhr",
  midi: "mee-dee",
  matin: "ma-tan",
  soir: "swahr",
  paris: "pah-ree",
  france: "frahns",
  français: "frahn-say",
  anglaise: "ahn-glez",
  anglais: "ahn-glay",
  s: "s",
  y: "ee",
  me: "muh",
  te: "tuh",
  se: "suh",
  moi: "mwah",
  toi: "twah",
  lui: "lwee",
  eux: "uh",
  ça: "sah",
  cela: "suh-lah",
  ceci: "suh-see",
  dont: "dohn",
  quel: "kel",
  quelle: "kel",
  quels: "kel",
  quelles: "kel",
  faut: "foh",
  il_y: "eel",
  y_avoir: "ee",
};

const ELISION: Record<string, string> = {
  j: "zh",
  l: "l",
  d: "d",
  n: "n",
  c: "s",
  qu: "k",
  m: "m",
  t: "t",
  s: "s",
};

function keyOf(text: string): string {
  return text
    .toLocaleLowerCase("fr")
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?;:«»""]/g, "")
    .trim();
}

function splitPronunciation(french: string, pronunciation: string): [string[], string[]] {
  const words = keyOf(french)
    .split(/[\s/]+/)
    .filter(Boolean);
  const sounds = pronunciation
    .toLocaleLowerCase("fr")
    .split(/[\s/]+/)
    .filter(Boolean);
  return [words, sounds];
}

const DICTIONARY = new Map<string, string>();

function remember(french: string, pronunciation: string) {
  const phrase = keyOf(french);
  if (phrase && pronunciation && !DICTIONARY.has(phrase)) DICTIONARY.set(phrase, pronunciation.toLocaleLowerCase("fr"));
  const slashFrench = french.split(" / ").map((part) => part.trim()).filter(Boolean);
  const slashSounds = pronunciation.split(" / ").map((part) => part.trim()).filter(Boolean);
  if (slashFrench.length > 1 && slashFrench.length === slashSounds.length) {
    slashFrench.forEach((part, index) => remember(part, slashSounds[index]));
    return;
  }
  const [words, sounds] = splitPronunciation(french, pronunciation);
  if (words.length && words.length === sounds.length) {
    words.forEach((word, index) => {
      if (!DICTIONARY.has(word)) DICTIONARY.set(word, sounds[index]);
    });
  }
}

for (const item of vocabulary) {
  remember(item.french, item.pronunciation);
}

for (const [word, sound] of Object.entries(CORE)) {
  if (!DICTIONARY.has(word)) DICTIONARY.set(word, sound);
}

const SOUND_RULES: [string, string][] = [
  ["eaux", "oh"], ["eau", "oh"], ["ault", "oh"], ["aux", "oh"], ["au", "oh"],
  ["œu", "uh"], ["oeu", "uh"], ["eu", "uh"], ["ou", "oo"], ["oi", "wah"], ["oy", "wahy"],
  ["ien", "yan"], ["oin", "wan"], ["ain", "an"], ["aim", "an"], ["ein", "an"],
  ["tion", "syohn"], ["sion", "syohn"], ["ille", "eey"], ["ill", "eey"],
  ["gn", "ny"], ["ch", "sh"], ["ph", "f"], ["th", "t"], ["qu", "k"],
  ["gu", "g"], ["ge", "zhuh"], ["gi", "zhee"], ["gy", "zhee"],
  ["ce", "suh"], ["ci", "see"], ["cy", "see"], ["ç", "s"],
  ["an", "ahn"], ["am", "ahm"], ["en", "ahn"], ["em", "ahm"],
  ["in", "an"], ["im", "am"], ["un", "uhn"], ["um", "uhm"], ["on", "ohn"], ["om", "ohm"],
  ["ai", "ay"], ["ei", "ay"], ["é", "ay"], ["è", "eh"], ["ê", "eh"], ["ë", "eh"],
  ["à", "ah"], ["â", "ah"], ["ô", "oh"], ["ù", "oo"], ["û", "oo"], ["ü", "oo"],
  ["î", "ee"], ["ï", "ee"],
];

function g2p(raw: string): string {
  const source = raw.toLocaleLowerCase("fr").replace(/[’']/g, "");
  if (!source) return "";
  if (DICTIONARY.has(source)) return DICTIONARY.get(source) ?? source;

  let index = 0;
  let spoken = "";
  while (index < source.length) {
    const rest = source.slice(index);
    if (index === source.length - 3 && rest === "ent") break;
    if (index === source.length - 2 && (rest === "er" || rest === "ez" || rest === "et")) {
      spoken += "ay";
      break;
    }
    const rule = SOUND_RULES.find(([pattern]) => rest.startsWith(pattern));
    if (rule) {
      spoken += rule[1];
      index += rule[0].length;
      continue;
    }
    const letter = source[index];
    const next = source[index + 1] ?? "";
    if (letter === "c" && "eiyéèê".includes(next)) spoken += "s";
    else if (letter === "g" && "eiyéèê".includes(next)) spoken += "zh";
    else if (letter === "j") spoken += "zh";
    else if (letter === "h") spoken += "";
    else if (letter === "y") spoken += "ee";
    else if (letter === "x") spoken += "ks";
    else if (letter === "w") spoken += "v";
    else if (letter === "e" && index === source.length - 1 && source.length > 2) spoken += "";
    else if (letter === "e") spoken += "uh";
    else if (letter === "i") spoken += "ee";
    else if (letter === "u") spoken += "u";
    else if (letter === "o") spoken += "oh";
    else if (letter === "a") spoken += "ah";
    else if ("stdxz".includes(letter) && index === source.length - 1 && source.length > 2) spoken += "";
    else spoken += letter;
    index += 1;
  }
  return spoken || source;
}

function pronounceToken(token: string): string {
  const cleaned = keyOf(token);
  if (!cleaned) return "";
  if (DICTIONARY.has(cleaned) && DICTIONARY.get(cleaned)) return DICTIONARY.get(cleaned) as string;

  const elided = cleaned.match(/^(j|l|d|n|c|qu|m|t|s)'(.+)$/);
  if (elided) {
    const head = ELISION[elided[1]] ?? elided[1];
    const tail = pronounceToken(elided[2]);
    return `${head}${tail}`;
  }
  if (cleaned.includes("-")) {
    return cleaned
      .split("-")
      .map((part) => pronounceToken(part))
      .filter(Boolean)
      .join("-");
  }
  return g2p(cleaned);
}

export function pronounce(french: string): string {
  const phrase = keyOf(french);
  if (DICTIONARY.has(phrase) && DICTIONARY.get(phrase)) return DICTIONARY.get(phrase) as string;

  return french
    .replace(/[’‘]/g, "'")
    .split(/(\s+|\/)/)
    .map((part) => {
      if (/^\s+$/.test(part) || part === "/") return part === "/" ? " / " : " ";
      const punct = part.match(/^([«»""(]*)(.*?)([.,!?;:)»"]*)$/);
      if (!punct) return pronounceToken(part);
      const spoken = pronounceToken(punct[2]);
      return `${punct[1]}${spoken}${punct[3]}`;
    })
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

for (const verb of Object.values(VERB_CONJUGATIONS)) {
  const forms = [
    verb.infinitive,
    verb.participle,
    ...verb.present,
    ...verb.imperfect,
    ...(verb.future ?? []),
    ...(verb.agreement ? [verb.agreement.m, verb.agreement.f, verb.agreement.mp, verb.agreement.fp] : []),
  ];
  for (const form of forms) {
    if (!DICTIONARY.has(keyOf(form))) DICTIONARY.set(keyOf(form), g2p(form));
  }
}
