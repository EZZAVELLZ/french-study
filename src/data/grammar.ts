import type { GrammarTopic } from "./types";

export const grammarTopics: GrammarTopic[] = [
  {
    id: "gender-articles",
    order: 1,
    level: "A1–A2",
    title: "Gender and articles",
    week: 1,
    summary: "Every French noun is masculine or feminine. Learn the noun with le, la or l'.",
    sections: [
      {
        heading: "Definite articles",
        body: "le is masculine singular, la is feminine singular, l' is used before a vowel or mute h, and les is plural for both genders. An article is the little word before a noun.",
        examples: [
          { fr: "le train", en: "the train" },
          { fr: "la gare", en: "the station" },
          { fr: "l'eau", en: "the water" },
          { fr: "les clés", en: "the keys" },
        ],
        forms: [
          { form: "le", meaning: "the, with a masculine singular noun", fr: "Le train arrive à midi.", en: "The train arrives at noon." },
          { form: "la", meaning: "the, with a feminine singular noun", fr: "La gare est près d'ici.", en: "The station is near here." },
          { form: "l'", meaning: "the, before a vowel or mute h", fr: "L'eau est froide.", en: "The water is cold." },
          { form: "les", meaning: "the, with a plural noun", fr: "Les clés sont sur la table.", en: "The keys are on the table." },
        ],
      },
      {
        heading: "Indefinite articles",
        body: "un is masculine, une is feminine, and des is the plural 'some'.",
        examples: [
          { fr: "un café", en: "a coffee" },
          { fr: "une maison", en: "a house" },
          { fr: "des amis", en: "some friends" },
        ],
        forms: [
          { form: "un", meaning: "a or an, with a masculine noun", fr: "Je veux un café.", en: "I want a coffee." },
          { form: "une", meaning: "a or an, with a feminine noun", fr: "C'est une grande maison.", en: "It is a big house." },
          { form: "des", meaning: "some, with a plural noun", fr: "J'ai des amis à Lyon.", en: "I have some friends in Lyon." },
        ],
      },
    ],
    questions: [
      { prompt: "Which article goes with maison?", options: ["le", "la", "les"], answer: 1 },
      { prompt: "Which article goes with train?", options: ["la", "le", "une"], answer: 1 },
      { prompt: "How do you say 'the water'?", options: ["le eau", "la eau", "l'eau"], answer: 2 },
      { prompt: "What is the plural of le billet?", options: ["les billets", "des billet", "le billets"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « La maison est grande », which word is the article?",
        explain: "The article is the little word before a noun. It is the word that means the, a, or some.",
        options: ["La", "maison", "grande"],
        answer: 0,
      },
      {
        prompt: "In « La maison est grande », which word is the noun?",
        explain: "The noun is the person, place, or thing. Here it is the thing being described.",
        options: ["La", "maison", "est"],
        answer: 1,
      },
    ],
  },
  {
    id: "present-tense",
    order: 2,
    level: "A1–A2",
    title: "Present tense",
    week: 1,
    summary: "The present covers 'I go', 'I am going' and often near plans. Learn the endings with the verb.",
    sections: [
      {
        heading: "Regular -er verbs",
        body: "parler: je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent. The conjugated verb is the form that changes with the subject.",
        examples: [
          { fr: "Je parle français.", en: "I speak French." },
          { fr: "Nous parlons souvent.", en: "We often talk." },
        ],
        forms: [
          { form: "je parle", meaning: "I speak", fr: "Je parle français.", en: "I speak French." },
          { form: "tu parles", meaning: "you speak", fr: "Tu parles anglais ?", en: "Do you speak English?" },
          { form: "il/elle/on parle", meaning: "he, she, or one speaks", fr: "Elle parle lentement.", en: "She speaks slowly." },
          { form: "nous parlons", meaning: "we speak", fr: "Nous parlons souvent.", en: "We often talk." },
          { form: "vous parlez", meaning: "you speak", fr: "Vous parlez français ?", en: "Do you speak French?" },
          { form: "ils/elles parlent", meaning: "they speak", fr: "Ils parlent de Paris.", en: "They are talking about Paris." },
        ],
      },
      {
        heading: "High-frequency irregulars",
        body: "être, avoir, aller, faire and prendre do not follow the regular pattern. Learn them as whole forms.",
        examples: [
          { fr: "Je suis prêt.", en: "I am ready." },
          { fr: "J'ai le temps.", en: "I have time." },
          { fr: "Je vais au travail.", en: "I go to work." },
          { fr: "Je fais du café.", en: "I make coffee." },
          { fr: "Je prends le train.", en: "I take the train." },
        ],
        forms: [
          { form: "je suis", meaning: "I am", fr: "Je suis prêt.", en: "I am ready." },
          { form: "j'ai", meaning: "I have", fr: "J'ai le temps.", en: "I have time." },
          { form: "je vais", meaning: "I go", fr: "Je vais au travail.", en: "I go to work." },
          { form: "je fais", meaning: "I do or I make", fr: "Je fais du café.", en: "I make coffee." },
          { form: "je prends", meaning: "I take", fr: "Je prends le train.", en: "I take the train." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Je _____ au travail.", options: ["vais", "vas", "allez"], answer: 0 },
      { prompt: "Complete: Nous _____ français.", options: ["parle", "parlons", "parlez"], answer: 1 },
      { prompt: "Complete: Elle _____ un café.", options: ["prends", "prend", "prenez"], answer: 1 },
      { prompt: "Which form matches 'they are'?", options: ["ils sont", "ils est", "ils ont"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Je vais au travail », which word is the conjugated verb?",
        explain: "The conjugated verb is the verb form that changes with the subject. The subject here is je, so the verb is the form that goes with je.",
        options: ["Je", "vais", "travail"],
        answer: 1,
      },
      {
        prompt: "In « Je vais au travail », which word is the subject?",
        explain: "The subject is the person or thing that does the action. Ask: who goes?",
        options: ["Je", "vais", "au"],
        answer: 0,
      },
      {
        prompt: "In « Je fais du café », which word is the object?",
        explain: "The object is the person or thing that receives the action. Ask: what do I make?",
        options: ["Je", "fais", "café"],
        answer: 2,
      },
    ],
  },
  {
    id: "passe-compose",
    order: 3,
    level: "A1–A2",
    title: "Passé composé",
    week: 2,
    summary: "The main spoken past tense: avoir or être plus a past participle.",
    sections: [
      {
        heading: "With avoir",
        body: "Most verbs use avoir plus a past participle: j'ai parlé, tu as mangé, il a pris. The past participle is the second verb form, like taken in I have taken.",
        examples: [
          { fr: "J'ai pris le train.", en: "I took the train." },
          { fr: "Nous avons mangé au restaurant.", en: "We ate at the restaurant." },
        ],
        forms: [
          { form: "parlé", meaning: "spoken, talked", fr: "J'ai parlé avec Marie.", en: "I spoke with Marie." },
          { form: "mangé", meaning: "eaten", fr: "Nous avons mangé au restaurant.", en: "We ate at the restaurant." },
          { form: "pris", meaning: "taken", fr: "J'ai pris le train.", en: "I took the train." },
          { form: "bu", meaning: "drunk", fr: "J'ai bu de l'eau.", en: "I drank some water." },
          { form: "lu", meaning: "read", fr: "J'ai lu le journal.", en: "I read the newspaper." },
          { form: "écrit", meaning: "written", fr: "J'ai écrit un message.", en: "I wrote a message." },
          { form: "vu", meaning: "seen", fr: "J'ai vu mes parents.", en: "I saw my parents." },
          { form: "fait", meaning: "done, made", fr: "J'ai fait du café.", en: "I made coffee." },
        ],
      },
      {
        heading: "With être",
        body: "Movement and reflexive verbs use être. The participle agrees with the subject: elle est allée, ils sont partis.",
        examples: [
          { fr: "Elle est venue de Paris.", en: "She came from Paris." },
          { fr: "Ils sont partis tôt.", en: "They left early." },
        ],
        forms: [
          { form: "allé / allée", meaning: "gone", fr: "Elle est allée à Paris.", en: "She went to Paris." },
          { form: "venu / venue", meaning: "come", fr: "Elle est venue de Paris.", en: "She came from Paris." },
          { form: "parti / partie", meaning: "left", fr: "Ils sont partis tôt.", en: "They left early." },
          { form: "arrivé / arrivée", meaning: "arrived", fr: "Elle est arrivée à midi.", en: "She arrived at noon." },
          { form: "resté / restée", meaning: "stayed", fr: "Elle est restée à la maison.", en: "She stayed at home." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Hier, j'_____ le train.", options: ["ai pris", "suis pris", "ai prendre"], answer: 0 },
      { prompt: "Complete: Elle _____ à Paris.", options: ["a allée", "est allée", "est allé"], answer: 1 },
      { prompt: "Which auxiliary does manger use?", options: ["avoir", "être", "aller"], answer: 0 },
      { prompt: "Complete: Ils _____ tôt.", options: ["ont parti", "sont partis", "sont parti"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « J'ai pris le train », which word is the past participle?",
        explain: "The past participle is the second verb form in the past tense. It is the form that means taken, spoken, or gone. It does not change with je, tu, or il when the helping verb is avoir.",
        options: ["ai", "pris", "train"],
        answer: 1,
      },
      {
        prompt: "In « J'ai pris le train », which word is the conjugated verb?",
        explain: "The conjugated verb is the helping verb that changes with the subject. Here j' goes with ai.",
        options: ["ai", "pris", "le"],
        answer: 0,
      },
      {
        prompt: "In « J'ai pris le train », which word is the object?",
        explain: "The object is the person or thing that receives the action. Ask: what did I take?",
        options: ["ai", "pris", "train"],
        answer: 2,
      },
    ],
  },
  {
    id: "futur-proche",
    order: 4,
    level: "A1–A2",
    title: "Futur proche",
    week: 2,
    summary: "Near future: aller in the present plus an infinitive.",
    sections: [
      {
        heading: "Form",
        body: "The futur proche uses aller in the present, then the infinitive. The infinitive is the dictionary form of the verb, the form that means to take or to leave.",
        examples: [
          { fr: "Je vais prendre le train.", en: "I am going to take the train." },
          { fr: "Nous allons partir demain.", en: "We are going to leave tomorrow." },
        ],
        forms: [
          { form: "je vais", meaning: "I am going to", fr: "Je vais prendre le train.", en: "I am going to take the train." },
          { form: "tu vas", meaning: "you are going to", fr: "Tu vas partir demain ?", en: "Are you going to leave tomorrow?" },
          { form: "il/elle/on va", meaning: "he, she, or one is going to", fr: "Elle va arriver bientôt.", en: "She is going to arrive soon." },
          { form: "nous allons", meaning: "we are going to", fr: "Nous allons partir demain.", en: "We are going to leave tomorrow." },
          { form: "vous allez", meaning: "you are going to", fr: "Vous allez prendre le bus ?", en: "Are you going to take the bus?" },
          { form: "ils/elles vont", meaning: "they are going to", fr: "Ils vont arriver bientôt.", en: "They are going to arrive soon." },
          { form: "prendre", meaning: "to take, the infinitive", fr: "Je vais prendre le train.", en: "I am going to take the train." },
        ],
      },
    ],
    questions: [
      { prompt: "How do you say 'I am going to take the train'?", options: ["Je prends le train.", "Je vais prendre le train.", "J'ai pris le train."], answer: 1 },
      { prompt: "Complete: Ils _____ arriver bientôt.", options: ["vont", "allez", "va"], answer: 0 },
      { prompt: "What follows aller in the futur proche?", options: ["a past participle", "an infinitive", "a noun only"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Je vais prendre le train », which word is the conjugated verb?",
        explain: "The conjugated verb is the form of aller that changes with the subject. Je goes with vais.",
        options: ["vais", "prendre", "train"],
        answer: 0,
      },
      {
        prompt: "In « Je vais prendre le train », which word is the infinitive?",
        explain: "The infinitive is the dictionary form of the verb. It is the to-form: to take, to leave, to speak. It does not change with the subject.",
        options: ["vais", "prendre", "le"],
        answer: 1,
      },
      {
        prompt: "In « Je vais prendre le train », which word is the object?",
        explain: "The object is the person or thing that receives the action. Ask: what am I going to take?",
        options: ["vais", "prendre", "train"],
        answer: 2,
      },
    ],
  },
  {
    id: "imparfait",
    order: 5,
    level: "A1–A2",
    title: "Imparfait",
    week: 3,
    summary: "The imparfait describes background, habits and ongoing states in the past.",
    sections: [
      {
        heading: "Form",
        body: "Take the nous form of the present, drop -ons, add -ais, -ais, -ait, -ions, -iez, -aient. Être is irregular: j'étais.",
        examples: [
          { fr: "Quand j'étais enfant, j'habitais à Lyon.", en: "When I was a child, I lived in Lyon." },
          { fr: "Il pleuvait quand nous sommes sortis.", en: "It was raining when we went out." },
        ],
        forms: [
          { form: "je parlais", meaning: "I was speaking, I used to speak", fr: "Je parlais souvent avec elle.", en: "I used to speak with her often." },
          { form: "tu parlais", meaning: "you were speaking", fr: "Tu parlais de ton voyage.", en: "You were talking about your trip." },
          { form: "il/elle/on parlait", meaning: "he, she, or one was speaking", fr: "Elle parlait lentement.", en: "She was speaking slowly." },
          { form: "nous parlions", meaning: "we were speaking", fr: "Nous parlions de Paris.", en: "We were talking about Paris." },
          { form: "vous parliez", meaning: "you were speaking", fr: "Vous parliez anglais ?", en: "Were you speaking English?" },
          { form: "ils/elles parlaient", meaning: "they were speaking", fr: "Ils parlaient encore.", en: "They were still talking." },
          { form: "j'étais", meaning: "I was", fr: "Quand j'étais enfant, j'habitais à Lyon.", en: "When I was a child, I lived in Lyon." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Quand j'_____ enfant…", options: ["étais", "ai été", "suis"], answer: 0 },
      { prompt: "The imparfait is mainly used for…", options: ["a completed sudden action", "background and habits", "orders"], answer: 1 },
      { prompt: "Complete: Nous _____ souvent au cinéma.", options: ["allions", "allons", "sommes allés"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « J'habitais à Lyon », which word is the conjugated verb?",
        explain: "The conjugated verb is the verb form that changes with the subject. In the imparfait, that form often ends in -ais, -ait, or -ions.",
        options: ["habitais", "à", "Lyon"],
        answer: 0,
      },
      {
        prompt: "In « Il pleuvait », which word is the subject?",
        explain: "The subject is the person or thing that the verb is about. Ask: who or what was raining? In French, weather uses il.",
        options: ["Il", "pleuvait"],
        answer: 0,
      },
    ],
  },
  {
    id: "negation",
    order: 6,
    level: "A1–A2",
    title: "Negation",
    week: 3,
    summary: "Standard negation wraps the verb: ne … pas. Spoken French often drops ne.",
    sections: [
      {
        heading: "ne … pas",
        body: "Je ne comprends pas. In speech you will often hear Je comprends pas.",
        examples: [
          { fr: "Je ne comprends pas.", en: "I don't understand." },
          { fr: "Il n'est pas ici.", en: "He is not here." },
        ],
      },
      {
        heading: "Other negatives",
        body: "ne … jamais (never), ne … plus (no longer), ne … rien (nothing), ne … personne (nobody).",
        examples: [
          { fr: "Je ne prends jamais l'avion.", en: "I never take the plane." },
          { fr: "Je n'ai plus le temps.", en: "I no longer have time." },
        ],
      },
    ],
    questions: [
      { prompt: "Make negative: Je comprends.", options: ["Je ne comprends pas.", "Je pas comprends.", "Ne je comprends."], answer: 0 },
      { prompt: "What does Je ne sors jamais mean?", options: ["I always go out.", "I never go out.", "I no longer go out."], answer: 1 },
      { prompt: "Complete: Il _____ pas ici.", options: ["n'est", "ne est", "est ne"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Je ne comprends pas », which word is the conjugated verb?",
        explain: "The conjugated verb is the verb form that changes with the subject. The negative words sit around it.",
        options: ["ne", "comprends", "pas"],
        answer: 1,
      },
      {
        prompt: "In « Je ne comprends pas », which words make the sentence negative?",
        explain: "A negative sentence says that something is not true. In careful French, ne and pas together mean not.",
        options: ["Je and comprends", "ne and pas", "comprends and pas"],
        answer: 1,
      },
    ],
  },
  {
    id: "questions",
    order: 7,
    level: "A1–A2",
    title: "Question formation",
    week: 4,
    summary: "Three everyday ways to ask: intonation, est-ce que, and inversion.",
    sections: [
      {
        heading: "Three patterns",
        body: "Tu viens ? is informal. Est-ce que tu viens ? is neutral. Viens-tu ? is more formal.",
        examples: [
          { fr: "Tu parles anglais ?", en: "Do you speak English?" },
          { fr: "Est-ce que vous parlez anglais ?", en: "Do you speak English?" },
          { fr: "Parlez-vous anglais ?", en: "Do you speak English?" },
        ],
      },
      {
        heading: "Question words",
        body: "où, quand, comment, pourquoi, combien, quel/quelle.",
        examples: [
          { fr: "Où est la gare ?", en: "Where is the station?" },
          { fr: "Combien ça coûte ?", en: "How much does it cost?" },
        ],
      },
    ],
    questions: [
      { prompt: "Which is a formal question?", options: ["Tu viens ?", "Est-ce que tu viens ?", "Venez-vous ?"], answer: 2 },
      { prompt: "What does Où est la gare ? ask?", options: ["When is the station open?", "Where is the station?", "How much is the station?"], answer: 1 },
      { prompt: "Complete: _____ ça coûte ?", options: ["Combien", "Où", "Qui"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Où est la gare ? », which word is the question word?",
        explain: "A question word asks for a particular piece of information, such as where, when, or how much.",
        options: ["Où", "est", "gare"],
        answer: 0,
      },
      {
        prompt: "In « Où est la gare ? », which word is the conjugated verb?",
        explain: "The conjugated verb is the verb form that changes with the subject. Here the subject is la gare, so the verb is est.",
        options: ["Où", "est", "gare"],
        answer: 1,
      },
    ],
  },
  {
    id: "object-pronouns",
    order: 8,
    level: "A1–A2",
    title: "Object pronouns",
    week: 4,
    summary: "Direct objects: me, te, le, la, nous, vous, les. They usually sit before the verb.",
    sections: [
      {
        heading: "Direct objects",
        body: "Je le vois. Je la prends. Je les attends.",
        examples: [
          { fr: "Tu as le billet ? Oui, je l'ai.", en: "Do you have the ticket? Yes, I have it." },
          { fr: "Je les vois souvent.", en: "I often see them." },
        ],
      },
      {
        heading: "Indirect objects",
        body: "lui and leur replace à + person: Je lui parle. Je leur donne le dossier.",
        examples: [
          { fr: "Je lui téléphone ce soir.", en: "I am calling him/her tonight." },
        ],
      },
    ],
    questions: [
      { prompt: "Replace le train: Je prends le train.", options: ["Je le prends.", "Je lui prends.", "Je les prends."], answer: 0 },
      { prompt: "Replace mes clés: Je cherche mes clés.", options: ["Je le cherche.", "Je la cherche.", "Je les cherche."], answer: 2 },
      { prompt: "Je _____ parle. (to Marie)", options: ["la", "lui", "les"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Je prends le train », which word is the object?",
        explain: "The object is the person or thing that receives the action. Ask: what do I take?",
        options: ["Je", "prends", "train"],
        answer: 2,
      },
      {
        prompt: "In « Je le prends », which word is the object pronoun?",
        explain: "An object pronoun is a short word that replaces the object, such as it, him, or them. It usually sits before the verb.",
        options: ["Je", "le", "prends"],
        answer: 1,
      },
      {
        prompt: "In « Je le prends », which word is the conjugated verb?",
        explain: "The conjugated verb is the verb form that changes with the subject. The pronoun le comes just before it.",
        options: ["Je", "le", "prends"],
        answer: 2,
      },
    ],
  },
  {
    id: "futur-simple",
    order: 9,
    level: "A1–A2",
    title: "Futur simple",
    week: 5,
    summary: "The simple future: infinitive stem plus -ai, -as, -a, -ons, -ez, -ont. Many common verbs have irregular stems.",
    sections: [
      {
        heading: "Regular pattern",
        body: "parlerai, parleras, parlera, parlerons, parlerez, parleront.",
        examples: [
          { fr: "Je parlerai avec le client demain.", en: "I will speak with the client tomorrow." },
        ],
      },
      {
        heading: "Irregular stems",
        body: "être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-.",
        examples: [
          { fr: "Je serai là à midi.", en: "I will be there at noon." },
          { fr: "Nous irons en France.", en: "We will go to France." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Demain, je _____ à Paris.", options: ["serai", "suis", "étais"], answer: 0 },
      { prompt: "The stem of aller in the futur simple is…", options: ["all-", "ir-", "va-"], answer: 1 },
      { prompt: "Complete: Ils _____ le train.", options: ["prendront", "prennent", "ont pris"], answer: 0 },
    ],
  },
  {
    id: "conditionnel",
    order: 10,
    level: "B1–B2",
    title: "Conditionnel",
    week: 6,
    summary: "The conditional uses the future stem with imparfait endings. It softens requests and describes hypotheticals.",
    sections: [
      {
        heading: "Polite requests",
        body: "Je voudrais, j'aimerais, pourriez-vous.",
        examples: [
          { fr: "Je voudrais un café.", en: "I would like a coffee." },
          { fr: "Pourriez-vous répéter ?", en: "Could you repeat that?" },
        ],
      },
    ],
    questions: [
      { prompt: "How do you politely say 'I would like'?", options: ["Je veux", "Je voudrais", "Je vais"], answer: 1 },
      { prompt: "The conditionnel uses which endings?", options: ["present endings", "imparfait endings", "futur endings"], answer: 1 },
      { prompt: "Complete: Si j'avais le temps, je _____ plus.", options: ["voyagerais", "voyage", "voyagerai"], answer: 0 },
    ],
  },
  {
    id: "plus-que-parfait",
    order: 11,
    level: "B1–B2",
    title: "Plus-que-parfait",
    week: 6,
    summary: "The past perfect: imparfait of avoir or être plus a past participle. It marks an action earlier than another past action.",
    sections: [
      {
        heading: "Form and use",
        body: "j'avais déjà mangé, elle était déjà partie.",
        examples: [
          { fr: "Quand je suis arrivé, le train était déjà parti.", en: "When I arrived, the train had already left." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: J'_____ déjà mangé.", options: ["avais", "ai", "aurai"], answer: 0 },
      { prompt: "The plus-que-parfait describes…", options: ["a future plan", "an action before another past action", "a habit only"], answer: 1 },
    ],
  },
  {
    id: "subjonctif",
    order: 12,
    level: "B1–B2",
    title: "Subjonctif",
    week: 7,
    summary: "The subjunctive appears after expressions of necessity, doubt, emotion and purpose.",
    sections: [
      {
        heading: "When to use it",
        body: "Il faut que, je veux que, bien que, pour que. Regular form: que je parle, que nous parlions.",
        examples: [
          { fr: "Il faut que je parte.", en: "I have to leave." },
          { fr: "Je veux que tu viennes.", en: "I want you to come." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Il faut que je _____.", options: ["pars", "parte", "partir"], answer: 1 },
      { prompt: "Which trigger often takes the subjunctive?", options: ["Il faut que", "Je pense que (affirmative)", "Hier"], answer: 0 },
    ],
  },
  {
    id: "passive",
    order: 13,
    level: "B1–B2",
    title: "Passive voice",
    week: 7,
    summary: "être plus a past participle. The agent, if named, is introduced by par.",
    sections: [
      {
        heading: "Form",
        body: "Le rapport est écrit par Marie. Agreement follows the subject.",
        examples: [
          { fr: "La porte est fermée.", en: "The door is closed." },
          { fr: "Le projet a été fini hier.", en: "The project was finished yesterday." },
        ],
      },
    ],
    questions: [
      { prompt: "Make passive: Marie écrit le rapport.", options: ["Le rapport est écrit par Marie.", "Le rapport écrit Marie.", "Marie est écrite."], answer: 0 },
      { prompt: "The agent of a passive verb is often introduced by…", options: ["de", "par", "pour"], answer: 1 },
    ],
  },
  {
    id: "si-clauses",
    order: 14,
    level: "B1–B2",
    title: "Si clauses",
    week: 8,
    summary: "Three common patterns: si + present / future; si + imparfait / conditionnel; si + plus-que-parfait / past conditional.",
    sections: [
      {
        heading: "The three patterns",
        body: "Si tu viens, je serai content. Si j'avais le temps, je voyagerais. Si j'avais su, je serais venu.",
        examples: [
          { fr: "Si tu es libre, on peut dîner.", en: "If you are free, we can have dinner." },
          { fr: "Si j'avais le temps, je lirais plus.", en: "If I had time, I would read more." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Si tu _____, appelle-moi.", options: ["viens", "viendrais", "venais"], answer: 0 },
      { prompt: "Complete: Si j'avais le temps, je _____.", options: ["voyage", "voyagerais", "voyagerai"], answer: 1 },
    ],
  },
  {
    id: "complex-sentences",
    order: 15,
    level: "B1–B2",
    title: "Complex sentence structures",
    week: 8,
    summary: "Join ideas with que, parce que, puisque, bien que, afin que, and relative clauses.",
    sections: [
      {
        heading: "Linking clauses",
        body: "Use a connector, then a full clause. Bien que takes the subjunctive.",
        examples: [
          { fr: "Je reste parce que je suis fatigué.", en: "I am staying because I am tired." },
          { fr: "Bien qu'il pleuve, nous sortons.", en: "Although it is raining, we are going out." },
        ],
      },
    ],
    questions: [
      { prompt: "Which connector means 'because'?", options: ["parce que", "pourtant", "donc"], answer: 0 },
      { prompt: "Bien que is usually followed by…", options: ["the infinitive only", "the subjunctive", "the imperative"], answer: 1 },
    ],
  },
  {
    id: "reported-speech",
    order: 16,
    level: "B1–B2",
    title: "Reported speech",
    week: 9,
    summary: "Report what someone said with dire que, demander si, and a shift of tense when the reporting verb is past.",
    sections: [
      {
        heading: "Statements and questions",
        body: "Il dit qu'il arrive. Il a dit qu'il arriverait. Elle demande si tu viens.",
        examples: [
          { fr: "Il dit qu'il arrive bientôt.", en: "He says that he will arrive soon." },
          { fr: "Elle a demandé si j'étais libre.", en: "She asked if I was free." },
        ],
      },
    ],
    questions: [
      { prompt: "Report: Il dit : « J'arrive. »", options: ["Il dit qu'il arrive.", "Il dit il arrive.", "Il dit arriver."], answer: 0 },
      { prompt: "A yes/no question is reported with…", options: ["que", "si", "où"], answer: 1 },
    ],
  },
  {
    id: "relative-pronouns",
    order: 17,
    level: "B1–B2",
    title: "Relative pronouns",
    week: 9,
    summary: "qui is the subject, que is the object, où marks place or time, dont replaces de.",
    sections: [
      {
        heading: "qui, que, où, dont",
        body: "l'homme qui parle, le livre que je lis, la ville où j'habite, le film dont je parle.",
        examples: [
          { fr: "C'est le train qui part à midi.", en: "It is the train that leaves at noon." },
          { fr: "Voici le livre que je lis.", en: "Here is the book that I am reading." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: le train _____ part à midi", options: ["qui", "que", "dont"], answer: 0 },
      { prompt: "Complete: le livre _____ je lis", options: ["qui", "que", "où"], answer: 1 },
      { prompt: "Complete: la ville _____ j'habite", options: ["que", "dont", "où"], answer: 2 },
    ],
  },
  {
    id: "idiomatic",
    order: 18,
    level: "B1–B2",
    title: "Idiomatic constructions",
    week: 10,
    summary: "Fixed patterns that do not translate word for word: avoir besoin de, venir de, être en train de, il y a, ça fait.",
    sections: [
      {
        heading: "Everyday frames",
        body: "Learn these as complete constructions, with the preposition.",
        examples: [
          { fr: "J'ai besoin de travailler.", en: "I need to work." },
          { fr: "Je viens d'arriver.", en: "I have just arrived." },
          { fr: "Je suis en train de lire.", en: "I am in the middle of reading." },
          { fr: "Ça fait deux ans que j'habite ici.", en: "I have been living here for two years." },
        ],
      },
    ],
    questions: [
      { prompt: "How do you say 'I need to work'?", options: ["J'ai besoin travailler.", "J'ai besoin de travailler.", "Je besoin de travailler."], answer: 1 },
      { prompt: "Je viens d'arriver means…", options: ["I am coming to arrive.", "I have just arrived.", "I will arrive."], answer: 1 },
      { prompt: "Être en train de means…", options: ["to be on a train", "to be in the middle of doing something", "to be late"], answer: 1 },
    ],
  },
];
