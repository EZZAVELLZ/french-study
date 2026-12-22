import type { GrammarTopic } from "./types";

export const laterGrammarTopics: GrammarTopic[] = [
  {
    id: "subjonctif",
    order: 13,
    level: "B1",
    title: "Subjonctif",
    week: 7,
    summary: "The subjunctive appears after necessity, wish, emotion, doubt, and purpose.",
    sections: [
      {
        heading: "When to use it",
        body: "Il faut que, je veux que, and bien que are common triggers. After je pense que in an affirmative sentence, French uses the ordinary present. The subjunctive of a regular -er verb looks close to the present, except for nous and vous.",
        examples: [
          { fr: "Il faut que je parte.", en: "I have to leave." },
          { fr: "Je veux que tu viennes.", en: "I want you to come." },
          { fr: "Je pense qu'il part demain.", en: "I think he is leaving tomorrow." },
        ],
        forms: [
          { form: "que je parle", meaning: "that I speak", fr: "Il faut que je parle au médecin.", en: "I have to speak to the doctor." },
          { form: "que tu parles", meaning: "that you speak", fr: "Je veux que tu parles plus lentement.", en: "I want you to speak more slowly." },
          { form: "qu'il/elle/on parle", meaning: "that he, she, or one speaks", fr: "Il faut qu'elle parle avec le client.", en: "She has to speak with the client." },
          { form: "que nous parlions", meaning: "that we speak", fr: "Il faut que nous parlions demain.", en: "We have to speak tomorrow." },
          { form: "que vous parliez", meaning: "that you speak", fr: "Je veux que vous parliez avec elle.", en: "I want you to speak with her." },
          { form: "qu'ils/elles parlent", meaning: "that they speak", fr: "Il faut qu'ils parlent au responsable.", en: "They have to speak to the person in charge." },
        ],
      },
      {
        heading: "Common irregular forms",
        body: "Learn être, avoir, aller, faire, and pouvoir as wholes. After il faut que, the second verb is in the subjunctive, not the infinitive.",
        examples: [
          { fr: "Il faut que je sois là à midi.", en: "I have to be there at noon." },
          { fr: "Il faut que nous ayons le temps.", en: "We have to have the time." },
        ],
        forms: [
          { form: "que je sois", meaning: "that I be", fr: "Il faut que je sois là à midi.", en: "I have to be there at noon." },
          { form: "que j'aie", meaning: "that I have", fr: "Il faut que j'aie le billet.", en: "I have to have the ticket." },
          { form: "que j'aille", meaning: "that I go", fr: "Il faut que j'aille au travail.", en: "I have to go to work." },
          { form: "que je fasse", meaning: "that I do", fr: "Il faut que je fasse ce travail.", en: "I have to do this work." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Il faut que je _____.", options: ["pars", "parte", "partir"], answer: 1 },
      { prompt: "Which trigger often takes the subjunctive?", options: ["Il faut que", "Je pense que, affirmative", "Hier"], answer: 0 },
      { prompt: "Complete: Je veux que tu _____.", options: ["viens", "viennes", "venir"], answer: 1 },
      { prompt: "Complete: Il faut que nous _____.", options: ["partons", "partions", "partir"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Il faut que je parte », which word is the conjugated verb in the subjunctive?",
        options: ["faut", "je", "parte"],
        answer: 2,
        explain: "Parte is the subjunctive of partir. Il faut is the trigger, and que introduces the second clause.",
      },
      {
        prompt: "In « Il faut que je parte », which word is the subject of the second clause?",
        options: ["Il", "que", "je"],
        answer: 2,
        explain: "Je is the subject of parte. Il is the subject of faut.",
      },
      {
        prompt: "In « Je veux que tu viennes », which word is the subjunctive verb?",
        options: ["veux", "que", "viennes"],
        answer: 2,
        explain: "Viennes is the subjunctive of venir after je veux que.",
      },
    ],
  },
  {
    id: "passive",
    order: 14,
    level: "B1",
    title: "Passive voice",
    week: 7,
    summary: "The passive is être plus a past participle. The participle agrees with the subject. The agent, if named, comes after par.",
    sections: [
      {
        heading: "Form",
        body: "Put the person or thing affected in the subject position. Then use être in the tense you need, plus the past participle. The participle agrees with the subject.",
        examples: [
          { fr: "Le rapport est écrit par Marie.", en: "The report is written by Marie." },
          { fr: "La lettre est écrite ce matin.", en: "The letter is written this morning." },
          { fr: "La porte a été fermée.", en: "The door was closed." },
        ],
        forms: [
          { form: "est écrit", meaning: "is written", fr: "Le rapport est écrit par Marie.", en: "The report is written by Marie." },
          { form: "est écrite", meaning: "is written, feminine", fr: "La lettre est écrite ce matin.", en: "The letter is written this morning." },
          { form: "sont écrits", meaning: "are written", fr: "Les messages sont écrits en français.", en: "The messages are written in French." },
          { form: "a été écrit", meaning: "was written", fr: "Le rapport a été écrit hier.", en: "The report was written yesterday." },
        ],
      },
      {
        heading: "When the person is named",
        body: "Use par before the person who does the action. If the person does not matter, leave par out.",
        examples: [
          { fr: "La réunion est reportée.", en: "The meeting is postponed." },
          { fr: "Les lettres ont été envoyées hier.", en: "The letters were sent yesterday." },
        ],
        forms: [
          { form: "par", meaning: "by, before the agent", fr: "Le rapport est écrit par Marie.", en: "The report is written by Marie." },
          { form: "ont été", meaning: "were, plural", fr: "Les lettres ont été envoyées hier.", en: "The letters were sent yesterday." },
        ],
      },
    ],
    questions: [
      { prompt: "Make passive: Marie écrit le rapport.", options: ["Le rapport est écrit par Marie.", "Le rapport écrit Marie.", "Marie est écrite."], answer: 0 },
      { prompt: "The agent of a passive verb is often introduced by…", options: ["de", "par", "pour"], answer: 1 },
      { prompt: "Complete: La porte _____ fermée.", options: ["est", "a", "sont"], answer: 0 },
      { prompt: "Complete: Les lettres _____ envoyées hier.", options: ["ont été", "sont été", "ont"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Le rapport est écrit par Marie », which word is the past participle?",
        options: ["rapport", "est", "écrit"],
        answer: 2,
        explain: "Écrit is the past participle of écrire. Est is the form of être.",
      },
      {
        prompt: "In « Le rapport est écrit par Marie », which word is the subject?",
        options: ["rapport", "écrit", "Marie"],
        answer: 0,
        explain: "The report is what the sentence is about. Marie is the agent after par.",
      },
      {
        prompt: "In « La porte a été fermée », which word is the past participle of the main verb?",
        options: ["porte", "été", "fermée"],
        answer: 2,
        explain: "Fermée is the participle of fermer. It agrees with la porte. Été is the participle of être.",
      },
    ],
  },
  {
    id: "si-clauses",
    order: 15,
    level: "B1",
    title: "Si clauses",
    week: 8,
    summary: "Three common patterns: si plus present and future; si plus imparfait and conditional; si plus plus-que-parfait and past conditional.",
    sections: [
      {
        heading: "The three patterns",
        body: "After si meaning if, French does not use the future or the conditional in the si clause itself. The other clause carries the future or the conditional.",
        examples: [
          { fr: "Si tu viens, appelle-moi.", en: "If you come, call me." },
          { fr: "Si le train part, j'irai au travail.", en: "If the train leaves, I will go to work." },
          { fr: "Si j'avais le temps, je lirais plus.", en: "If I had time, I would read more." },
        ],
        forms: [
          { form: "si + present", meaning: "a real or likely condition", fr: "Si tu es libre, on peut dîner.", en: "If you are free, we can have dinner." },
          { form: "si + imparfait", meaning: "an unlikely or imagined condition", fr: "Si j'avais le temps, je lirais.", en: "If I had time, I would read." },
          { form: "si + plus-que-parfait", meaning: "an unreal past condition", fr: "Si j'avais su, je serais venu.", en: "If I had known, I would have come." },
        ],
      },
      {
        heading: "What not to put after si",
        body: "Do not say si je viendrai. Say si je viens. The future belongs in the other clause: si tu viens, je partirai.",
        examples: [
          { fr: "Si tu viens demain, je serai là.", en: "If you come tomorrow, I will be there." },
          { fr: "Si elle avait su, elle serait venue.", en: "If she had known, she would have come." },
        ],
        forms: [
          { form: "si je viens", meaning: "if I come, present in the si clause", fr: "Si je viens, je prendrai le train.", en: "If I come, I will take the train." },
          { form: "je serais venu", meaning: "I would have come", fr: "Si j'avais su, je serais venu.", en: "If I had known, I would have come." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Si tu _____, appelle-moi.", options: ["viens", "viendrais", "viendras"], answer: 0 },
      { prompt: "Complete: Si j'avais le temps, je _____.", options: ["voyage", "voyagerais", "voyagerai"], answer: 1 },
      { prompt: "Complete: Si j'avais su, je _____ venu.", options: ["suis", "serais", "serai"], answer: 1 },
      { prompt: "In the si clause of an unreal present, use…", options: ["the future", "the imparfait", "the conditional"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Si tu viens, appelle-moi », which word is the conjugated verb of the si clause?",
        options: ["Si", "tu", "viens"],
        answer: 2,
        explain: "Viens is the present of venir. After si, the condition uses the present, not the future.",
      },
      {
        prompt: "In « Si j'avais le temps, je lirais », which word is the conditional verb?",
        options: ["avais", "temps", "lirais"],
        answer: 2,
        explain: "Lirais is the conditional of lire. Avais is the imparfait in the si clause.",
      },
      {
        prompt: "In « Si le train part, j'irai au travail », which word is the future verb?",
        options: ["part", "j'", "irai"],
        answer: 2,
        explain: "Irai is the futur simple of aller. Part stays in the present after si.",
      },
    ],
  },
  {
    id: "complex-sentences",
    order: 16,
    level: "B1",
    title: "Complex sentences",
    week: 8,
    summary: "Join two ideas with a connector and a full clause. Bien que and pour que take the subjunctive.",
    sections: [
      {
        heading: "Cause, contrast, and purpose",
        body: "A complex sentence has a main clause and a second clause. The connector shows the link. Parce que and puisque take the ordinary verb. Bien que and pour que take the subjunctive.",
        examples: [
          { fr: "Je reste parce que je suis fatigué.", en: "I am staying because I am tired." },
          { fr: "Bien qu'il pleuve, nous sortons.", en: "Although it is raining, we are going out." },
          { fr: "Je parle lentement pour que vous compreniez.", en: "I speak slowly so that you understand." },
        ],
        forms: [
          { form: "parce que", meaning: "because", fr: "Je reste parce que je suis fatigué.", en: "I am staying because I am tired." },
          { form: "bien que", meaning: "although, plus subjunctive", fr: "Bien qu'il pleuve, nous sortons.", en: "Although it is raining, we are going out." },
          { form: "pour que", meaning: "so that, plus subjunctive", fr: "Je parle lentement pour que vous compreniez.", en: "I speak slowly so that you understand." },
          { form: "puisque", meaning: "since", fr: "Je reste, puisque je suis fatigué.", en: "I am staying, since I am tired." },
        ],
      },
      {
        heading: "Two full clauses",
        body: "Each clause needs its own subject and conjugated verb. The connector does not replace the verb.",
        examples: [
          { fr: "Je vérifie la mesure parce que le chiffre semble faux.", en: "I check the measurement because the figure seems wrong." },
          { fr: "Nous partons tôt pour que le trajet soit calme.", en: "We are leaving early so that the journey is quiet." },
        ],
        forms: [
          { form: "main clause", meaning: "the first complete idea", fr: "Je vérifie la mesure parce que le chiffre semble faux.", en: "I check the measurement because the figure seems wrong." },
          { form: "second clause", meaning: "the idea after the connector", fr: "Je vérifie la mesure parce que le chiffre semble faux.", en: "I check the measurement because the figure seems wrong." },
        ],
      },
    ],
    questions: [
      { prompt: "Which connector means because?", options: ["parce que", "pourtant", "donc"], answer: 0 },
      { prompt: "Bien que is usually followed by…", options: ["the infinitive only", "the subjunctive", "the imperative"], answer: 1 },
      { prompt: "Complete: Bien qu'il _____, nous sortons.", options: ["pleut", "pleuve", "pleuvoir"], answer: 1 },
      { prompt: "Pour que introduces…", options: ["a purpose", "a place", "a past habit"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Bien qu'il pleuve, nous sortons », which word is the subjunctive verb?",
        options: ["Bien", "pleuve", "sortons"],
        answer: 1,
        explain: "Pleuve is the subjunctive of pleuvoir after bien que. Sortons is the ordinary present of the main clause.",
      },
      {
        prompt: "In « Je reste parce que je suis fatigué », which words are the connector?",
        options: ["Je reste", "parce que", "fatigué"],
        answer: 1,
        explain: "Parce que joins the two clauses and means because.",
      },
      {
        prompt: "In « Je parle lentement pour que vous compreniez », which word is the subjunctive verb?",
        options: ["parle", "que", "compreniez"],
        answer: 2,
        explain: "Compreniez is the subjunctive of comprendre after pour que.",
      },
    ],
  },
  {
    id: "reported-speech",
    order: 17,
    level: "B1",
    title: "Reported speech",
    week: 9,
    summary: "Report a statement with que, and a yes-or-no question with si. If the reporting verb is past, the tense often moves back.",
    sections: [
      {
        heading: "Statements and questions",
        body: "Il dit qu'il arrive stays close to the original. Il a dit qu'il arriverait moves a future into the conditional, and a present often moves into the imparfait. A yes-or-no question is reported with si, not que.",
        examples: [
          { fr: "Il dit qu'il arrive bientôt.", en: "He says that he is arriving soon." },
          { fr: "Il a dit qu'il arriverait bientôt.", en: "He said that he would arrive soon." },
          { fr: "Elle a demandé si j'étais libre.", en: "She asked if I was free." },
        ],
        forms: [
          { form: "dire que", meaning: "to say that", fr: "Il dit qu'il arrive bientôt.", en: "He says that he is arriving soon." },
          { form: "a dit que", meaning: "said that", fr: "Il a dit qu'il arriverait bientôt.", en: "He said that he would arrive soon." },
          { form: "demander si", meaning: "to ask whether", fr: "Elle demande si tu viens.", en: "She asks whether you are coming." },
          { form: "demander de", meaning: "to ask someone to", fr: "Il m'a demandé de fermer la fenêtre.", en: "He asked me to close the window." },
        ],
      },
      {
        heading: "A request, not a statement",
        body: "If someone asked you to do something, report it with demander de plus an infinitive. The infinitive does not change with the subject.",
        examples: [
          { fr: "Elle m'a demandé de répéter la phrase.", en: "She asked me to repeat the sentence." },
          { fr: "On m'a dit que la réunion était reportée.", en: "I was told that the meeting had been postponed." },
        ],
        forms: [
          { form: "m'a demandé de", meaning: "asked me to", fr: "Il m'a demandé de fermer la fenêtre.", en: "He asked me to close the window." },
          { form: "on m'a dit que", meaning: "I was told that", fr: "On m'a dit que la réunion était reportée.", en: "I was told that the meeting had been postponed." },
        ],
      },
    ],
    questions: [
      { prompt: "Report: Il dit : « J'arrive. »", options: ["Il dit qu'il arrive.", "Il dit il arrive.", "Il dit arriver."], answer: 0 },
      { prompt: "A yes-or-no question is reported with…", options: ["que", "si", "où"], answer: 1 },
      { prompt: "Complete: Elle a demandé _____ j'étais libre.", options: ["que", "si", "qui"], answer: 1 },
      { prompt: "After il a dit, a future often becomes…", options: ["a conditional", "an imperative", "an infinitive only"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Il a dit qu'il arriverait », which word is the verb of the reported clause?",
        options: ["dit", "qu'", "arriverait"],
        answer: 2,
        explain: "Arriverait is the conditional. It reports a future after a past reporting verb. Dit is the reporting verb.",
      },
      {
        prompt: "In « Elle a demandé si j'étais libre », which word introduces the reported question?",
        options: ["demandé", "si", "libre"],
        answer: 1,
        explain: "Si means whether. It reports a yes-or-no question.",
      },
      {
        prompt: "In « Il m'a demandé de fermer la fenêtre », which word is the infinitive?",
        options: ["demandé", "de", "fermer"],
        answer: 2,
        explain: "After demander de, the next verb stays in the infinitive: fermer.",
      },
    ],
  },
  {
    id: "relative-pronouns",
    order: 18,
    level: "B1",
    title: "Relative pronouns",
    week: 9,
    summary: "Qui is the subject, que is the object, où marks place or time, and dont replaces de.",
    sections: [
      {
        heading: "Qui, que, où, and dont",
        body: "The relative pronoun joins two clauses and refers back to a noun. Qui is followed by a verb. Que is followed by a subject and a verb. Dont is used when the verb or noun needs de.",
        examples: [
          { fr: "C'est le train qui part à midi.", en: "It is the train that leaves at noon." },
          { fr: "Voici le livre que je lis.", en: "Here is the book that I am reading." },
          { fr: "La ville où j'habite est près de la mer.", en: "The town where I live is near the sea." },
        ],
        forms: [
          { form: "qui", meaning: "who, which, subject", fr: "C'est le train qui part à midi.", en: "It is the train that leaves at noon." },
          { form: "que", meaning: "whom, which, object", fr: "Voici le livre que je lis.", en: "Here is the book that I am reading." },
          { form: "où", meaning: "where, when", fr: "La ville où j'habite est près de la mer.", en: "The town where I live is near the sea." },
          { form: "dont", meaning: "of which, whose", fr: "Voici le film dont je parle.", en: "Here is the film that I am talking about." },
        ],
      },
      {
        heading: "What comes after the pronoun",
        body: "After qui, look for the verb. After que, look for the subject. Parler de becomes dont. Habiter in a town can use où.",
        examples: [
          { fr: "La personne qui attend est ma collègue.", en: "The person who is waiting is my colleague." },
          { fr: "Le film dont je parle passe ce soir.", en: "The film that I am talking about is on this evening." },
        ],
        forms: [
          { form: "qui + verb", meaning: "the pronoun is the subject", fr: "La personne qui attend est ma collègue.", en: "The person who is waiting is my colleague." },
          { form: "que + subject", meaning: "the pronoun is the object", fr: "Le livre que je lis parle de ce voyage.", en: "The book that I am reading is about this journey." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: le train _____ part à midi", options: ["qui", "que", "dont"], answer: 0 },
      { prompt: "Complete: le livre _____ je lis", options: ["qui", "que", "où"], answer: 1 },
      { prompt: "Complete: la ville _____ j'habite", options: ["que", "dont", "où"], answer: 2 },
      { prompt: "Complete: le film _____ je parle", options: ["qui", "que", "dont"], answer: 2 },
    ],
    partQuestions: [
      {
        prompt: "In « Voici le livre que je lis », which word is the relative pronoun?",
        options: ["livre", "que", "lis"],
        answer: 1,
        explain: "Que is the object of lis. The book is what I am reading.",
      },
      {
        prompt: "In « C'est le train qui part à midi », which word is the relative pronoun?",
        options: ["train", "qui", "part"],
        answer: 1,
        explain: "Qui is the subject of part. The train is the thing that leaves.",
      },
      {
        prompt: "In « Voici le film dont je parle », which word replaces de plus the film?",
        options: ["film", "dont", "parle"],
        answer: 1,
        explain: "Parler de becomes dont. You do not say le film que je parle de.",
      },
    ],
  },
  {
    id: "idiomatic",
    order: 19,
    level: "B1",
    title: "Idiomatic constructions",
    week: 10,
    summary: "Learn fixed frames as wholes: avoir besoin de, venir de, être en train de, and ça fait.",
    sections: [
      {
        heading: "Fixed frames",
        body: "These frames do not translate word for word. The preposition belongs to the frame. Venir de plus an infinitive means to have just done something. Être en train de means to be in the middle of doing it.",
        examples: [
          { fr: "J'ai besoin de travailler.", en: "I need to work." },
          { fr: "Je viens d'arriver.", en: "I have just arrived." },
          { fr: "Je suis en train de lire.", en: "I am in the middle of reading." },
        ],
        forms: [
          { form: "avoir besoin de", meaning: "to need", fr: "J'ai besoin de travailler.", en: "I need to work." },
          { form: "venir de", meaning: "to have just", fr: "Je viens d'arriver.", en: "I have just arrived." },
          { form: "être en train de", meaning: "to be in the middle of", fr: "Je suis en train de lire.", en: "I am in the middle of reading." },
          { form: "ça fait … que", meaning: "for, of duration", fr: "Ça fait deux ans que j'habite ici.", en: "I have been living here for two years." },
        ],
      },
      {
        heading: "The preposition stays",
        body: "Avoir besoin takes de before a noun or an infinitive. Venir de loses the e before a vowel sound: je viens d'arriver.",
        examples: [
          { fr: "J'ai besoin de temps.", en: "I need time." },
          { fr: "Elle vient de partir.", en: "She has just left." },
        ],
        forms: [
          { form: "besoin de", meaning: "need of, need to", fr: "J'ai besoin de temps.", en: "I need time." },
          { form: "viens d'", meaning: "have just, before a vowel", fr: "Je viens d'arriver.", en: "I have just arrived." },
        ],
      },
    ],
    questions: [
      { prompt: "How do you say I need to work?", options: ["J'ai besoin travailler.", "J'ai besoin de travailler.", "Je besoin de travailler."], answer: 1 },
      { prompt: "Je viens d'arriver means…", options: ["I am coming to arrive.", "I have just arrived.", "I will arrive."], answer: 1 },
      { prompt: "Être en train de means…", options: ["to be on a train", "to be in the middle of doing something", "to be late"], answer: 1 },
      { prompt: "Complete: J'ai besoin _____ temps.", options: ["de", "à", "pour de"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Je viens d'arriver », which word is the conjugated verb?",
        options: ["Je", "viens", "arriver"],
        answer: 1,
        explain: "Viens is the present of venir. Arriver stays in the infinitive after de.",
      },
      {
        prompt: "In « J'ai besoin de travailler », which word is the preposition of the frame?",
        options: ["ai", "besoin", "de"],
        answer: 2,
        explain: "The frame is avoir besoin de. The de belongs to the frame.",
      },
      {
        prompt: "In « Je suis en train de lire », which word is the infinitive?",
        options: ["suis", "train", "lire"],
        answer: 2,
        explain: "Lire is the infinitive after être en train de.",
      },
    ],
  },
  {
    id: "y-en",
    order: 20,
    level: "B1",
    title: "The pronouns y and en",
    week: 10,
    summary: "Y replaces à plus a place or thing. En replaces de plus a noun, or a quantity.",
    sections: [
      {
        heading: "Where they sit",
        body: "Both pronouns sit before the conjugated verb, like other object pronouns. In a negative sentence, ne comes before the pronoun.",
        examples: [
          { fr: "Tu vas à la gare ? Oui, j'y vais.", en: "Are you going to the station? Yes, I am going there." },
          { fr: "Tu veux du café ? Oui, j'en veux.", en: "Do you want some coffee? Yes, I want some." },
          { fr: "Je n'en veux pas.", en: "I do not want any." },
        ],
        forms: [
          { form: "y", meaning: "there, to it", fr: "J'y vais.", en: "I am going there." },
          { form: "en", meaning: "some, of it, of them", fr: "J'en veux.", en: "I want some." },
          { form: "il y en a", meaning: "there are some", fr: "Des places libres ? Oui, il y en a.", en: "Free seats? Yes, there are some." },
          { form: "je n'en veux pas", meaning: "I do not want any", fr: "Je n'en veux pas.", en: "I do not want any." },
        ],
      },
      {
        heading: "What each pronoun replaces",
        body: "À la gare becomes y. Du café, des billets, and de ce livre become en. Do not leave the original phrase after the pronoun.",
        examples: [
          { fr: "Je vais au travail. J'y vais à pied.", en: "I am going to work. I go there on foot." },
          { fr: "Des billets ? Il n'y en a plus.", en: "Tickets? There are none left." },
        ],
        forms: [
          { form: "j'y vais", meaning: "I am going there", fr: "Tu vas à la gare ? J'y vais.", en: "Are you going to the station? I am going there." },
          { form: "il n'y en a plus", meaning: "there are none left", fr: "Des billets ? Il n'y en a plus.", en: "Tickets? There are none left." },
        ],
      },
    ],
    questions: [
      { prompt: "Replace à la gare: Je vais à la gare.", options: ["J'y vais.", "J'en vais.", "Je le vais."], answer: 0 },
      { prompt: "Replace du café: Je veux du café.", options: ["J'y veux.", "J'en veux.", "Je le veux du."], answer: 1 },
      { prompt: "Y and en usually sit…", options: ["after the noun", "before the conjugated verb", "at the end only"], answer: 1 },
      { prompt: "Complete: Des billets ? Il n'y _____ a plus.", options: ["y", "en", "les"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « J'y vais », which word is the pronoun?",
        options: ["J'", "y", "vais"],
        answer: 1,
        explain: "Y replaces the place. It sits between the subject and the verb.",
      },
      {
        prompt: "In « J'en veux », which word is the conjugated verb?",
        options: ["J'", "en", "veux"],
        answer: 2,
        explain: "Veux is the present of vouloir. En is the pronoun before it.",
      },
      {
        prompt: "In « Je n'en veux pas », which word is the pronoun?",
        options: ["n'", "en", "pas"],
        answer: 1,
        explain: "En replaces the thing you do not want. Ne and pas make the sentence negative.",
      },
    ],
  },
];
