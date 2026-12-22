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
  5: [
    {
      id: "w5-work",
      title: "Going to work, in the simple future",
      lead: "The week 1 phrase comes back. Then only the tense changes, into the futur simple.",
      items: [
        { id: "w5-work-1", en: "I am going to work.", fr: "Je vais au travail.", change: "review", startsInFrench: true },
        { id: "w5-work-2", en: "Tomorrow I will go to work.", fr: "Demain, j'irai au travail.", change: "tense" },
        { id: "w5-work-3", en: "Tomorrow she will go to work.", fr: "Demain, elle ira au travail.", change: "subject" },
        { id: "w5-work-4", en: "Tomorrow we will go to work.", fr: "Demain, nous irons au travail.", change: "subject" },
        { id: "w5-work-5", en: "Tomorrow I will go to the station.", fr: "Demain, j'irai à la gare.", change: "noun" },
        { id: "w5-work-6", en: "Tomorrow I will not go to work.", fr: "Demain, je n'irai pas au travail.", change: "negation" },
        { id: "w5-work-7", en: "Will you go to work tomorrow?", fr: "Demain, vous irez au travail ?", change: "question" },
      ],
    },
    {
      id: "w5-back",
      title: "Coming back tomorrow",
      lead: "A week 5 verb, repeated with one change at a time.",
      items: [
        { id: "w5-back-1", en: "I will come back tomorrow.", fr: "Je reviendrai demain.", change: "start", startsInFrench: true },
        { id: "w5-back-2", en: "She will come back tomorrow.", fr: "Elle reviendra demain.", change: "subject" },
        { id: "w5-back-3", en: "We will come back tomorrow.", fr: "Nous reviendrons demain.", change: "subject" },
        { id: "w5-back-4", en: "I will come back this evening.", fr: "Je reviendrai ce soir.", change: "noun" },
        { id: "w5-back-5", en: "I will not come back tomorrow.", fr: "Je ne reviendrai pas demain.", change: "negation" },
        { id: "w5-back-6", en: "Will you come back tomorrow?", fr: "Vous reviendrez demain ?", change: "question" },
      ],
    },
    {
      id: "w5-coffee",
      title: "Preferring coffee",
      lead: "The week 1 coffee phrase returns, then the verb changes to prefer.",
      items: [
        { id: "w5-coffee-1", en: "I want a coffee.", fr: "Je veux un café.", change: "review", startsInFrench: true },
        { id: "w5-coffee-2", en: "I prefer coffee.", fr: "Je préfère le café.", change: "noun" },
        { id: "w5-coffee-3", en: "She prefers coffee.", fr: "Elle préfère le café.", change: "subject" },
        { id: "w5-coffee-4", en: "I prefer tea.", fr: "Je préfère le thé.", change: "noun" },
        { id: "w5-coffee-5", en: "I do not prefer coffee.", fr: "Je ne préfère pas le café.", change: "negation" },
      ],
    },
  ],
  6: [
    {
      id: "w6-work",
      title: "Going to work, more politely",
      lead: "The week 5 future phrase comes back, then becomes a polite conditional.",
      items: [
        { id: "w6-work-1", en: "Tomorrow I will go to work.", fr: "Demain, j'irai au travail.", change: "review", startsInFrench: true },
        { id: "w6-work-2", en: "I would go to work.", fr: "J'irais au travail.", change: "tense" },
        { id: "w6-work-3", en: "She would go to work.", fr: "Elle irait au travail.", change: "subject" },
        { id: "w6-work-4", en: "I would go to the station.", fr: "J'irais à la gare.", change: "noun" },
        { id: "w6-work-5", en: "I would not go to work.", fr: "Je n'irais pas au travail.", change: "negation" },
      ],
    },
    {
      id: "w6-like",
      title: "Asking politely",
      lead: "A polite request, then the same request with a new object.",
      items: [
        { id: "w6-like-1", en: "I would like a coffee.", fr: "Je voudrais un café.", change: "start", startsInFrench: true },
        { id: "w6-like-2", en: "I would like a tea.", fr: "Je voudrais un thé.", change: "noun" },
        { id: "w6-like-3", en: "We would like a coffee.", fr: "Nous voudrions un café.", change: "subject" },
        { id: "w6-like-4", en: "I would not like a coffee.", fr: "Je ne voudrais pas de café.", change: "negation" },
        { id: "w6-like-5", en: "Would you like a coffee?", fr: "Vous voudriez un café ?", change: "question" },
      ],
    },
    {
      id: "w6-before",
      title: "What had already happened",
      lead: "A past action, then an earlier past action with the plus-que-parfait.",
      items: [
        { id: "w6-before-1", en: "Yesterday I went to work.", fr: "Hier, je suis allé au travail.", change: "review", startsInFrench: true, note: "A woman says Hier, je suis allée au travail." },
        { id: "w6-before-2", en: "When I arrived, I had already finished.", fr: "Quand je suis arrivé, j'avais déjà fini.", change: "tense", startsInFrench: true },
        { id: "w6-before-3", en: "When she arrived, she had already finished.", fr: "Quand elle est arrivée, elle avait déjà fini.", change: "subject" },
        { id: "w6-before-4", en: "When I arrived, the train had already left.", fr: "Quand je suis arrivé, le train était déjà parti.", change: "noun" },
      ],
    },
  ],
  7: [
    {
      id: "w7-leave",
      title: "Having to leave",
      lead: "The week 3 phrase comes back, then becomes a necessity with the subjunctive.",
      items: [
        { id: "w7-leave-1", en: "I am leaving tomorrow.", fr: "Je pars demain.", change: "review", startsInFrench: true },
        { id: "w7-leave-2", en: "I have to leave.", fr: "Il faut que je parte.", change: "tense" },
        { id: "w7-leave-3", en: "She has to leave.", fr: "Il faut qu'elle parte.", change: "subject" },
        { id: "w7-leave-4", en: "We have to leave.", fr: "Il faut que nous partions.", change: "subject" },
        { id: "w7-leave-5", en: "I must not leave.", fr: "Il ne faut pas que je parte.", change: "negation" },
      ],
    },
    {
      id: "w7-come",
      title: "Wanting someone to come",
      lead: "A wish about another person, with one change at a time.",
      items: [
        { id: "w7-come-1", en: "I want you to come.", fr: "Je veux que tu viennes.", change: "start", startsInFrench: true },
        { id: "w7-come-2", en: "I want her to come.", fr: "Je veux qu'elle vienne.", change: "subject" },
        { id: "w7-come-3", en: "I want you to come tomorrow.", fr: "Je veux que tu viennes demain.", change: "noun" },
        { id: "w7-come-4", en: "I do not want you to come.", fr: "Je ne veux pas que tu viennes.", change: "negation" },
      ],
    },
    {
      id: "w7-report",
      title: "A report that was written",
      lead: "An active sentence comes back as a passive sentence.",
      items: [
        { id: "w7-report-1", en: "Marie writes the report.", fr: "Marie écrit le rapport.", change: "start", startsInFrench: true },
        { id: "w7-report-2", en: "The report is written by Marie.", fr: "Le rapport est écrit par Marie.", change: "tense" },
        { id: "w7-report-3", en: "The report was written yesterday.", fr: "Le rapport a été écrit hier.", change: "tense" },
        { id: "w7-report-4", en: "The report was not written yesterday.", fr: "Le rapport n'a pas été écrit hier.", change: "negation" },
      ],
    },
  ],
  8: [
    {
      id: "w8-if",
      title: "If you come",
      lead: "A real condition, then a less likely condition.",
      items: [
        { id: "w8-if-1", en: "If you come, call me.", fr: "Si tu viens, appelle-moi.", change: "start", startsInFrench: true },
        { id: "w8-if-2", en: "If she comes, call me.", fr: "Si elle vient, appelle-moi.", change: "subject" },
        { id: "w8-if-3", en: "If you come tomorrow, call me.", fr: "Si tu viens demain, appelle-moi.", change: "noun" },
        { id: "w8-if-4", en: "If I had time, I would read.", fr: "Si j'avais le temps, je lirais.", change: "tense" },
        { id: "w8-if-5", en: "If she had time, she would read.", fr: "Si elle avait le temps, elle lirait.", change: "subject" },
      ],
    },
    {
      id: "w8-known",
      title: "If I had known",
      lead: "An unreal past condition, built from the week 6 past.",
      items: [
        { id: "w8-known-1", en: "If I had known, I would have come.", fr: "Si j'avais su, je serais venu.", change: "start", startsInFrench: true, note: "A woman says Si j'avais su, je serais venue." },
        { id: "w8-known-2", en: "If she had known, she would have come.", fr: "Si elle avait su, elle serait venue.", change: "subject" },
        { id: "w8-known-3", en: "If I had known, I would have taken the train.", fr: "Si j'avais su, j'aurais pris le train.", change: "noun" },
        { id: "w8-known-4", en: "If I had known, I would not have come.", fr: "Si j'avais su, je ne serais pas venu.", change: "negation", note: "A woman says Si j'avais su, je ne serais pas venue." },
      ],
    },
    {
      id: "w8-work",
      title: "Going to work, if the train runs",
      lead: "The week 1 phrase returns inside a condition.",
      items: [
        { id: "w8-work-1", en: "I am going to work.", fr: "Je vais au travail.", change: "review", startsInFrench: true },
        { id: "w8-work-2", en: "If the train leaves, I will go to work.", fr: "Si le train part, j'irai au travail.", change: "tense" },
        { id: "w8-work-3", en: "If the train does not leave, I will not go to work.", fr: "Si le train ne part pas, je n'irai pas au travail.", change: "negation" },
        { id: "w8-work-4", en: "If the train leaves, she will go to work.", fr: "Si le train part, elle ira au travail.", change: "subject" },
      ],
    },
  ],
  9: [
    {
      id: "w9-say",
      title: "Reporting what he said",
      lead: "A direct sentence comes back as reported speech.",
      items: [
        { id: "w9-say-1", en: "He says that he is arriving soon.", fr: "Il dit qu'il arrive bientôt.", change: "start", startsInFrench: true },
        { id: "w9-say-2", en: "He said that he would arrive soon.", fr: "Il a dit qu'il arriverait bientôt.", change: "tense" },
        { id: "w9-say-3", en: "She said that she would arrive soon.", fr: "Elle a dit qu'elle arriverait bientôt.", change: "subject" },
        { id: "w9-say-4", en: "He said that he would not arrive soon.", fr: "Il a dit qu'il n'arriverait pas bientôt.", change: "negation" },
      ],
    },
    {
      id: "w9-ask",
      title: "Reporting a question",
      lead: "The week 4 question comes back as a reported question.",
      items: [
        { id: "w9-ask-1", en: "Are you going to work?", fr: "Vous allez au travail ?", change: "review", startsInFrench: true },
        { id: "w9-ask-2", en: "She asked if I was going to work.", fr: "Elle a demandé si j'allais au travail.", change: "tense" },
        { id: "w9-ask-3", en: "She asked if we were going to work.", fr: "Elle a demandé si nous allions au travail.", change: "subject" },
        { id: "w9-ask-4", en: "She asked if I was not going to work.", fr: "Elle a demandé si je n'allais pas au travail.", change: "negation" },
      ],
    },
    {
      id: "w9-book",
      title: "The book that I am reading",
      lead: "A relative pronoun replaces the repeated noun.",
      items: [
        { id: "w9-book-1", en: "I am reading the book.", fr: "Je lis le livre.", change: "start", startsInFrench: true },
        { id: "w9-book-2", en: "Here is the book that I am reading.", fr: "Voici le livre que je lis.", change: "noun" },
        { id: "w9-book-3", en: "Here is the book that she is reading.", fr: "Voici le livre qu'elle lit.", change: "subject" },
        { id: "w9-book-4", en: "Here is the train that leaves at noon.", fr: "Voici le train qui part à midi.", change: "noun" },
      ],
    },
  ],
  10: [
    {
      id: "w10-there",
      title: "Going there",
      lead: "The week 1 place becomes the pronoun y.",
      items: [
        { id: "w10-there-1", en: "I am going to work.", fr: "Je vais au travail.", change: "review", startsInFrench: true },
        { id: "w10-there-2", en: "I am going there.", fr: "J'y vais.", change: "noun", note: "Y replaces au travail." },
        { id: "w10-there-3", en: "She is going there.", fr: "Elle y va.", change: "subject" },
        { id: "w10-there-4", en: "I am not going there.", fr: "Je n'y vais pas.", change: "negation" },
        { id: "w10-there-5", en: "Are you going there?", fr: "Vous y allez ?", change: "question" },
      ],
    },
    {
      id: "w10-some",
      title: "Wanting some",
      lead: "The week 1 coffee phrase returns, then the noun becomes en.",
      items: [
        { id: "w10-some-1", en: "I want a coffee.", fr: "Je veux un café.", change: "review", startsInFrench: true },
        { id: "w10-some-2", en: "I want some.", fr: "J'en veux.", change: "noun", note: "En replaces a quantity, here some coffee." },
        { id: "w10-some-3", en: "She wants some.", fr: "Elle en veut.", change: "subject" },
        { id: "w10-some-4", en: "I do not want any.", fr: "Je n'en veux pas.", change: "negation" },
      ],
    },
    {
      id: "w10-just",
      title: "Having just arrived",
      lead: "An idiomatic frame, changed one piece at a time.",
      items: [
        { id: "w10-just-1", en: "I have just arrived.", fr: "Je viens d'arriver.", change: "start", startsInFrench: true },
        { id: "w10-just-2", en: "She has just arrived.", fr: "Elle vient d'arriver.", change: "subject" },
        { id: "w10-just-3", en: "I have just left.", fr: "Je viens de partir.", change: "noun" },
        { id: "w10-just-4", en: "I am in the middle of reading.", fr: "Je suis en train de lire.", change: "tense" },
      ],
    },
  ],
  11: [
    {
      id: "w11-morning",
      title: "Getting up",
      lead: "A reflexive morning phrase, with one change at a time.",
      items: [
        { id: "w11-morning-1", en: "I get up at seven.", fr: "Je me lève à sept heures.", change: "start", startsInFrench: true },
        { id: "w11-morning-2", en: "She gets up at seven.", fr: "Elle se lève à sept heures.", change: "subject" },
        { id: "w11-morning-3", en: "We get up at seven.", fr: "Nous nous levons à sept heures.", change: "subject" },
        { id: "w11-morning-4", en: "I get up at eight.", fr: "Je me lève à huit heures.", change: "noun" },
        { id: "w11-morning-5", en: "I do not get up at seven.", fr: "Je ne me lève pas à sept heures.", change: "negation" },
      ],
    },
    {
      id: "w11-live",
      title: "Living near the station",
      lead: "A week 11 verb, then the same idea with a reflexive feeling.",
      items: [
        { id: "w11-live-1", en: "I live near the station.", fr: "J'habite près de la gare.", change: "start", startsInFrench: true },
        { id: "w11-live-2", en: "She lives near the station.", fr: "Elle habite près de la gare.", change: "subject" },
        { id: "w11-live-3", en: "I live near the park.", fr: "J'habite près du parc.", change: "noun" },
        { id: "w11-live-4", en: "I am getting used to it.", fr: "Je m'y habitue.", change: "tense" },
      ],
    },
    {
      id: "w11-work",
      title: "Going to work, then resting",
      lead: "The week 1 phrase returns, then a reflexive rest.",
      items: [
        { id: "w11-work-1", en: "I am going to work.", fr: "Je vais au travail.", change: "review", startsInFrench: true },
        { id: "w11-work-2", en: "After work, I rest.", fr: "Après le travail, je me repose.", change: "tense" },
        { id: "w11-work-3", en: "After work, she rests.", fr: "Après le travail, elle se repose.", change: "subject" },
        { id: "w11-work-4", en: "After work, I do not rest.", fr: "Après le travail, je ne me repose pas.", change: "negation" },
      ],
    },
  ],
  12: [
    {
      id: "w12-order",
      title: "Ordering the dish of the day",
      lead: "A week 12 verb at the table.",
      items: [
        { id: "w12-order-1", en: "I am going to order the dish of the day.", fr: "Je vais commander le plat du jour.", change: "start", startsInFrench: true },
        { id: "w12-order-2", en: "She is going to order the dish of the day.", fr: "Elle va commander le plat du jour.", change: "subject" },
        { id: "w12-order-3", en: "I am going to order the soup.", fr: "Je vais commander la soupe.", change: "noun" },
        { id: "w12-order-4", en: "I am not going to order the dish of the day.", fr: "Je ne vais pas commander le plat du jour.", change: "negation" },
      ],
    },
    {
      id: "w12-pain",
      title: "Saying where it hurts",
      lead: "A health phrase, then a question.",
      items: [
        { id: "w12-pain-1", en: "I have a headache.", fr: "J'ai mal à la tête.", change: "start", startsInFrench: true },
        { id: "w12-pain-2", en: "She has a headache.", fr: "Elle a mal à la tête.", change: "subject" },
        { id: "w12-pain-3", en: "I have a stomach ache.", fr: "J'ai mal au ventre.", change: "noun" },
        { id: "w12-pain-4", en: "Where does it hurt?", fr: "Où avez-vous mal ?", change: "question" },
      ],
    },
    {
      id: "w12-coffee",
      title: "Avoiding coffee in the evening",
      lead: "The coffee phrase returns with a week 12 verb.",
      items: [
        { id: "w12-coffee-1", en: "I want a coffee.", fr: "Je veux un café.", change: "review", startsInFrench: true },
        { id: "w12-coffee-2", en: "I avoid coffee in the evening.", fr: "J'évite le café le soir.", change: "tense" },
        { id: "w12-coffee-3", en: "She avoids coffee in the evening.", fr: "Elle évite le café le soir.", change: "subject" },
        { id: "w12-coffee-4", en: "I do not avoid coffee in the evening.", fr: "Je n'évite pas le café le soir.", change: "negation" },
      ],
    },
  ],
  13: [
    {
      id: "w13-check",
      title: "Checking the time",
      lead: "A week 13 verb in a work sentence.",
      items: [
        { id: "w13-check-1", en: "I check the time.", fr: "Je vérifie l'heure.", change: "start", startsInFrench: true },
        { id: "w13-check-2", en: "She checks the time.", fr: "Elle vérifie l'heure.", change: "subject" },
        { id: "w13-check-3", en: "I check the file.", fr: "Je vérifie le dossier.", change: "noun" },
        { id: "w13-check-4", en: "Do you check the time?", fr: "Vous vérifiez l'heure ?", change: "question" },
      ],
    },
    {
      id: "w13-send",
      title: "Sending the report",
      lead: "The week 5 sending phrase returns in a work setting.",
      items: [
        { id: "w13-send-1", en: "I am going to send a message.", fr: "Je vais envoyer un message.", change: "review", startsInFrench: true },
        { id: "w13-send-2", en: "I am going to send the report.", fr: "Je vais envoyer le rapport.", change: "noun" },
        { id: "w13-send-3", en: "She is going to send the report.", fr: "Elle va envoyer le rapport.", change: "subject" },
        { id: "w13-send-4", en: "I am not going to send the report.", fr: "Je ne vais pas envoyer le rapport.", change: "negation" },
      ],
    },
    {
      id: "w13-meet",
      title: "The meeting is postponed",
      lead: "A passive work sentence, brought back from week 7.",
      items: [
        { id: "w13-meet-1", en: "The report was written yesterday.", fr: "Le rapport a été écrit hier.", change: "review", startsInFrench: true },
        { id: "w13-meet-2", en: "The meeting is postponed.", fr: "La réunion est reportée.", change: "noun" },
        { id: "w13-meet-3", en: "The meeting is not postponed.", fr: "La réunion n'est pas reportée.", change: "negation" },
        { id: "w13-meet-4", en: "Is the meeting postponed?", fr: "La réunion est-elle reportée ?", change: "question" },
      ],
    },
  ],
  14: [
    {
      id: "w14-book",
      title: "Booking two seats",
      lead: "A week 14 verb for travel.",
      items: [
        { id: "w14-book-1", en: "I would like to book two seats.", fr: "Je voudrais réserver deux places.", change: "start", startsInFrench: true },
        { id: "w14-book-2", en: "We would like to book two seats.", fr: "Nous voudrions réserver deux places.", change: "subject" },
        { id: "w14-book-3", en: "I would like to book a room.", fr: "Je voudrais réserver une chambre.", change: "noun" },
        { id: "w14-book-4", en: "Would you like to book two seats?", fr: "Vous voudriez réserver deux places ?", change: "question" },
      ],
    },
    {
      id: "w14-board",
      title: "Boarding the train",
      lead: "The week 1 train phrase returns as boarding.",
      items: [
        { id: "w14-board-1", en: "I take the train.", fr: "Je prends le train.", change: "review", startsInFrench: true },
        { id: "w14-board-2", en: "I am boarding the train.", fr: "Je monte dans le train.", change: "tense" },
        { id: "w14-board-3", en: "She is boarding the train.", fr: "Elle monte dans le train.", change: "subject" },
        { id: "w14-board-4", en: "I am not boarding the train.", fr: "Je ne monte pas dans le train.", change: "negation" },
      ],
    },
    {
      id: "w14-change",
      title: "Asking about a change",
      lead: "The week 4 question pattern returns for a journey.",
      items: [
        { id: "w14-change-1", en: "Are you going to work?", fr: "Vous allez au travail ?", change: "review", startsInFrench: true },
        { id: "w14-change-2", en: "Do I have to change in Lyon?", fr: "Est-ce que je dois changer à Lyon ?", change: "question" },
        { id: "w14-change-3", en: "Do I have to change in Paris?", fr: "Est-ce que je dois changer à Paris ?", change: "noun" },
        { id: "w14-change-4", en: "Do I have to change in Lyon tomorrow?", fr: "Est-ce que je dois changer à Lyon demain ?", change: "noun" },
      ],
    },
  ],
  15: [
    {
      id: "w15-thanks",
      title: "Thanking someone",
      lead: "A week 15 verb, with one change at a time.",
      items: [
        { id: "w15-thanks-1", en: "I thank you for your patience.", fr: "Je vous remercie de votre patience.", change: "start", startsInFrench: true },
        { id: "w15-thanks-2", en: "She thanks you for your patience.", fr: "Elle vous remercie de votre patience.", change: "subject" },
        { id: "w15-thanks-3", en: "I thank you for your help.", fr: "Je vous remercie de votre aide.", change: "noun" },
        { id: "w15-thanks-4", en: "I do not thank you for this message.", fr: "Je ne vous remercie pas pour ce message.", change: "negation" },
      ],
    },
    {
      id: "w15-miss",
      title: "Saying that someone is missed",
      lead: "A feeling phrase, then the same feeling about a place.",
      items: [
        { id: "w15-miss-1", en: "I miss you.", fr: "Tu me manques.", change: "start", startsInFrench: true },
        { id: "w15-miss-2", en: "He or she misses you.", fr: "Tu lui manques.", change: "subject", startsInFrench: true },
        { id: "w15-miss-3", en: "I miss Paris.", fr: "Paris me manque.", change: "noun" },
        { id: "w15-miss-4", en: "I do not miss Paris.", fr: "Paris ne me manque pas.", change: "negation" },
      ],
    },
    {
      id: "w15-sorry",
      title: "Apologising again",
      lead: "The week 3 apology returns, then becomes a request for forgiveness.",
      items: [
        { id: "w15-sorry-1", en: "I am sorry.", fr: "Je suis désolé.", change: "review", startsInFrench: true, note: "A woman says Je suis désolée." },
        { id: "w15-sorry-2", en: "I apologise for being late.", fr: "Je m'excuse pour mon retard.", change: "tense" },
        { id: "w15-sorry-3", en: "I forgive you.", fr: "Je te pardonne.", change: "noun" },
        { id: "w15-sorry-4", en: "I do not apologise for this delay.", fr: "Je ne m'excuse pas pour ce retard.", change: "negation" },
      ],
    },
  ],
  16: [
    {
      id: "w16-send",
      title: "Sending the file",
      lead: "The week 13 report phrase returns as a file.",
      items: [
        { id: "w16-send-1", en: "I am going to send the report.", fr: "Je vais envoyer le rapport.", change: "review", startsInFrench: true },
        { id: "w16-send-2", en: "I am going to send the file.", fr: "Je vais envoyer le fichier.", change: "noun" },
        { id: "w16-send-3", en: "She is going to send the file.", fr: "Elle va envoyer le fichier.", change: "subject" },
        { id: "w16-send-4", en: "The file will not open.", fr: "Le fichier ne s'ouvre pas.", change: "negation" },
      ],
    },
    {
      id: "w16-save",
      title: "Saving the document",
      lead: "A week 16 verb, with one change at a time.",
      items: [
        { id: "w16-save-1", en: "I save the document.", fr: "J'enregistre le document.", change: "start", startsInFrench: true },
        { id: "w16-save-2", en: "She saves the document.", fr: "Elle enregistre le document.", change: "subject" },
        { id: "w16-save-3", en: "I save the message.", fr: "J'enregistre le message.", change: "noun" },
        { id: "w16-save-4", en: "Do you save the document?", fr: "Vous enregistrez le document ?", change: "question" },
      ],
    },
    {
      id: "w16-hear",
      title: "A bad connection",
      lead: "A listening problem, then a request.",
      items: [
        { id: "w16-hear-1", en: "I can hardly hear you.", fr: "Je vous entends mal.", change: "start", startsInFrench: true },
        { id: "w16-hear-2", en: "I cannot hear you.", fr: "Je ne vous entends pas.", change: "negation" },
        { id: "w16-hear-3", en: "Can you repeat that?", fr: "Pouvez-vous répéter ?", change: "review" },
        { id: "w16-hear-4", en: "Can you repeat that more slowly?", fr: "Pouvez-vous répéter plus lentement ?", change: "noun" },
      ],
    },
  ],
  17: [
    {
      id: "w17-vote",
      title: "Voting on Sunday",
      lead: "A week 17 verb.",
      items: [
        { id: "w17-vote-1", en: "I am going to vote on Sunday.", fr: "Je vais voter dimanche.", change: "start", startsInFrench: true },
        { id: "w17-vote-2", en: "She is going to vote on Sunday.", fr: "Elle va voter dimanche.", change: "subject" },
        { id: "w17-vote-3", en: "I am going to vote on Monday.", fr: "Je vais voter lundi.", change: "noun" },
        { id: "w17-vote-4", en: "Are you going to vote on Sunday?", fr: "Vous allez voter dimanche ?", change: "question" },
      ],
    },
    {
      id: "w17-view",
      title: "Giving an opinion",
      lead: "An opinion frame from earlier weeks, reused here.",
      items: [
        { id: "w17-view-1", en: "In my opinion, it is unfair.", fr: "À mon avis, c'est injuste.", change: "start", startsInFrench: true },
        { id: "w17-view-2", en: "In my opinion, it is fair.", fr: "À mon avis, c'est juste.", change: "noun" },
        { id: "w17-view-3", en: "I do not agree.", fr: "Je ne suis pas d'accord.", change: "negation" },
        { id: "w17-view-4", en: "I share your opinion.", fr: "Je partage votre avis.", change: "review" },
      ],
    },
    {
      id: "w17-law",
      title: "A law that was passed",
      lead: "The week 7 passive returns for a public decision.",
      items: [
        { id: "w17-law-1", en: "The report was written yesterday.", fr: "Le rapport a été écrit hier.", change: "review", startsInFrench: true },
        { id: "w17-law-2", en: "The law was passed yesterday.", fr: "La loi a été votée hier.", change: "noun" },
        { id: "w17-law-3", en: "The law was not passed yesterday.", fr: "La loi n'a pas été votée hier.", change: "negation" },
        { id: "w17-law-4", en: "Was the law passed yesterday?", fr: "La loi a-t-elle été votée hier ?", change: "question" },
      ],
    },
  ],
  18: [
    {
      id: "w18-cost",
      title: "Asking the price",
      lead: "A week 18 verb, then the week 2 price question.",
      items: [
        { id: "w18-cost-1", en: "This ticket costs twenty euros.", fr: "Ce billet coûte vingt euros.", change: "start", startsInFrench: true },
        { id: "w18-cost-2", en: "This ticket costs thirty euros.", fr: "Ce billet coûte trente euros.", change: "noun" },
        { id: "w18-cost-3", en: "How much does that cost?", fr: "Combien ça coûte ?", change: "review" },
        { id: "w18-cost-4", en: "How much does that come to?", fr: "Combien ça fait ?", change: "question" },
      ],
    },
    {
      id: "w18-refund",
      title: "Asking for a refund",
      lead: "A polite request from week 6, reused for money.",
      items: [
        { id: "w18-refund-1", en: "I would like a coffee.", fr: "Je voudrais un café.", change: "review", startsInFrench: true },
        { id: "w18-refund-2", en: "I would like a refund.", fr: "Je voudrais un remboursement.", change: "noun" },
        { id: "w18-refund-3", en: "We would like a refund.", fr: "Nous voudrions un remboursement.", change: "subject" },
        { id: "w18-refund-4", en: "Would you like a refund?", fr: "Vous voudriez un remboursement ?", change: "question" },
      ],
    },
    {
      id: "w18-save",
      title: "Putting money aside",
      lead: "A week 18 verb about saving.",
      items: [
        { id: "w18-save-1", en: "I am saving up for a bike.", fr: "J'économise pour un vélo.", change: "start", startsInFrench: true },
        { id: "w18-save-2", en: "She is saving up for a bike.", fr: "Elle économise pour un vélo.", change: "subject" },
        { id: "w18-save-3", en: "I am not saving up this month.", fr: "Je n'économise pas ce mois-ci.", change: "negation" },
        { id: "w18-save-4", en: "Are you saving up for a bike?", fr: "Vous économisez pour un vélo ?", change: "question" },
      ],
    },
  ],
  19: [
    {
      id: "w19-repair",
      title: "Repairing the pump",
      lead: "A week 19 verb in the workshop.",
      items: [
        { id: "w19-repair-1", en: "The technician is going to repair the pump.", fr: "Le technicien va réparer la pompe.", change: "start", startsInFrench: true },
        { id: "w19-repair-2", en: "The technician is going to repair the motor.", fr: "Le technicien va réparer le moteur.", change: "noun" },
        { id: "w19-repair-3", en: "She is going to repair the pump.", fr: "Elle va réparer la pompe.", change: "subject" },
        { id: "w19-repair-4", en: "The pump was repaired yesterday.", fr: "La pompe a été réparée hier.", change: "tense" },
      ],
    },
    {
      id: "w19-stop",
      title: "Stopping the machine",
      lead: "A safety instruction, then the negative.",
      items: [
        { id: "w19-stop-1", en: "Switch off the power.", fr: "Coupez le courant.", change: "start", startsInFrench: true },
        { id: "w19-stop-2", en: "Do not open the door.", fr: "N'ouvrez pas la porte.", change: "negation" },
        { id: "w19-stop-3", en: "The light is red.", fr: "Le voyant est rouge.", change: "noun" },
        { id: "w19-stop-4", en: "Do not open the door, the light is red.", fr: "N'ouvrez pas la porte, le voyant est rouge.", change: "negation" },
      ],
    },
    {
      id: "w19-check",
      title: "Checking the measurement",
      lead: "The week 13 checking phrase returns in the workshop.",
      items: [
        { id: "w19-check-1", en: "I check the time.", fr: "Je vérifie l'heure.", change: "review", startsInFrench: true },
        { id: "w19-check-2", en: "I check the measurement.", fr: "Je vérifie la mesure.", change: "noun" },
        { id: "w19-check-3", en: "The measurement must be done again.", fr: "Il faut refaire la mesure.", change: "tense" },
        { id: "w19-check-4", en: "She checks the measurement.", fr: "Elle vérifie la mesure.", change: "subject" },
      ],
    },
  ],
  20: [
    {
      id: "w20-revise",
      title: "Revising the sentences",
      lead: "A week 20 verb, then the same habit with another subject.",
      items: [
        { id: "w20-revise-1", en: "I am going to revise this evening.", fr: "Je vais réviser ce soir.", change: "start", startsInFrench: true },
        { id: "w20-revise-2", en: "She is going to revise this evening.", fr: "Elle va réviser ce soir.", change: "subject" },
        { id: "w20-revise-3", en: "I am going to revise tomorrow.", fr: "Je vais réviser demain.", change: "noun" },
        { id: "w20-revise-4", en: "Are you going to revise this evening?", fr: "Vous allez réviser ce soir ?", change: "question" },
      ],
    },
    {
      id: "w20-progress",
      title: "Making progress",
      lead: "A progress phrase, then a limit.",
      items: [
        { id: "w20-progress-1", en: "I am making progress.", fr: "Je fais des progrès.", change: "start", startsInFrench: true },
        { id: "w20-progress-2", en: "She is making progress.", fr: "Elle fait des progrès.", change: "subject" },
        { id: "w20-progress-3", en: "I still make mistakes.", fr: "Je me trompe encore.", change: "negation" },
        { id: "w20-progress-4", en: "I understand better.", fr: "Je comprends mieux.", change: "tense" },
      ],
    },
    {
      id: "w20-back",
      title: "The first phrase, brought back",
      lead: "Week 1 returns at the end of the course, then moves through the tenses already learned.",
      items: [
        { id: "w20-back-1", en: "I am going to work.", fr: "Je vais au travail.", change: "review", startsInFrench: true },
        { id: "w20-back-2", en: "Yesterday I went to work.", fr: "Hier, je suis allé au travail.", change: "tense", startsInFrench: true },
        { id: "w20-back-3", en: "Tomorrow I will go to work.", fr: "Demain, j'irai au travail.", change: "tense" },
        { id: "w20-back-4", en: "I would go to work.", fr: "J'irais au travail.", change: "tense" },
        { id: "w20-back-5", en: "I have to go to work.", fr: "Il faut que j'aille au travail.", change: "tense" },
        { id: "w20-back-6", en: "I am not going to work.", fr: "Je ne vais pas au travail.", change: "negation" },
      ],
    },
  ],
};

export function phrasesForWeek(week: number): PhraseChain[] {
  return phraseChains[week] ?? [];
}
