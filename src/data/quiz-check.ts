export function normalizeAnswer(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘ʼ`]/g, "'")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/(\d)\s*h\b/g, "$1 heures")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

const NUMBERS = [
  "zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
  "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit",
  "dix-neuf", "vingt", "vingt et un", "vingt-deux", "vingt-trois", "vingt-quatre",
];

const EQUIVALENTS: string[][] = [
  ["parce que", "car", "puisque"],
  ["donc", "alors"],
  ["puis", "ensuite"],
  ["aussi", "également"],
  ["cependant", "pourtant", "néanmoins"],
  ["afin de", "pour"],
  ["afin que", "pour que"],
  ["ça", "cela"],
  ["maintenant", "à présent"],
  ["frigo", "réfrigérateur"],
  ["j habite", "je vis", "je réside"],
  ["habite", "réside"],
  ["habitons", "résidons"],
  ["j ai envie de", "je veux"],
  ["beaucoup de", "plein de"],
  ["chaque jour", "tous les jours", "quotidiennement"],
  ["heureusement", "par chance"],
  ["malheureusement", "hélas"],
  ["tout de suite", "immédiatement"],
  ["il est nécessaire de", "il faut"],
  ["je pense que", "je crois que"],
  ["à mon avis", "selon moi"],
  ["je voudrais", "j aimerais"],
  ["nous voudrions", "nous aimerions"],
  ["un peu", "légèrement"],
  ["le médecin", "le docteur"],
  ["un médecin", "un docteur"],
  ["mon portable", "mon téléphone"],
  ["téléphone portable", "téléphone"],
  ["courriel", "email", "e mail"],
  ["voiture", "auto"],
  ["commencer", "débuter"],
  ["finir", "terminer"],
  ["fini", "terminé"],
  ["finirai", "terminerai"],
  ["choisir", "sélectionner"],
  ["acheter", "acquérir"],
  ["très", "vraiment"],
  ["de nouveau", "encore une fois"],
  ["en ce moment", "actuellement"],
  ["la semaine prochaine", "la prochaine semaine"],
  ["l année prochaine", "la prochaine année"],
  ["le mois prochain", "le prochain mois"],
  ["je suis désolé", "je suis désolée"],
];

// First-person descriptions can refer to a speaker of either gender.
const FEMININE: Record<string, string> = {
  prêt: "prête", content: "contente", fatigué: "fatiguée", désolé: "désolée",
  heureux: "heureuse", seul: "seule", sûr: "sûre", déçu: "déçue",
  surpris: "surprise", inquiet: "inquiète", ravi: "ravie", fier: "fière",
  jaloux: "jalouse", nerveux: "nerveuse", soulagé: "soulagée", ému: "émue",
  furieux: "furieuse", satisfait: "satisfaite", étonné: "étonnée",
  gêné: "gênée", touché: "touchée", reconnaissant: "reconnaissante",
  arrivé: "arrivée", allé: "allée", parti: "partie", rentré: "rentrée",
  venu: "venue", sorti: "sortie", resté: "restée", revenu: "revenue",
  levé: "levée", couché: "couchée", trompé: "trompée", assis: "assise",
  végétarien: "végétarienne", enrhumé: "enrhumée", pressé: "pressée",
  occupé: "occupée", perdu: "perdue", né: "née", tombé: "tombée",
  devenu: "devenue", réveillé: "réveillée", endormi: "endormie",
  amoureux: "amoureuse", certain: "certaine", obligé: "obligée",
};

const REPLACEMENTS: { from: string; to: string }[] = [];
EQUIVALENTS.forEach((group, index) => {
  if (group.length < 2) return;
  for (const phrase of group) {
    REPLACEMENTS.push({ from: normalizeAnswer(phrase), to: `equiv${index}` });
  }
});
for (let i = 2; i < NUMBERS.length; i++) {
  for (const unit of ["heures", "heure", "minutes", "minute", "euros", "euro", "jours", "semaines", "mois", "ans", "secondes"]) {
    REPLACEMENTS.push({ from: `${normalizeAnswer(NUMBERS[i])} ${unit}`, to: `${i} ${unit}` });
  }
}
REPLACEMENTS.sort((a, b) => b.from.length - a.from.length);

function canonical(text: string): string {
  let result = normalizeAnswer(text);

  // Normalise gender agreement after first-person singular "je suis" and similar forms.
  const words = result.split(" ");
  for (let i = 0; i < words.length; i++) {
    const auxiliary =
      (i >= 1 && words[i - 1] === "suis" && (words[i - 2] === "je" || (words[i - 2] === "me" && words[i - 3] === "je") || (words[i - 2] === "m" && words[i - 3] === "je"))) ||
      (i >= 2 && words[i - 1] === "étais" && words[i - 2] === "j");
    if (!auxiliary) continue;
    for (let j = i; j < Math.min(words.length, i + 5); j++) {
      const current = words[j];
      for (const [m, f] of Object.entries(FEMININE)) {
        if (current === f) words[j] = m;
      }
      const next = words[j + 1];
      const following = words[j];
      if (next === "et" || next === "mais" || next === "très" || next === "vraiment" || next === "encore" || next === "déjà" || next === "aussi") continue;
      if (["très", "vraiment", "encore", "déjà", "aussi", "pas", "un", "peu", "et", "mais"].includes(following)) continue;
      break;
    }
  }
  result = words.join(" ");

  // Single pass over the original normalized text avoids replacing inserted placeholders.
  const parts = result.split(" ");
  const output: string[] = [];
  for (let i = 0; i < parts.length;) {
    let matched = false;
    for (const r of REPLACEMENTS) {
      const from = r.from.split(" ");
      if (from.every((p, k) => parts[i + k] === p)) {
        output.push(r.to);
        i += from.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      output.push(parts[i]);
      i++;
    }
  }
  return output.join(" ");
}

function withoutAccents(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export type CheckResult = "empty" | "correct" | "alternative" | "accents" | "incorrect";

export function checkTranslation(
  input: string,
  model: string,
  alternatives: string[] = [],
  direction: "fr" | "en" = "fr",
): CheckResult {
  const answer = normalizeAnswer(input);
  if (!answer) return "empty";
  if (answer === normalizeAnswer(model)) return "correct";
  const candidates = [model, ...alternatives];
  if (candidates.some((c) => answer === normalizeAnswer(c))) return "alternative";
  if (direction === "fr") {
    const c = canonical(input);
    if (candidates.some((candidate) => c === canonical(candidate))) return "alternative";
    if (candidates.some((candidate) => withoutAccents(c) === withoutAccents(canonical(candidate)))) return "accents";
  } else {
    const expanded = (s: string) => expandEnglish(s);
    if (candidates.some((c) => expanded(input) === expanded(c))) return "alternative";
  }
  return "incorrect";
}

function expandEnglish(text: string): string {
  let s = text.toLowerCase().replace(/[’‘]/g, "'");
  const contractions: [RegExp, string][] = [
    [/\bi'm\b/g, "i am"], [/\byou're\b/g, "you are"], [/\bwe're\b/g, "we are"],
    [/\bthey're\b/g, "they are"], [/\bhe's\b/g, "he is"], [/\bshe's\b/g, "she is"],
    [/\bit's\b/g, "it is"], [/\bthat's\b/g, "that is"], [/\bthere's\b/g, "there is"],
    [/\bdon't\b/g, "do not"], [/\bdoesn't\b/g, "does not"], [/\bdidn't\b/g, "did not"],
    [/\bcan't\b/g, "cannot"], [/\bwon't\b/g, "will not"], [/\bisn't\b/g, "is not"],
    [/\baren't\b/g, "are not"], [/\bwasn't\b/g, "was not"], [/\bweren't\b/g, "were not"],
    [/\bhaven't\b/g, "have not"], [/\bhasn't\b/g, "has not"], [/\bi've\b/g, "i have"],
    [/\bwe've\b/g, "we have"], [/\bthey've\b/g, "they have"], [/\byou've\b/g, "you have"],
    [/\bi'll\b/g, "i will"], [/\bwe'll\b/g, "we will"], [/\bhe'll\b/g, "he will"],
    [/\bshe'll\b/g, "she will"], [/\bthey'll\b/g, "they will"], [/\byou'll\b/g, "you will"],
  ];
  for (const [pattern, replacement] of contractions) s = s.replace(pattern, replacement);
  return normalizeAnswer(s);
}
