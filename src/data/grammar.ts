import type { GrammarTopic } from "./types";
import { laterGrammarTopics } from "./grammar-later";
import { laterGrammarTopicsB } from "./grammar-later-b";
import { laterGrammarTopicsC } from "./grammar-later-c";

export const grammarTopics: GrammarTopic[] = [
  {
    id: "gender-articles",
    order: 1,
    level: "A1",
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
    level: "A1",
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
    level: "A1/A2",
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
    level: "A1/A2",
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
    level: "A2",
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
    level: "A2",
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
    level: "A2",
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
    level: "A2",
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
  "id": "futur-simple",
  "order": 9,
  "level": "A2",
  "title": "Futur simple",
  "week": 5,
  "summary": "The simple future is the infinitive, or an irregular stem, plus -ai, -as, -a, -ons, -ez, -ont.",
  "sections": [
    {
      "heading": "Regular pattern",
      "body": "For most verbs, keep the infinitive and add the endings. A final -e of an -re verb drops: prendre becomes prendr-.",
      "examples": [
        {
          "fr": "Je parlerai avec le client demain.",
          "en": "I will speak with the client tomorrow."
        },
        {
          "fr": "Nous prendrons le train de midi.",
          "en": "We will take the noon train."
        }
      ],
      "forms": [
        {
          "form": "je parlerai",
          "meaning": "I will speak",
          "fr": "Je parlerai avec le client demain.",
          "en": "I will speak with the client tomorrow."
        },
        {
          "form": "tu parleras",
          "meaning": "you will speak",
          "fr": "Tu parleras plus lentement.",
          "en": "You will speak more slowly."
        },
        {
          "form": "il/elle/on parlera",
          "meaning": "he, she, or one will speak",
          "fr": "Elle parlera après la réunion.",
          "en": "She will speak after the meeting."
        },
        {
          "form": "nous parlerons",
          "meaning": "we will speak",
          "fr": "Nous parlerons du voyage.",
          "en": "We will talk about the trip."
        },
        {
          "form": "vous parlerez",
          "meaning": "you will speak",
          "fr": "Vous parlerez avec le médecin.",
          "en": "You will speak with the doctor."
        },
        {
          "form": "ils/elles parleront",
          "meaning": "they will speak",
          "fr": "Ils parleront demain matin.",
          "en": "They will speak tomorrow morning."
        }
      ]
    },
    {
      "heading": "Irregular stems",
      "body": "Learn the stem, then add the same endings: ser-, aur-, ir-, fer-, viendr-, verr-.",
      "examples": [
        {
          "fr": "Je serai là à midi.",
          "en": "I will be there at noon."
        },
        {
          "fr": "Nous irons en France.",
          "en": "We will go to France."
        },
        {
          "fr": "Elle reviendra demain.",
          "en": "She will come back tomorrow."
        }
      ],
      "forms": [
        {
          "form": "je serai",
          "meaning": "I will be",
          "fr": "Je serai là à midi.",
          "en": "I will be there at noon."
        },
        {
          "form": "j'aurai",
          "meaning": "I will have",
          "fr": "J'aurai le temps demain.",
          "en": "I will have time tomorrow."
        },
        {
          "form": "j'irai",
          "meaning": "I will go",
          "fr": "Demain, j'irai au travail.",
          "en": "Tomorrow I will go to work."
        },
        {
          "form": "je ferai",
          "meaning": "I will do",
          "fr": "Je ferai ce travail ce soir.",
          "en": "I will do this work this evening."
        }
      ]
    }
  ],
  "questions": [
    {
      "prompt": "Complete: Demain, je _____ à Paris.",
      "options": [
        "serai",
        "suis",
        "étais"
      ],
      "answer": 0
    },
    {
      "prompt": "The stem of aller in the futur simple is…",
      "options": [
        "all-",
        "ir-",
        "va-"
      ],
      "answer": 1
    },
    {
      "prompt": "Complete: Ils _____ le train.",
      "options": [
        "prendront",
        "prennent",
        "ont pris"
      ],
      "answer": 0
    },
    {
      "prompt": "Complete: Nous _____ demain.",
      "options": [
        "reviendrons",
        "revenons",
        "sommes revenus"
      ],
      "answer": 0
    }
  ],
  "partQuestions": [
    {
      "prompt": "In « Demain, j'irai au travail », which word is the conjugated verb?",
      "options": [
        "Demain",
        "j'",
        "irai"
      ],
      "answer": 2,
      "explain": "The conjugated verb is the verb form that changes with the subject. Here it is the future form irai."
    },
    {
      "prompt": "In « Demain, j'irai au travail », which word is the subject?",
      "options": [
        "Demain",
        "j'",
        "travail"
      ],
      "answer": 1,
      "explain": "The subject is the person who does the action. J' is the short form of je."
    },
    {
      "prompt": "In « Nous prendrons le train », which word is the object?",
      "options": [
        "Nous",
        "prendrons",
        "train"
      ],
      "answer": 2,
      "explain": "The object is the thing that receives the action. Ask: what will we take?"
    }
  ]
},
  {
  "id": "comparatives",
  "order": 10,
  "level": "A2",
  "title": "Comparatives and superlatives",
  "week": 5,
  "summary": "Compare with plus, moins, aussi, and meilleur. The superlative adds le, la, or les.",
  "sections": [
    {
      "heading": "Comparing two things",
      "body": "plus … que means more than, moins … que means less than, and aussi … que means as … as. Bon becomes meilleur.",
      "examples": [
        {
          "fr": "Ce train est plus rapide que le bus.",
          "en": "This train is faster than the bus."
        },
        {
          "fr": "Ce sac est moins lourd que la valise.",
          "en": "This bag is less heavy than the suitcase."
        },
        {
          "fr": "Ce train est meilleur que le bus pour ce trajet.",
          "en": "This train is better than the bus for this journey."
        }
      ],
      "forms": [
        {
          "form": "plus … que",
          "meaning": "more … than",
          "fr": "Le train est plus rapide que le bus.",
          "en": "The train is faster than the bus."
        },
        {
          "form": "moins … que",
          "meaning": "less … than",
          "fr": "Le bus est moins rapide que le train.",
          "en": "The bus is less fast than the train."
        },
        {
          "form": "aussi … que",
          "meaning": "as … as",
          "fr": "Ce siège est aussi confortable que l'autre.",
          "en": "This seat is as comfortable as the other one."
        },
        {
          "form": "meilleur",
          "meaning": "better",
          "fr": "Ce trajet est meilleur le matin.",
          "en": "This journey is better in the morning."
        }
      ]
    },
    {
      "heading": "The most and the least",
      "body": "le plus, la plus, and les plus mean the most. Bon becomes le meilleur.",
      "examples": [
        {
          "fr": "C'est le train le plus rapide.",
          "en": "It is the fastest train."
        },
        {
          "fr": "C'est la solution la plus simple.",
          "en": "It is the simplest solution."
        }
      ],
      "forms": [
        {
          "form": "le plus",
          "meaning": "the most, with a masculine noun",
          "fr": "C'est le train le plus rapide.",
          "en": "It is the fastest train."
        },
        {
          "form": "la plus",
          "meaning": "the most, with a feminine noun",
          "fr": "C'est la rue la plus calme.",
          "en": "It is the quietest street."
        },
        {
          "form": "le meilleur",
          "meaning": "the best",
          "fr": "C'est le meilleur trajet.",
          "en": "It is the best journey."
        }
      ]
    }
  ],
  "questions": [
    {
      "prompt": "Complete: Le train est _____ rapide que le bus.",
      "options": [
        "plus",
        "très",
        "aussi de"
      ],
      "answer": 0
    },
    {
      "prompt": "How do you say 'better'?",
      "options": [
        "plus bon",
        "meilleur",
        "plus meilleur"
      ],
      "answer": 1
    },
    {
      "prompt": "Complete: C'est le train _____ rapide.",
      "options": [
        "le plus",
        "plus que",
        "aussi"
      ],
      "answer": 0
    },
    {
      "prompt": "Moins … que means…",
      "options": [
        "more than",
        "less than",
        "as … as"
      ],
      "answer": 1
    }
  ],
  "partQuestions": [
    {
      "prompt": "In « Le train est plus rapide que le bus », which word introduces the comparison?",
      "options": [
        "train",
        "plus",
        "bus"
      ],
      "answer": 1,
      "explain": "Plus is the word that means more. It comes before the adjective."
    },
    {
      "prompt": "In « Le train est plus rapide que le bus », which word is the adjective?",
      "options": [
        "train",
        "rapide",
        "bus"
      ],
      "answer": 1,
      "explain": "The adjective describes the noun. Here rapide describes the train."
    },
    {
      "prompt": "In « Ce train est meilleur », which word is the comparative adjective?",
      "options": [
        "Ce",
        "train",
        "meilleur"
      ],
      "answer": 2,
      "explain": "Meilleur is the comparative form of bon. It means better."
    }
  ]
},
  {
  "id": "conditionnel",
  "order": 11,
  "level": "A2/B1",
  "title": "Conditionnel",
  "week": 6,
  "summary": "The conditional uses the future stem with imparfait endings. It softens a request and describes what would happen.",
  "sections": [
    {
      "heading": "Polite requests",
      "body": "Je voudrais, j'aimerais, and pourriez-vous are the ordinary polite forms.",
      "examples": [
        {
          "fr": "Je voudrais un café.",
          "en": "I would like a coffee."
        },
        {
          "fr": "Pourriez-vous répéter ?",
          "en": "Could you repeat that?"
        }
      ],
      "forms": [
        {
          "form": "je voudrais",
          "meaning": "I would like",
          "fr": "Je voudrais un café.",
          "en": "I would like a coffee."
        },
        {
          "form": "tu voudrais",
          "meaning": "you would like",
          "fr": "Tu voudrais venir ?",
          "en": "Would you like to come?"
        },
        {
          "form": "il/elle/on voudrait",
          "meaning": "he, she, or one would like",
          "fr": "Elle voudrait une place côté fenêtre.",
          "en": "She would like a window seat."
        },
        {
          "form": "nous voudrions",
          "meaning": "we would like",
          "fr": "Nous voudrions une table pour deux.",
          "en": "We would like a table for two."
        },
        {
          "form": "vous voudriez",
          "meaning": "you would like",
          "fr": "Vous voudriez un thé ?",
          "en": "Would you like a tea?"
        },
        {
          "form": "ils/elles voudraient",
          "meaning": "they would like",
          "fr": "Ils voudraient partir plus tôt.",
          "en": "They would like to leave earlier."
        }
      ]
    },
    {
      "heading": "What would happen",
      "body": "The conditional also says what someone would do. The endings are -ais, -ais, -ait, -ions, -iez, -aient.",
      "examples": [
        {
          "fr": "À votre place, je prendrais le train de midi.",
          "en": "If I were you, I would take the noon train."
        },
        {
          "fr": "Si j'avais le temps, je voyagerais plus.",
          "en": "If I had the time, I would travel more."
        }
      ],
      "forms": [
        {
          "form": "je parlerais",
          "meaning": "I would speak",
          "fr": "Je parlerais plus lentement.",
          "en": "I would speak more slowly."
        },
        {
          "form": "nous parlerions",
          "meaning": "we would speak",
          "fr": "Nous parlerions avec le client.",
          "en": "We would speak with the client."
        },
        {
          "form": "j'irais",
          "meaning": "I would go",
          "fr": "J'irais au travail à pied.",
          "en": "I would go to work on foot."
        }
      ]
    }
  ],
  "questions": [
    {
      "prompt": "How do you politely say 'I would like'?",
      "options": [
        "Je veux",
        "Je voudrais",
        "Je vais"
      ],
      "answer": 1
    },
    {
      "prompt": "The conditionnel uses which endings?",
      "options": [
        "present endings",
        "imparfait endings",
        "futur endings"
      ],
      "answer": 1
    },
    {
      "prompt": "Complete: Si j'avais le temps, je _____.",
      "options": [
        "voyagerais",
        "voyage",
        "voyagerai"
      ],
      "answer": 0
    },
    {
      "prompt": "Complete: Pourriez-vous _____ ?",
      "options": [
        "répéter",
        "répétez",
        "répété"
      ],
      "answer": 0
    }
  ],
  "partQuestions": [
    {
      "prompt": "In « Je voudrais un café », which word is the conjugated verb?",
      "options": [
        "Je",
        "voudrais",
        "café"
      ],
      "answer": 1,
      "explain": "The conjugated verb is the form that changes with the subject. Voudrais is the conditional of vouloir."
    },
    {
      "prompt": "In « Je voudrais un café », which word is the object?",
      "options": [
        "Je",
        "voudrais",
        "café"
      ],
      "answer": 2,
      "explain": "The object is the thing wanted. Ask: what would I like?"
    },
    {
      "prompt": "In « Je voudrais un café », which word is the subject?",
      "options": [
        "Je",
        "voudrais",
        "un"
      ],
      "answer": 0,
      "explain": "The subject is the person who would like something."
    }
  ]
},
  {
  "id": "plus-que-parfait",
  "order": 12,
  "level": "A2/B1",
  "title": "Plus-que-parfait",
  "week": 6,
  "summary": "The plus-que-parfait is the imparfait of avoir or être plus a past participle. It marks an action earlier than another past action.",
  "sections": [
    {
      "heading": "Form",
      "body": "Use avais, avait, avions with a participle, or étais, était with a verb of movement. The participle agrees after être.",
      "examples": [
        {
          "fr": "J'avais déjà mangé.",
          "en": "I had already eaten."
        },
        {
          "fr": "Elle était déjà partie.",
          "en": "She had already left."
        }
      ],
      "forms": [
        {
          "form": "j'avais parlé",
          "meaning": "I had spoken",
          "fr": "J'avais déjà parlé avec elle.",
          "en": "I had already spoken with her."
        },
        {
          "form": "tu avais parlé",
          "meaning": "you had spoken",
          "fr": "Tu avais déjà parlé de ce voyage.",
          "en": "You had already spoken about this trip."
        },
        {
          "form": "il/elle/on avait parlé",
          "meaning": "he, she, or one had spoken",
          "fr": "Elle avait déjà parlé au médecin.",
          "en": "She had already spoken to the doctor."
        },
        {
          "form": "nous avions parlé",
          "meaning": "we had spoken",
          "fr": "Nous avions déjà parlé du prix.",
          "en": "We had already spoken about the price."
        },
        {
          "form": "vous aviez parlé",
          "meaning": "you had spoken",
          "fr": "Vous aviez déjà parlé de ce problème.",
          "en": "You had already spoken about this problem."
        },
        {
          "form": "ils/elles avaient parlé",
          "meaning": "they had spoken",
          "fr": "Ils avaient déjà parlé avec le client.",
          "en": "They had already spoken with the client."
        }
      ]
    },
    {
      "heading": "An earlier past",
      "body": "Use it when one past action was already finished before another past action.",
      "examples": [
        {
          "fr": "Quand je suis arrivé, le train était déjà parti.",
          "en": "When I arrived, the train had already left."
        },
        {
          "fr": "J'avais déjà réservé une chambre.",
          "en": "I had already booked a room."
        }
      ],
      "forms": [
        {
          "form": "j'étais parti",
          "meaning": "I had left",
          "fr": "J'étais déjà parti quand tu as appelé.",
          "en": "I had already left when you called."
        },
        {
          "form": "elle était partie",
          "meaning": "she had left",
          "fr": "Elle était déjà partie.",
          "en": "She had already left."
        }
      ]
    }
  ],
  "questions": [
    {
      "prompt": "Complete: J'_____ déjà mangé.",
      "options": [
        "avais",
        "ai",
        "aurai"
      ],
      "answer": 0
    },
    {
      "prompt": "The plus-que-parfait describes…",
      "options": [
        "a future plan",
        "an action before another past action",
        "a habit only"
      ],
      "answer": 1
    },
    {
      "prompt": "Complete: Elle _____ déjà partie.",
      "options": [
        "était",
        "est",
        "sera"
      ],
      "answer": 0
    },
    {
      "prompt": "Complete: Nous _____ déjà réservé.",
      "options": [
        "avions",
        "avons",
        "aurons"
      ],
      "answer": 0
    }
  ],
  "partQuestions": [
    {
      "prompt": "In « J'avais déjà mangé », which word is the past participle?",
      "options": [
        "J'",
        "avais",
        "mangé"
      ],
      "answer": 2,
      "explain": "The past participle is the second verb form, here mangé."
    },
    {
      "prompt": "In « J'avais déjà mangé », which word is the conjugated verb?",
      "options": [
        "J'",
        "avais",
        "mangé"
      ],
      "answer": 1,
      "explain": "The conjugated verb is the helping verb that changes with the subject. Here it is avais."
    },
    {
      "prompt": "In « Le train était déjà parti », which word is the past participle?",
      "options": [
        "train",
        "était",
        "parti"
      ],
      "answer": 2,
      "explain": "Parti is the past participle of partir."
    }
  ]
  },
  ...laterGrammarTopics,
  ...laterGrammarTopicsB,
  ...laterGrammarTopicsC,
];
