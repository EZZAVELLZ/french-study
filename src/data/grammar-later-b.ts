import type { GrammarTopic } from "./types";

export const laterGrammarTopicsB: GrammarTopic[] = [
  {
    id: "reflexive-verbs",
    order: 21,
    level: "B1",
    title: "Reflexive verbs",
    week: 11,
    summary: "A reflexive verb uses me, te, se, nous, vous, se. In the past, it uses être, and the participle agrees with the subject.",
    sections: [
      {
        heading: "Present forms",
        body: "The reflexive pronoun sits before the verb and matches the subject. Se lever means to get up. The stem of lever takes a grave accent in je, tu, il, and ils.",
        examples: [
          { fr: "Je me lève à sept heures.", en: "I get up at seven." },
          { fr: "Elle se lève à sept heures.", en: "She gets up at seven." },
          { fr: "Nous nous levons à sept heures.", en: "We get up at seven." },
        ],
        forms: [
          { form: "je me lève", meaning: "I get up", fr: "Je me lève à sept heures.", en: "I get up at seven." },
          { form: "tu te lèves", meaning: "you get up", fr: "Tu te lèves tôt.", en: "You get up early." },
          { form: "il/elle/on se lève", meaning: "he, she, or one gets up", fr: "Elle se lève à sept heures.", en: "She gets up at seven." },
          { form: "nous nous levons", meaning: "we get up", fr: "Nous nous levons à sept heures.", en: "We get up at seven." },
          { form: "vous vous levez", meaning: "you get up", fr: "Vous vous levez tôt ?", en: "Do you get up early?" },
          { form: "ils/elles se lèvent", meaning: "they get up", fr: "Ils se lèvent tard le dimanche.", en: "They get up late on Sunday." },
        ],
      },
      {
        heading: "Past and negation",
        body: "In the passé composé, a reflexive verb uses être. The participle agrees with the subject. In a negative sentence, ne comes before the reflexive pronoun.",
        examples: [
          { fr: "Elle s'est levée tôt.", en: "She got up early." },
          { fr: "Je ne me lève pas à sept heures.", en: "I do not get up at seven." },
        ],
        forms: [
          { form: "elle s'est levée", meaning: "she got up", fr: "Elle s'est levée tôt.", en: "She got up early." },
          { form: "je ne me lève pas", meaning: "I do not get up", fr: "Je ne me lève pas à sept heures.", en: "I do not get up at seven." },
          { form: "après le travail", meaning: "after work, then a reflexive verb", fr: "Après le travail, je me repose.", en: "After work, I rest." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Je _____ lève à sept heures.", options: ["me", "te", "se"], answer: 0 },
      { prompt: "Complete: Elle _____ lève tôt.", options: ["me", "se", "nous"], answer: 1 },
      { prompt: "Complete: Elle s'est _____ tôt.", options: ["levé", "levée", "lever"], answer: 1 },
      { prompt: "Complete: Nous _____ levons à sept heures.", options: ["nous", "vous", "se"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Je me lève à sept heures », which word is the reflexive pronoun?",
        options: ["Je", "me", "lève"],
        answer: 1,
        explain: "Me is the reflexive pronoun for je. Lève is the conjugated verb.",
      },
      {
        prompt: "In « Elle s'est levée tôt », which word is the past participle?",
        options: ["s'est", "levée", "tôt"],
        answer: 1,
        explain: "Levée is the past participle. It agrees with elle, so it ends in -e.",
      },
      {
        prompt: "In « Je ne me lève pas », which word is the conjugated verb?",
        options: ["ne", "me", "lève"],
        answer: 2,
        explain: "Lève is the verb. Ne and pas surround the pronoun and the verb.",
      },
    ],
  },
  {
    id: "possessives",
    order: 22,
    level: "B1",
    title: "Possessive adjectives",
    week: 11,
    summary: "Mon, ton, son agree with the noun, not with the owner. Ma and ta become mon before a vowel sound.",
    sections: [
      {
        heading: "Agreement with the noun",
        body: "Mon frère is masculine because frère is masculine. Ma sœur is feminine. Mes, tes, and ses are plural. Son, sa, and ses mean his, her, or its. The noun decides the form.",
        examples: [
          { fr: "Mon sac est ici.", en: "My bag is here." },
          { fr: "Ta place est près de la fenêtre.", en: "Your seat is near the window." },
          { fr: "Son train part à midi.", en: "His or her train leaves at noon." },
        ],
        forms: [
          { form: "mon / ma / mes", meaning: "my", fr: "Mon frère habite à Lyon.", en: "My brother lives in Lyon." },
          { form: "ton / ta / tes", meaning: "your", fr: "Ta place est près de la fenêtre.", en: "Your seat is near the window." },
          { form: "son / sa / ses", meaning: "his, her, its", fr: "Son train part à midi.", en: "His or her train leaves at noon." },
          { form: "notre / nos", meaning: "our", fr: "Notre chambre est au premier étage.", en: "Our room is on the first floor." },
          { form: "votre / vos", meaning: "your", fr: "Votre billet, s'il vous plaît.", en: "Your ticket, please." },
          { form: "leur / leurs", meaning: "their", fr: "Leur maison est près du parc.", en: "Their house is near the park." },
        ],
      },
      {
        heading: "Before a vowel sound",
        body: "Use mon, ton, or son before a feminine noun that starts with a vowel sound: mon amie, son adresse.",
        examples: [
          { fr: "Son amie arrive demain.", en: "His or her friend is arriving tomorrow." },
          { fr: "Mon adresse est sur le billet.", en: "My address is on the ticket." },
        ],
        forms: [
          { form: "mon amie", meaning: "my friend, feminine, before a vowel", fr: "Mon amie arrive demain.", en: "My friend is arriving tomorrow." },
          { form: "son adresse", meaning: "his or her address", fr: "Son adresse est dans le message.", en: "His or her address is in the message." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: _____ sac est ici. The bag is masculine.", options: ["Mon", "Ma", "Mes"], answer: 0 },
      { prompt: "Complete: _____ place est libre. Place is feminine.", options: ["Ton", "Ta", "Tes"], answer: 1 },
      { prompt: "Before amie, a feminine noun with a vowel sound, use…", options: ["ma", "mon", "mes"], answer: 1 },
      { prompt: "Leur becomes leurs when the noun is…", options: ["feminine", "plural", "a person's name"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Mon sac est ici », which word is the possessive adjective?",
        options: ["Mon", "sac", "est"],
        answer: 0,
        explain: "Mon means my and agrees with sac, which is masculine.",
      },
      {
        prompt: "In « Mon sac est ici », which word is the noun?",
        options: ["Mon", "sac", "ici"],
        answer: 1,
        explain: "Sac is the noun. Mon tells you whose bag it is.",
      },
      {
        prompt: "In « Son amie arrive demain », which word is the possessive?",
        options: ["Son", "amie", "arrive"],
        answer: 0,
        explain: "Son is used because amie starts with a vowel sound, even though amie is feminine.",
      },
    ],
  },
  {
    id: "depuis-duration",
    order: 23,
    level: "B1",
    title: "Depuis and duration",
    week: 12,
    summary: "Depuis plus the present means an action that started in the past and is still true. Pendant measures a finished length of time.",
    sections: [
      {
        heading: "Still true now",
        body: "J'habite ici depuis cinq ans means the living started five years ago and is still true. English often uses have been. French keeps the present. Il y a plus a time means ago. Dans plus a time means from now.",
        examples: [
          { fr: "J'habite ici depuis cinq ans.", en: "I have been living here for five years." },
          { fr: "Je suis arrivé il y a une heure.", en: "I arrived an hour ago." },
          { fr: "Le train part dans dix minutes.", en: "The train leaves in ten minutes." },
        ],
        forms: [
          { form: "depuis", meaning: "since, for, still true now", fr: "J'habite ici depuis cinq ans.", en: "I have been living here for five years." },
          { form: "pendant", meaning: "for, a finished period", fr: "J'ai attendu pendant une heure.", en: "I waited for an hour." },
          { form: "il y a", meaning: "ago", fr: "Je suis arrivé il y a une heure.", en: "I arrived an hour ago." },
          { form: "dans", meaning: "in, from now", fr: "Le train part dans dix minutes.", en: "The train leaves in ten minutes." },
        ],
      },
      {
        heading: "A finished period",
        body: "Pendant goes with a completed action. J'ai attendu pendant une heure means the waiting is over. Do not use depuis for a finished wait.",
        examples: [
          { fr: "J'ai attendu pendant une heure.", en: "I waited for an hour." },
          { fr: "J'attends depuis une heure.", en: "I have been waiting for an hour." },
        ],
        forms: [
          { form: "j'ai attendu pendant", meaning: "I waited for, finished", fr: "J'ai attendu pendant une heure.", en: "I waited for an hour." },
          { form: "j'attends depuis", meaning: "I have been waiting, still true", fr: "J'attends depuis une heure.", en: "I have been waiting for an hour." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: J'habite ici _____ cinq ans. The living is still true.", options: ["depuis", "pendant", "dans"], answer: 0 },
      { prompt: "Complete: J'ai attendu _____ une heure. The waiting is finished.", options: ["depuis", "pendant", "il y a"], answer: 1 },
      { prompt: "Il y a une heure means…", options: ["in an hour", "an hour ago", "for an hour, still true"], answer: 1 },
      { prompt: "Le train part dans dix minutes means the train leaves…", options: ["ten minutes ago", "in ten minutes", "for ten minutes"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « J'habite ici depuis cinq ans », which word marks the duration?",
        options: ["habite", "ici", "depuis"],
        answer: 2,
        explain: "Depuis marks a period that started in the past and is still true.",
      },
      {
        prompt: "In « J'habite ici depuis cinq ans », which word is the conjugated verb?",
        options: ["J'", "habite", "depuis"],
        answer: 1,
        explain: "Habite is the present. With depuis, French keeps the present for an action that is still true.",
      },
      {
        prompt: "In « J'ai attendu pendant une heure », which word marks the finished period?",
        options: ["ai", "attendu", "pendant"],
        answer: 2,
        explain: "Pendant measures a completed length of time.",
      },
    ],
  },
  {
    id: "imperative",
    order: 24,
    level: "B1",
    title: "The imperative",
    week: 12,
    summary: "The imperative gives an instruction. Use the tu, nous, or vous form, usually without the subject pronoun.",
    sections: [
      {
        heading: "The three forms",
        body: "For -er verbs, the tu imperative drops the final s: parle, not parles. The nous form means let's. The vous form is the ordinary polite instruction. A negative imperative puts ne before the verb and pas after it.",
        examples: [
          { fr: "Parle plus lentement.", en: "Speak more slowly." },
          { fr: "Partons maintenant.", en: "Let's leave now." },
          { fr: "Attendez ici, s'il vous plaît.", en: "Wait here, please." },
        ],
        forms: [
          { form: "tu", meaning: "the tu instruction", fr: "Parle plus lentement.", en: "Speak more slowly." },
          { form: "nous", meaning: "let's", fr: "Partons maintenant.", en: "Let's leave now." },
          { form: "vous", meaning: "the vous instruction", fr: "Attendez ici, s'il vous plaît.", en: "Wait here, please." },
          { form: "negative", meaning: "do not", fr: "N'ouvrez pas la porte.", en: "Do not open the door." },
        ],
      },
      {
        heading: "Instructions you already use",
        body: "Écoutez, répétez, and vérifiez are vous imperatives. They have no subject pronoun.",
        examples: [
          { fr: "Écoutez, puis répétez.", en: "Listen, then repeat." },
          { fr: "Vérifiez le niveau d'huile.", en: "Check the oil level." },
        ],
        forms: [
          { form: "écoutez", meaning: "listen", fr: "Écoutez, puis répétez.", en: "Listen, then repeat." },
          { form: "n'ouvrez pas", meaning: "do not open", fr: "N'ouvrez pas la porte.", en: "Do not open the door." },
        ],
      },
    ],
    questions: [
      { prompt: "The tu imperative of parler is…", options: ["parles", "parle", "parler"], answer: 1 },
      { prompt: "Partons means…", options: ["they leave", "let's leave", "you left"], answer: 1 },
      { prompt: "Complete: _____ pas la porte. The instruction is vous.", options: ["N'ouvrez", "Ne ouvrez", "Ouvrez ne"], answer: 0 },
      { prompt: "An imperative usually has…", options: ["a subject pronoun", "no subject pronoun", "a past participle"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Attendez ici, s'il vous plaît », which word is the imperative verb?",
        options: ["Attendez", "ici", "plaît"],
        answer: 0,
        explain: "Attendez is the vous imperative of attendre. There is no subject pronoun.",
      },
      {
        prompt: "In « N'ouvrez pas la porte », which word is the verb?",
        options: ["N'", "ouvrez", "porte"],
        answer: 1,
        explain: "Ouvrez is the imperative. N' and pas make it negative.",
      },
      {
        prompt: "In « Partons maintenant », which word is the imperative?",
        options: ["Partons", "maintenant", "nous"],
        answer: 0,
        explain: "Partons means let's leave. The nous form is the imperative itself.",
      },
    ],
  },
  {
    id: "gerund",
    order: 25,
    level: "B1",
    title: "The gerund",
    week: 13,
    summary: "En plus the present participle means while doing, or by doing. The participle is the nous present stem plus -ant.",
    sections: [
      {
        heading: "Form",
        body: "Take the nous form of the present, drop -ons, and add -ant: nous parlons becomes parlant. Être, avoir, and savoir are irregular: étant, ayant, sachant. The subject of the gerund is the same as the subject of the main verb.",
        examples: [
          { fr: "En arrivant, j'ai vu Marie.", en: "On arriving, I saw Marie." },
          { fr: "J'apprends en répétant.", en: "I learn by repeating." },
          { fr: "En travaillant, il écoute la radio.", en: "While working, he listens to the radio." },
        ],
        forms: [
          { form: "en parlant", meaning: "while speaking, by speaking", fr: "Il écoute en parlant.", en: "He listens while speaking." },
          { form: "en arrivant", meaning: "on arriving", fr: "En arrivant, j'ai vu Marie.", en: "On arriving, I saw Marie." },
          { form: "en répétant", meaning: "by repeating", fr: "J'apprends en répétant.", en: "I learn by repeating." },
          { form: "nous parlons → parlant", meaning: "the stem comes from nous", fr: "En travaillant, il écoute la radio.", en: "While working, he listens to the radio." },
        ],
      },
      {
        heading: "While, or by",
        body: "En révisant can mean while revising. The English depends on the sentence. The French form stays en plus -ant.",
        examples: [
          { fr: "En révisant, notez les phrases difficiles.", en: "While revising, note the difficult sentences." },
          { fr: "On comprend mieux en écoutant.", en: "One understands better by listening." },
        ],
        forms: [
          { form: "en révisant", meaning: "while revising", fr: "En révisant, notez les phrases difficiles.", en: "While revising, note the difficult sentences." },
          { form: "en écoutant", meaning: "by listening", fr: "On comprend mieux en écoutant.", en: "One understands better by listening." },
        ],
      },
    ],
    questions: [
      { prompt: "The present participle of parler is…", options: ["parlé", "parlant", "parler"], answer: 1 },
      { prompt: "The gerund is…", options: ["en plus the present participle", "avoir plus the participle", "the infinitive alone"], answer: 0 },
      { prompt: "Complete: J'apprends _____ répétant.", options: ["en", "à", "de"], answer: 0 },
      { prompt: "The stem of the present participle usually comes from…", options: ["the je form", "the nous form", "the past participle"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « J'apprends en répétant », which word is the present participle?",
        options: ["apprends", "en", "répétant"],
        answer: 2,
        explain: "Répétant is the present participle of répéter. En plus répétant is the gerund.",
      },
      {
        prompt: "In « J'apprends en répétant », which word is the conjugated verb?",
        options: ["J'", "apprends", "répétant"],
        answer: 1,
        explain: "Apprends is the main verb. Répétant does not change with the subject.",
      },
      {
        prompt: "In « En arrivant, j'ai vu Marie », which word introduces the gerund?",
        options: ["En", "arrivant", "vu"],
        answer: 0,
        explain: "En comes before the present participle arrivant.",
      },
    ],
  },
  {
    id: "participle-agreement",
    order: 26,
    level: "B1",
    title: "Past participle agreement",
    week: 13,
    summary: "With avoir, the participle agrees with a direct object that comes before the verb. With être, it agrees with the subject.",
    sections: [
      {
        heading: "Avoir and a preceding object",
        body: "J'ai écrit la lettre has no agreement, because the object comes after the verb. La lettre que j'ai écrite agrees, because que refers to la lettre and comes before the verb. With être, elle est partie agrees with elle.",
        examples: [
          { fr: "J'ai écrit la lettre.", en: "I wrote the letter." },
          { fr: "La lettre que j'ai écrite est ici.", en: "The letter that I wrote is here." },
          { fr: "Elle est partie tôt.", en: "She left early." },
        ],
        forms: [
          { form: "avoir, object after", meaning: "no agreement", fr: "J'ai écrit la lettre.", en: "I wrote the letter." },
          { form: "avoir, object before", meaning: "agreement", fr: "La lettre que j'ai écrite est ici.", en: "The letter that I wrote is here." },
          { form: "être", meaning: "agree with the subject", fr: "Elle est partie tôt.", en: "She left early." },
          { form: "reflexive", meaning: "usually agree with the subject", fr: "Elle s'est levée tôt.", en: "She got up early." },
        ],
      },
      {
        heading: "What to check",
        body: "Ask two questions. Is the helping verb être? If yes, agree with the subject. If the helping verb is avoir, look for a direct object before the verb.",
        examples: [
          { fr: "Les lettres que j'ai écrites sont ici.", en: "The letters that I wrote are here." },
          { fr: "Elles sont parties tôt.", en: "They left early." },
        ],
        forms: [
          { form: "écrites", meaning: "written, feminine plural, object before", fr: "Les lettres que j'ai écrites sont ici.", en: "The letters that I wrote are here." },
          { form: "parties", meaning: "left, feminine plural, with être", fr: "Elles sont parties tôt.", en: "They left early." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: La lettre que j'ai _____.", options: ["écrit", "écrite", "écrire"], answer: 1 },
      { prompt: "Complete: J'ai _____ la lettre.", options: ["écrit", "écrite", "écrits"], answer: 0 },
      { prompt: "Complete: Elle est _____ tôt.", options: ["parti", "partie", "partir"], answer: 1 },
      { prompt: "With avoir, the participle agrees when the direct object is…", options: ["after the verb", "before the verb", "never"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « La lettre que j'ai écrite », which word is the past participle?",
        options: ["lettre", "ai", "écrite"],
        answer: 2,
        explain: "Écrite agrees with la lettre, because the object comes before the verb.",
      },
      {
        prompt: "In « J'ai écrit la lettre », which word is the past participle?",
        options: ["ai", "écrit", "lettre"],
        answer: 1,
        explain: "Écrit does not agree here, because la lettre comes after the verb.",
      },
      {
        prompt: "In « Elle est partie tôt », which word shows agreement with elle?",
        options: ["est", "partie", "tôt"],
        answer: 1,
        explain: "Partie ends in -e because the subject is elle and the verb uses être.",
      },
    ],
  },
  {
    id: "transport-prepositions",
    order: 27,
    level: "B1",
    title: "Prepositions with transport and places",
    week: 14,
    summary: "Use en with most countries and with a means of transport you are inside. Use à with a city, and à pied on foot.",
    sections: [
      {
        heading: "Countries, cities, and transport",
        body: "En France means in or to France. À Lyon means in or to Lyon. En train and en voiture mean by train and by car. À pied means on foot. Monter dans le train means to board the train.",
        examples: [
          { fr: "Je vais en France en train.", en: "I am going to France by train." },
          { fr: "J'habite à Lyon.", en: "I live in Lyon." },
          { fr: "Je vais au travail à pied.", en: "I go to work on foot." },
        ],
        forms: [
          { form: "en train", meaning: "by train", fr: "Je voyage en train.", en: "I travel by train." },
          { form: "en voiture", meaning: "by car", fr: "Elle vient en voiture.", en: "She is coming by car." },
          { form: "à pied", meaning: "on foot", fr: "Je vais au travail à pied.", en: "I go to work on foot." },
          { form: "à Lyon", meaning: "in or to Lyon", fr: "J'habite à Lyon.", en: "I live in Lyon." },
          { form: "en France", meaning: "in or to France", fr: "Nous irons en France.", en: "We will go to France." },
        ],
      },
      {
        heading: "Boarding and changing",
        body: "Je monte dans le train means I board the train. Changer à Lyon means to change trains in Lyon.",
        examples: [
          { fr: "Je monte dans le train.", en: "I am boarding the train." },
          { fr: "Est-ce que je dois changer à Lyon ?", en: "Do I have to change in Lyon?" },
        ],
        forms: [
          { form: "dans le train", meaning: "onto or in the train", fr: "Elle monte dans le train.", en: "She is boarding the train." },
          { form: "changer à", meaning: "to change at", fr: "Je dois changer à Lyon.", en: "I have to change in Lyon." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Je voyage _____ train.", options: ["en", "à", "dans de"], answer: 0 },
      { prompt: "Complete: J'habite _____ Lyon.", options: ["en", "à", "au"], answer: 1 },
      { prompt: "On foot is…", options: ["en pied", "à pied", "dans pied"], answer: 1 },
      { prompt: "Complete: Nous irons _____ France.", options: ["à", "en", "au"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Je vais en France en train », which words mean by train?",
        options: ["Je vais", "en France", "en train"],
        answer: 2,
        explain: "En train means by train. En France means to France.",
      },
      {
        prompt: "In « J'habite à Lyon », which word is the preposition before the city?",
        options: ["habite", "à", "Lyon"],
        answer: 1,
        explain: "À is used before a city.",
      },
      {
        prompt: "In « Je monte dans le train », which word is the conjugated verb?",
        options: ["Je", "monte", "train"],
        answer: 1,
        explain: "Monte is the present of monter. Dans introduces the train.",
      },
    ],
  },
  {
    id: "demonstratives",
    order: 28,
    level: "B1",
    title: "Demonstrative adjectives",
    week: 14,
    summary: "Ce, cet, cette, and ces point to a noun. Cet is used before a masculine vowel sound.",
    sections: [
      {
        heading: "The four forms",
        body: "Ce is masculine singular. Cet is masculine before a vowel or mute h. Cette is feminine singular. Ces is plural for both genders.",
        examples: [
          { fr: "Ce train est complet.", en: "This train is full." },
          { fr: "Cet hôtel est près de la gare.", en: "This hotel is near the station." },
          { fr: "Cette place est libre.", en: "This seat is free." },
        ],
        forms: [
          { form: "ce", meaning: "this, masculine", fr: "Ce train est complet.", en: "This train is full." },
          { form: "cet", meaning: "this, before a vowel sound", fr: "Cet hôtel est près de la gare.", en: "This hotel is near the station." },
          { form: "cette", meaning: "this, feminine", fr: "Cette place est libre.", en: "This seat is free." },
          { form: "ces", meaning: "these", fr: "Ces billets sont valables aujourd'hui.", en: "These tickets are valid today." },
        ],
      },
      {
        heading: "This ticket, these seats",
        body: "The demonstrative agrees with the noun that follows it. Ce billet, cette chambre, ces places.",
        examples: [
          { fr: "Ce billet coûte vingt euros.", en: "This ticket costs twenty euros." },
          { fr: "Ces places sont libres.", en: "These seats are free." },
        ],
        forms: [
          { form: "ce billet", meaning: "this ticket", fr: "Ce billet coûte vingt euros.", en: "This ticket costs twenty euros." },
          { form: "ces places", meaning: "these seats", fr: "Ces places sont libres.", en: "These seats are free." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: _____ train est complet.", options: ["Ce", "Cette", "Ces"], answer: 0 },
      { prompt: "Complete: _____ hôtel est près de la gare.", options: ["Ce", "Cet", "Cette"], answer: 1 },
      { prompt: "Complete: _____ place est libre.", options: ["Ce", "Cet", "Cette"], answer: 2 },
      { prompt: "Complete: _____ billets sont valables.", options: ["Ce", "Cette", "Ces"], answer: 2 },
    ],
    partQuestions: [
      {
        prompt: "In « Cette place est libre », which word is the demonstrative?",
        options: ["Cette", "place", "libre"],
        answer: 0,
        explain: "Cette points to place, which is feminine.",
      },
      {
        prompt: "In « Cet hôtel est près de la gare », which word is the noun?",
        options: ["Cet", "hôtel", "gare"],
        answer: 1,
        explain: "Hôtel is the noun. Cet is used because hôtel is masculine and starts with a vowel sound.",
      },
      {
        prompt: "In « Ces billets sont valables aujourd'hui », which word is the demonstrative?",
        options: ["Ces", "billets", "sont"],
        answer: 0,
        explain: "Ces means these and agrees with the plural noun billets.",
      },
    ],
  },
  {
    id: "opinion",
    order: 29,
    level: "B1",
    title: "Giving an opinion",
    week: 15,
    summary: "Je pense que and à mon avis introduce an opinion. After a negative or a question, the second verb may move toward the subjunctive.",
    sections: [
      {
        heading: "Stating a view",
        body: "À mon avis and je pense que are enough for a clear opinion. Je suis d'accord means I agree. After je ne pense pas que, French often uses the subjunctive.",
        examples: [
          { fr: "À mon avis, c'est injuste.", en: "In my opinion, it is unfair." },
          { fr: "Je pense que le train est à l'heure.", en: "I think the train is on time." },
          { fr: "Je ne pense pas qu'il vienne.", en: "I do not think he is coming." },
        ],
        forms: [
          { form: "à mon avis", meaning: "in my opinion", fr: "À mon avis, c'est juste.", en: "In my opinion, it is fair." },
          { form: "je pense que", meaning: "I think that", fr: "Je pense que le train est à l'heure.", en: "I think the train is on time." },
          { form: "je ne pense pas que", meaning: "I do not think that", fr: "Je ne pense pas qu'il vienne.", en: "I do not think he is coming." },
          { form: "je suis d'accord", meaning: "I agree", fr: "Je suis d'accord avec vous.", en: "I agree with you." },
        ],
      },
      {
        heading: "Agreeing and disagreeing",
        body: "Je ne suis pas d'accord is the ordinary disagreement. Je partage votre avis means I share your view.",
        examples: [
          { fr: "Je ne suis pas d'accord.", en: "I do not agree." },
          { fr: "Je partage votre avis.", en: "I share your opinion." },
        ],
        forms: [
          { form: "je ne suis pas d'accord", meaning: "I do not agree", fr: "Je ne suis pas d'accord avec ce plan.", en: "I do not agree with this plan." },
          { form: "je partage votre avis", meaning: "I share your opinion", fr: "Je partage votre avis sur le prix.", en: "I share your opinion about the price." },
        ],
      },
    ],
    questions: [
      { prompt: "In my opinion is…", options: ["à mon avis", "à mon avis de", "mon avis que"], answer: 0 },
      { prompt: "Complete: Je pense _____ le train est à l'heure.", options: ["que", "si", "de"], answer: 0 },
      { prompt: "Complete: Je ne pense pas qu'il _____.", options: ["vient", "vienne", "venir"], answer: 1 },
      { prompt: "Je suis d'accord means…", options: ["I am late", "I agree", "I am sorry"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « À mon avis, c'est injuste », which words introduce the opinion?",
        options: ["À mon avis", "c'est", "injuste"],
        answer: 0,
        explain: "À mon avis means in my opinion.",
      },
      {
        prompt: "In « Je ne pense pas qu'il vienne », which word is the subjunctive verb?",
        options: ["pense", "pas", "vienne"],
        answer: 2,
        explain: "Vienne is the subjunctive of venir after je ne pense pas que.",
      },
      {
        prompt: "In « Je pense que le train est à l'heure », which word is the conjugated verb of the second clause?",
        options: ["pense", "que", "est"],
        answer: 2,
        explain: "Est is the verb after que. After an affirmative je pense que, the second verb stays in the ordinary present.",
      },
    ],
  },
  {
    id: "negation-plus",
    order: 30,
    level: "B1",
    title: "Negation beyond ne … pas",
    week: 15,
    summary: "Ne … plus means no longer, ne … rien means nothing, and ne … personne means nobody. Ne … jamais means never.",
    sections: [
      {
        heading: "The four frames",
        body: "Ne stays before the conjugated verb. The second word takes the place of pas. Personne can be the object after the verb: je ne vois personne. Rien also follows the verb in a simple tense.",
        examples: [
          { fr: "Je ne fume plus.", en: "I no longer smoke." },
          { fr: "Je ne vois rien.", en: "I see nothing." },
          { fr: "Je ne vois personne.", en: "I see nobody." },
        ],
        forms: [
          { form: "ne … plus", meaning: "no longer", fr: "Je ne fume plus.", en: "I no longer smoke." },
          { form: "ne … rien", meaning: "nothing", fr: "Je ne vois rien.", en: "I see nothing." },
          { form: "ne … personne", meaning: "nobody", fr: "Je ne vois personne.", en: "I see nobody." },
          { form: "ne … jamais", meaning: "never", fr: "Je ne prends jamais ce bus.", en: "I never take this bus." },
        ],
      },
      {
        heading: "Do not add pas",
        body: "These frames replace pas. Je ne vois pas personne is not the ordinary sentence. Say je ne vois personne.",
        examples: [
          { fr: "Je ne prends jamais ce bus.", en: "I never take this bus." },
          { fr: "Je ne trouve mon billet nulle part.", en: "I cannot find my ticket anywhere." },
        ],
        forms: [
          { form: "jamais", meaning: "never, the second half", fr: "Je ne prends jamais ce bus.", en: "I never take this bus." },
          { form: "nulle part", meaning: "nowhere, anywhere after ne", fr: "Je ne trouve mon billet nulle part.", en: "I cannot find my ticket anywhere." },
        ],
      },
    ],
    questions: [
      { prompt: "No longer is…", options: ["ne … pas", "ne … plus", "ne … rien"], answer: 1 },
      { prompt: "Complete: Je ne vois _____. I see nobody.", options: ["rien", "personne", "plus rien de"], answer: 1 },
      { prompt: "Complete: Je ne prends _____ ce bus. I never take this bus.", options: ["jamais", "personne", "rien"], answer: 0 },
      { prompt: "With ne … plus, do you also add pas?", options: ["yes", "no", "only in questions"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Je ne vois personne », which word means nobody?",
        options: ["ne", "vois", "personne"],
        answer: 2,
        explain: "Personne is the second half of the negation. It comes after the verb here.",
      },
      {
        prompt: "In « Je ne fume plus », which word means no longer?",
        options: ["ne", "fume", "plus"],
        answer: 2,
        explain: "Plus, with ne, means no longer.",
      },
      {
        prompt: "In « Je ne prends jamais ce bus », which word is the conjugated verb?",
        options: ["ne", "prends", "jamais"],
        answer: 1,
        explain: "Prends is the present of prendre. Jamais follows the verb.",
      },
    ],
  },
];
