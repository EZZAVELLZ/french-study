import { VERB_CONJUGATIONS } from "./conjugations";

const IRREGULAR = new Set(["aller","être","avoir","faire","prendre","vouloir","pouvoir","devoir","dire","venir","boire","dormir","lire","écrire","voir","savoir","connaître","mettre","partir","sortir","ouvrir","comprendre","apprendre","vivre","croire","suivre","revenir","devenir","tenir","recevoir","envoyer","conduire","construire","produire","traduire","offrir","découvrir","couvrir","souffrir","servir","sentir","mentir","courir","rire","sourire","plaire","plaindre","craindre","peindre","joindre","paraître","naître","mourir","battre","promettre","permettre","remettre","poursuivre","accueillir","cueillir","résoudre","élire","interdire","réduire","retenir","maintenir","refaire","défaire","décrire","inscrire","repartir"]);

const EXTRA: Record<string, string> = {
  "être": "sois soit soient soyons soyez étant",
  "avoir": "aie aies ait ayons ayez aient ayant",
  "aller": "aille ailles aillent",
  "faire": "fasse fasses fassions fassiez fassent",
  "pouvoir": "puisse puisses puissions puissiez puissent",
  "vouloir": "veuille veuilles veuillions veuilliez veuillent veuillez",
  "savoir": "sache saches sachions sachiez sachent",
  "falloir": "falloir faut fallait faudra faudrait fallu faille",
  "pleuvoir": "pleuvoir pleut pleuvait pleuvra pleuvrait plu pleuve",
  "asseoir": "asseoir assieds assied asseyons asseyez asseyent assois assoit assoyons assoyez assoient assis assise assises asseyait",
  "cuire": "cuire cuis cuit cuisons cuisez cuisent cuisait cuite cuits cuites",
  "revoir": "revoir revois revoit revoyons revoyez revoient revu revue revus revues reverrai reverrons",
  "renvoyer": "renvoyer renvoie renvoies renvoient renvoyons renvoyez renverrai renverras renverra renverrons renverrez renverront renvoyé renvoyée renvoyés renvoyées",
  "souvenir": "souvenir souviens souvient souvenons souvenez souviennent souvenu souvenue souvenus souvenues souviendrai souviendra",
  "décevoir": "décevoir déçois déçoit décevons décevez déçoivent déçu déçue déçus déçues",
  "valoir": "valoir vaut valons valez valent valait vaudra vaudrait valu vaille",
  "suffire": "suffire suffis suffit suffisons suffisez suffisent suffisait suffi suffira",
  "exclure": "exclure exclus exclut excluons excluez excluent exclu exclue exclus exclues",
  "inclure": "inclure inclus inclut incluons incluez incluent incluse incluses",
  "conclure": "conclure conclus conclut concluons concluez concluent conclu conclue",
  "débattre": "débattre débats débat débattons débattez débattent débattu",
  "fuir": "fuir fuis fuit fuyons fuyez fuient fui fuyait",
  "prévoir": "prévoir prévois prévoit prévoyons prévoyez prévoient prévu prévue prévus prévues prévoyait prévoira",
  "reprendre": "reprendre reprends reprend reprenons reprenez reprennent repris reprise reprises reprendrai reprendra",
  "surprendre": "surprendre surprends surprend surprenons surprenez surprennent surpris surprise surprises",
  "apparaître": "apparaître apparais apparaît apparaissons apparaissez apparaissent apparu apparue apparus apparues apparaissait apparaîtra",
  "disparaître": "disparaître disparais disparaît disparaissons disparaissez disparaissent disparu disparue disparus disparues",
  "reconnaître": "reconnaître reconnais reconnaît reconnaissons reconnaissez reconnaissent reconnu reconnue reconnus reconnues",
  "convenir": "convenir conviens convient convenons convenez conviennent convenu convenue conviendra conviendrait",
  "satisfaire": "satisfaire satisfais satisfait satisfaisons satisfaites satisfont satisfaite satisfaits satisfaites",
  "taire": "taire tais tait taisons taisez taisent",
  "relire": "relire relis relit relisons relisez relisent relu relue",
  "émouvoir": "émouvoir émeut ému émue émus émues",
  "obtenir": "obtenir obtiens obtient obtenons obtenez obtiennent obtenu obtenue obtenus obtenues obtiendrai obtiendra",
  "contenir": "contenir contiens contient contenons contenez contiennent contenu contenue contenus contenues",
  "soutenir": "soutenir soutiens soutient soutenons soutenez soutiennent soutenu soutenue",
  "prévenir": "prévenir préviens prévient prévenons prévenez préviennent prévenu prévenue prévenus prévenues",
  "parvenir": "parvenir parviens parvient parvenons parvenez parviennent parvenu parvenue",
  "éteindre": "éteindre éteins éteint éteignons éteignez éteignent éteinte éteints éteintes",
  "atteindre": "atteindre atteins atteint atteignons atteignez atteignent atteinte atteints atteintes",
  "détruire": "détruire détruis détruit détruisons détruisez détruisent détruite détruits détruites",
  "interrompre": "interrompre interromps interrompt interrompons interrompez interrompent interrompu interrompue",
  "rompre": "rompre romps rompt rompons rompez rompent rompu rompue",
  "admettre": "admettre admets admet admettons admettez admettent admis admise",
  "transmettre": "transmettre transmets transmet transmettons transmettez transmettent transmis transmise",
  "appartenir": "appartenir appartiens appartient appartenons appartenez appartiennent appartenu",
  "apercevoir": "apercevoir aperçois aperçoit apercevons apercevez aperçoivent aperçu aperçue",
  "convaincre": "convaincre convaincs convainc convainquons convainquez convainquent convaincu convaincue"
};

const FORMS = new Map<string, string[]>();

function add(infinitive: string, form: string) {
  if (!form) return;
  const current = FORMS.get(form);
  if (!current) FORMS.set(form, [infinitive]);
  else if (!current.includes(infinitive)) current.push(infinitive);
}

for (const infinitive of IRREGULAR) {
  const verb = VERB_CONJUGATIONS[infinitive];
  if (!verb) continue;
  for (const form of [
    infinitive,
    ...verb.present,
    ...verb.imperfect,
    ...(verb.future ?? []),
    ...(verb.conditional ?? []),
    ...(verb.subjunctive ?? []),
    verb.participle,
    ...Object.values(verb.agreement ?? {}),
  ]) add(infinitive, form);
  if (verb.future) {
    const stem = verb.future[0].slice(0, -2);
    for (const ending of ["ais", "ait", "ions", "iez", "aient"]) add(infinitive, stem + ending);
  }
  if (verb.participle !== "dû" && verb.participle !== "plu") {
    for (const ending of ["e", "s", "es"]) add(infinitive, verb.participle + ending);
  }
}
for (const [infinitive, forms] of Object.entries(EXTRA)) {
  for (const form of forms.split(" ")) add(infinitive, form);
}
for (const form of ["bus", "plus", "dus", "plue", "plues"]) FORMS.delete(form);

export function isIrregularInfinitive(french: string): boolean {
  return IRREGULAR.has(french) || Object.prototype.hasOwnProperty.call(EXTRA, french);
}

const DETERMINERS = new Set([
  "le", "la", "les", "l", "un", "une", "des", "du", "au", "aux", "ce", "cet", "cette", "ces",
  "mon", "ma", "mes", "ton", "ta", "tes", "son", "sa", "ses", "notre", "nos", "votre", "vos",
  "leur", "leurs", "quelques", "plusieurs",
]);

// Words that are also common nouns or adjectives after an article.
const AMBIGUOUS_NOUNS = new Set([
  "aller", "avoir", "être", "faire", "devoir", "devoirs", "pouvoir", "savoir", "rire", "rires",
  "sourire", "sourires", "souvenir", "souvenirs", "boire", "vivre", "dire", "voir",
  "lit", "lits", "part", "parti", "partis", "partie", "parties", "cours",
  "fait", "faits", "été", "sens", "vis", "prise", "prises", "produit", "produits",
  "reçu", "reçus", "revenu", "revenus", "sortie", "sorties", "souris", "mise", "mises",
  "joint", "joints", "découvert", "débat", "débats", "offre", "offres", "surprise", "surprises",
  "vue", "vues", "voie", "voies", "contenu", "écrit", "écrits", "conduit", "permis",
  "mort", "morts", "couvert", "couverts", "reprise", "défait", "défaite", "bois",
  "entretien", "soutien", "dit", "dits", "exclu", "inclus", "interdit", "ouvert",
]);

// Fixed expressions in which the matching word is a noun, adjective, or part of an adverb.
const NON_VERBAL = [
  "peut-être", "aller-retour", "vis-à-vis", "ci-joint",
  "un aller simple", "à l'aller",
  "en été", "cet été", "l'été", "au cours", "en cours",
  "quelque part", "nulle part", "à part", "de la part", "autre part",
  "en fait", "au fait", "tout à fait",
  "en partie",
  "en vue", "en souvenir", "à découvert", "pièce jointe", "pièces jointes",
  "tarif réduit", "tarifs réduits", "y compris", "taxes comprises",
];

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const NON_VERBAL_PATTERNS = NON_VERBAL.map(
  (phrase) => new RegExp("(^|[^\\p{L}])(" + escape(phrase).replace(/ /g, "\\s+") + ")(?=$|[^\\p{L}])", "giu"),
);

export type FrenchSegment = { text: string; irregular?: string };

export function irregularSegments(text: string): FrenchSegment[] {
  const normalized = text.replace(/’/g, "'");
  const excluded = new Array<boolean>(text.length).fill(false);
  for (const pattern of NON_VERBAL_PATTERNS) {
    pattern.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(normalized))) {
      const start = match.index + match[1].length;
      for (let i = start; i < start + match[2].length; i++) excluded[i] = true;
    }
  }

  const tokens = [...normalized.matchAll(/\p{L}+/gu)].map((match) => ({
    text: match[0],
    lower: match[0].toLocaleLowerCase("fr"),
    start: match.index ?? 0,
  }));

  const result: FrenchSegment[] = [];
  let cursor = 0;
  tokens.forEach((token, index) => {
    const word = token.lower;
    const candidates = FORMS.get(word);
    if (!candidates || excluded[token.start]) return;
    const prevToken = tokens[index - 1];
    const between = prevToken ? normalized.slice(prevToken.start + prevToken.text.length, token.start) : "";
    const prev = prevToken && /^[\s']+$/.test(between) ? prevToken.lower : "";

    if (
      AMBIGUOUS_NOUNS.has(word) &&
      DETERMINERS.has(prev) &&
      !(word === "voie" && prev === "le" && index >= 2 && tokens[index - 2].lower === "personne")
    ) return;
    if (AMBIGUOUS_NOUNS.has(word) && ["bonne", "bonnes", "meilleure", "nouvelle", "nouveau", "première", "dernière"].includes(prev)) return;
    if (word === "partie" && ["fait", "font", "faire", "fais", "faisons", "faites", "en"].includes(prev)) return;
    if (word === "court" && !["il", "elle", "on", "qui", "enfant", "chien"].includes(prev)) return;
    if (["cru", "crue", "crus", "crues"].includes(word) && !["ai", "as", "a", "avons", "avez", "ont", "avais", "avait", "aurais", "aurait"].includes(prev)) return;
    if (word === "sens" && !["je", "me", "ne", "te", "tu"].includes(prev)) return;
    if (word === "vis" && !["je", "tu", "ne", "y"].includes(prev)) return;
    if (word === "cours" && !["je", "tu", "ne", "y"].includes(prev)) return;
    if (word === "débat" && !["on", "il", "elle", "qui"].includes(prev)) return;
    if (word === "souris" && !["je", "tu", "ne"].includes(prev)) return;
    if (word === "voie" && !(prev === "le" && index >= 2 && tokens[index - 2].lower === "personne")) return;
    if (word === "vue") return;

    let infinitive = candidates[0];
    if (word === "suis") {
      infinitive = "être";
      const before = tokens.slice(Math.max(0, index - 3), index).map((item) => item.lower);
      if (before.some((item) => ["te", "le", "la", "les", "vous", "nous"].includes(item)) && !before.includes("me")) {
        infinitive = "suivre";
      }
    }

    if (token.start > cursor) result.push({ text: text.slice(cursor, token.start) });
    result.push({ text: text.slice(token.start, token.start + token.text.length), irregular: infinitive });
    cursor = token.start + token.text.length;
  });
  if (cursor < text.length) result.push({ text: text.slice(cursor) });
  return result;
}
