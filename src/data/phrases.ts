export type PhraseChange = "start" | "subject" | "tense" | "negation" | "question" | "noun" | "review";

export type PhraseItem = {
  id: string;
  en: string;
  fr: string;
  change: PhraseChange;
  startsInFrench?: boolean;
  note?: string;
};

export type PhraseChain = {
  id: string;
  title: string;
  lead: string;
  items: PhraseItem[];
};

const CHANGE_LABEL: Record<PhraseChange, string> = {
  start: "Start with this phrase",
  subject: "Same phrase, new subject",
  tense: "Same phrase, new tense",
  negation: "Same phrase, made negative",
  question: "Same phrase, as a question",
  noun: "Same phrase, new noun",
  review: "Earlier phrase, brought back",
};

export function changeLabel(change: PhraseChange): string {
  return CHANGE_LABEL[change];
}

export const phraseChains: Record<number, PhraseChain[]> = {
  1: [
    {
      id: "w1-work",
      title: "Going to work",
      lead: "Learn one phrase, then change only one thing: the subject, the place, the negative, or the question.",
      items: [
        { id: "w1-work-1", en: "I am going to work.", fr: "Je vais au travail.", change: "start", startsInFrench: true },
        { id: "w1-work-2", en: "You are going to work.", fr: "Tu vas au travail.", change: "subject" },
        { id: "w1-work-3", en: "She is going to work.", fr: "Elle va au travail.", change: "subject" },
        { id: "w1-work-4", en: "We are going to work.", fr: "Nous allons au travail.", change: "subject" },
        { id: "w1-work-5", en: "They are going to work.", fr: "Ils vont au travail.", change: "subject" },
        { id: "w1-work-6", en: "I am going to the station.", fr: "Je vais à la gare.", change: "noun" },
        { id: "w1-work-7", en: "I am going to the café.", fr: "Je vais au café.", change: "noun" },
        { id: "w1-work-8", en: "I am not going to work.", fr: "Je ne vais pas au travail.", change: "negation" },
        { id: "w1-work-9", en: "Are you going to work?", fr: "Vous allez au travail ?", change: "question" },
      ],
    },
    {
      id: "w1-coffee",
      title: "Wanting a coffee",
      lead: "The same pattern again: change the subject, then the drink, then make it negative or ask.",
      items: [
        { id: "w1-coffee-1", en: "I want a coffee.", fr: "Je veux un café.", change: "start", startsInFrench: true },
        { id: "w1-coffee-2", en: "You want a coffee.", fr: "Tu veux un café.", change: "subject" },
        { id: "w1-coffee-3", en: "He wants a coffee.", fr: "Il veut un café.", change: "subject" },
        { id: "w1-coffee-4", en: "We want a coffee.", fr: "Nous voulons un café.", change: "subject" },
        { id: "w1-coffee-5", en: "I want a tea.", fr: "Je veux un thé.", change: "noun" },
        { id: "w1-coffee-6", en: "I do not want any coffee.", fr: "Je ne veux pas de café.", change: "negation" },
        { id: "w1-coffee-7", en: "Do you want a coffee?", fr: "Vous voulez un café ?", change: "question" },
      ],
    },
    {
      id: "w1-train",
      title: "Taking the train",
      lead: "Keep the verb, and change the subject or the transport.",
      items: [
        { id: "w1-train-1", en: "I take the train.", fr: "Je prends le train.", change: "start", startsInFrench: true },
        { id: "w1-train-2", en: "She takes the train.", fr: "Elle prend le train.", change: "subject" },
        { id: "w1-train-3", en: "We take the train.", fr: "Nous prenons le train.", change: "subject" },
        { id: "w1-train-4", en: "I take the bus.", fr: "Je prends le bus.", change: "noun" },
        { id: "w1-train-5", en: "I do not take the train.", fr: "Je ne prends pas le train.", change: "negation" },
        { id: "w1-train-6", en: "Do you take the train?", fr: "Vous prenez le train ?", change: "question" },
      ],
    },
  ],
  2: [
    {
      id: "w2-work",
      title: "Going to work, in other tenses",
      lead: "Week 1's phrase comes back. Then only the tense changes: yesterday, or tomorrow.",
      items: [
        {
          id: "w2-work-1",
          en: "I am going to work.",
          fr: "Je vais au travail.",
          change: "review",
          startsInFrench: true,
        },
        {
          id: "w2-work-2",
          en: "Yesterday I went to work.",
          fr: "Hier, je suis allé au travail.",
          change: "tense",
          note: "Aller uses être in the past. A woman says Hier, je suis allée au travail.",
        },
        {
          id: "w2-work-3",
          en: "Yesterday she went to work.",
          fr: "Hier, elle est allée au travail.",
          change: "subject",
        },
        {
          id: "w2-work-4",
          en: "Yesterday we went to work.",
          fr: "Hier, nous sommes allés au travail.",
          change: "subject",
          note: "If the group is all women, the participle is allées.",
        },
        {
          id: "w2-work-5",
          en: "Tomorrow I am going to go to work.",
          fr: "Demain, je vais aller au travail.",
          change: "tense",
        },
        {
          id: "w2-work-6",
          en: "I did not go to work.",
          fr: "Je ne suis pas allé au travail.",
          change: "negation",
          note: "A woman says Je ne suis pas allée au travail.",
        },
        {
          id: "w2-work-7",
          en: "Did you go to work?",
          fr: "Vous êtes allé au travail ?",
          change: "question",
          note: "To one woman: Vous êtes allée au travail ? To several people: Vous êtes allés au travail ?",
        },
      ],
    },
    {
      id: "w2-speak",
      title: "Speaking French",
      lead: "A new week 2 verb, repeated with a new subject, a new tense, a negative, and a question.",
      items: [
        { id: "w2-speak-1", en: "I speak French.", fr: "Je parle français.", change: "start", startsInFrench: true },
        { id: "w2-speak-2", en: "You speak French.", fr: "Tu parles français.", change: "subject" },
        { id: "w2-speak-3", en: "She speaks French.", fr: "Elle parle français.", change: "subject" },
        { id: "w2-speak-4", en: "Yesterday I spoke French.", fr: "Hier, j'ai parlé français.", change: "tense" },
        { id: "w2-speak-5", en: "Tomorrow I am going to speak French.", fr: "Demain, je vais parler français.", change: "tense" },
        { id: "w2-speak-6", en: "I do not speak French.", fr: "Je ne parle pas français.", change: "negation" },
        { id: "w2-speak-7", en: "Do you speak French?", fr: "Vous parlez français ?", change: "question" },
      ],
    },
    {
      id: "w2-coffee",
      title: "The coffee phrase again",
      lead: "The week 1 coffee phrase returns, then moves into the past and the near future.",
      items: [
        { id: "w2-coffee-1", en: "I want a coffee.", fr: "Je veux un café.", change: "review", startsInFrench: true },
        { id: "w2-coffee-2", en: "Yesterday I wanted a coffee.", fr: "Hier, j'ai voulu un café.", change: "tense" },
        { id: "w2-coffee-3", en: "I am going to want a coffee.", fr: "Je vais vouloir un café.", change: "tense" },
        { id: "w2-coffee-4", en: "I want a tea.", fr: "Je veux un thé.", change: "noun" },
      ],
    },
  ],
  3: [
    {
      id: "w3-work",
      title: "Going to work, as a habit",
      lead: "The week 1 phrase returns in the imparfait, for a repeated past habit.",
      items: [
        { id: "w3-work-1", en: "I am going to work.", fr: "Je vais au travail.", change: "review", startsInFrench: true },
        { id: "w3-work-2", en: "I used to go to work by bus.", fr: "J'allais au travail en bus.", change: "tense" },
        { id: "w3-work-3", en: "She used to go to work by bus.", fr: "Elle allait au travail en bus.", change: "subject" },
        { id: "w3-work-4", en: "We used to go to work by bus.", fr: "Nous allions au travail en bus.", change: "subject" },
        { id: "w3-work-5", en: "I used to go to the station by bus.", fr: "J'allais à la gare en bus.", change: "noun" },
        { id: "w3-work-6", en: "I did not use to go to work by bus.", fr: "Je n'allais pas au travail en bus.", change: "negation" },
      ],
    },
    {
      id: "w3-leave",
      title: "Leaving tomorrow",
      lead: "A week 3 verb, repeated with one change at a time.",
      items: [
        { id: "w3-leave-1", en: "I am leaving tomorrow.", fr: "Je pars demain.", change: "start", startsInFrench: true },
        { id: "w3-leave-2", en: "She is leaving tomorrow.", fr: "Elle part demain.", change: "subject" },
        { id: "w3-leave-3", en: "We are leaving tomorrow.", fr: "Nous partons demain.", change: "subject" },
        { id: "w3-leave-4", en: "I am leaving this evening.", fr: "Je pars ce soir.", change: "noun" },
        { id: "w3-leave-5", en: "I am not leaving tomorrow.", fr: "Je ne pars pas demain.", change: "negation" },
        { id: "w3-leave-6", en: "Are you leaving tomorrow?", fr: "Vous partez demain ?", change: "question" },
      ],
    },
    {
      id: "w3-speak",
      title: "Speaking French, brought back",
      lead: "The week 2 phrase returns, then becomes a past habit and a negative.",
      items: [
        { id: "w3-speak-1", en: "I speak French.", fr: "Je parle français.", change: "review", startsInFrench: true },
        { id: "w3-speak-2", en: "I used to speak French at home.", fr: "Je parlais français à la maison.", change: "tense" },
        { id: "w3-speak-3", en: "They used to speak French at home.", fr: "Ils parlaient français à la maison.", change: "subject" },
        { id: "w3-speak-4", en: "I did not use to speak French.", fr: "Je ne parlais pas français.", change: "negation" },
      ],
    },
  ],
  4: [
    {
      id: "w4-ask",
      title: "Asking about work",
      lead: "The week 1 phrase returns as a question, in three ordinary ways.",
      items: [
        { id: "w4-ask-1", en: "You are going to work.", fr: "Vous allez au travail.", change: "review", startsInFrench: true },
        { id: "w4-ask-2", en: "Are you going to work?", fr: "Vous allez au travail ?", change: "question" },
        { id: "w4-ask-3", en: "Are you going to work?", fr: "Est-ce que vous allez au travail ?", change: "question" },
        { id: "w4-ask-4", en: "Are you going to work?", fr: "Allez-vous au travail ?", change: "question" },
        { id: "w4-ask-5", en: "Where are you going?", fr: "Où allez-vous ?", change: "question" },
        { id: "w4-ask-6", en: "Are you going to the station?", fr: "Vous allez à la gare ?", change: "noun" },
      ],
    },
    {
      id: "w4-train",
      title: "Taking the train, with a pronoun",
      lead: "The week 1 train phrase returns. Then the object becomes a short pronoun.",
      items: [
        { id: "w4-train-1", en: "I take the train.", fr: "Je prends le train.", change: "review", startsInFrench: true },
        { id: "w4-train-2", en: "I take it.", fr: "Je le prends.", change: "noun", note: "Le replaces le train. The pronoun sits before the verb." },
        { id: "w4-train-3", en: "She takes it.", fr: "Elle le prend.", change: "subject" },
        { id: "w4-train-4", en: "I do not take it.", fr: "Je ne le prends pas.", change: "negation" },
        { id: "w4-train-5", en: "Do you take it?", fr: "Vous le prenez ?", change: "question" },
      ],
    },
    {
      id: "w4-speak",
      title: "Speaking French, as a question",
      lead: "The week 2 phrase returns, then becomes a question and a negative question.",
      items: [
        { id: "w4-speak-1", en: "You speak French.", fr: "Vous parlez français.", change: "review", startsInFrench: true },
        { id: "w4-speak-2", en: "Do you speak French?", fr: "Parlez-vous français ?", change: "question" },
        { id: "w4-speak-3", en: "Do you not speak French?", fr: "Vous ne parlez pas français ?", change: "negation" },
        { id: "w4-speak-4", en: "I speak to her.", fr: "Je lui parle.", change: "noun", note: "Lui replaces à + a person, here to her or to him." },
      ],
    },
  ],
};

export function phrasesForWeek(week: number): PhraseChain[] {
  return phraseChains[week] ?? [];
}
