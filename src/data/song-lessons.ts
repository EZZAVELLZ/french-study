import type { CourseExample } from "./song-course";

function e(fr: string, direct: string, natural: string): CourseExample {
  return { fr, direct, natural };
}

export type SongLesson = {
  title: string;
  paragraphs: string[];
  table?: { headers: string[]; rows: string[][] };
  examples: CourseExample[];
};

export const songLessons: SongLesson[] = [
  {
    title: "The present tense and the pattern qui dit X dit Y",
    paragraphs: [
      "The present tense describes general truths as well as actions happening now. In qui dit X dit Y, the present expresses a general association: whenever one thing is mentioned, the other follows.",
      "Qui is the subject of the first dit. The second dit shares the same subject. Qui can also begin a question (who?) or a relative clause (the person who). It never changes its form, and it does not lose its i before a vowel.",
      "Dit is both the third-person singular present of dire and its past participle. In il dit, dit is the conjugated verb. In il a dit, a is the conjugated auxiliary and dit is the past participle.",
    ],
    examples: [
      e("Qui dit printemps dit fleurs.", "Who says spring says flowers.", "Spring means flowers."),
      e("La femme qui travaille ici est ma sœur.", "The woman who works here is my sister.", "The woman who works here is my sister."),
      e("Il a dit oui.", "He has said yes.", "He said yes."),
    ],
  },
  {
    title: "Alors: consequence, time and conversation",
    paragraphs: [
      "Alors most often introduces a result: one situation leads to another. It can also refer to a moment in the past, meaning then or at that time. At the start of a question, it can mean so or well.",
      "Alors que introduces a contrast or two simultaneous actions and means whereas or while.",
    ],
    examples: [
      e("Je suis fatigué, alors je dors.", "I am tired, so I sleep.", "I'm tired, so I'm going to sleep."),
      e("J'habitais alors à Lyon.", "I lived then in Lyon.", "At that time, I lived in Lyon."),
      e("Alors, tu viens ?", "So, you come?", "So, are you coming?"),
      e("Paul danse, alors que Marie lit.", "Paul dances, whereas Marie reads.", "Paul is dancing, whereas Marie is reading."),
    ],
  },
  {
    title: "On: we, people and anyone",
    paragraphs: [
      "On is only used as a subject. Its verb always takes the same form as il and elle, even when on refers to several people.",
      "In everyday conversation, on commonly replaces nous. It can also refer to people in general or to an unspecified person. The context tells you which meaning is intended.",
      "When on means we, adjectives and past participles often agree with the actual people: on est sorties for a group of women. A singular form is also possible when the group is treated as a unit.",
    ],
    table: {
      headers: ["Meaning", "French", "Direct translation", "Natural translation"],
      rows: [
        ["We", "On sort ce soir.", "One goes out this evening.", "We're going out tonight."],
        ["People in general", "Ici, on parle français.", "Here, one speaks French.", "People speak French here."],
        ["Someone", "On a frappé à la porte.", "One has knocked at the door.", "Someone knocked at the door."],
      ],
    },
    examples: [e("Nous sommes sortis, et on a dansé.", "We are gone out, and one has danced.", "We went out and danced.")],
  },
  {
    title: "Direct and indirect objects: te and lui",
    paragraphs: [
      "Dire quelque chose à quelqu'un means to say something to someone. The thing said is the direct object. The person who hears it is the indirect object.",
      "Object pronouns usually go immediately before the conjugated verb. In a compound tense they go before the auxiliary. Before an infinitive, they go before that infinitive. In an affirmative command, the pronoun follows the verb and te becomes toi.",
      "Me, te, nous and vous have the same form whether they are direct or indirect. In the third person, le, la and les are direct objects, while lui and leur are indirect objects.",
    ],
    table: {
      headers: ["Person", "Direct object", "Indirect object"],
      rows: [
        ["me", "me", "me"],
        ["you (informal singular)", "te", "te"],
        ["him / her", "le / la", "lui"],
        ["us", "nous", "nous"],
        ["you (formal or plural)", "vous", "vous"],
        ["them", "les", "leur"],
      ],
    },
    examples: [
      e("Je te dis un secret.", "I to you say a secret.", "I'm telling you a secret."),
      e("Elle t'a dit la vérité.", "She to you has said the truth.", "She told you the truth."),
      e("Je veux te parler.", "I want to you to speak.", "I want to talk to you."),
      e("Dis-moi ton nom.", "Tell me your name.", "Tell me your name."),
      e("Je lui parle.", "I to him speak.", "I'm talking to him."),
    ],
  },
  {
    title: "Omitted subjects and shortened phrases",
    paragraphs: [
      "Standard French normally requires an expressed subject. In poetry, songs, lists and repeated patterns, a writer can leave out words that the reader can recover from the previous phrase.",
      "When a sentence continues with et or repeats a verb, the earlier subject can serve both verbs. A phrase made only of an adjective and its complements can describe someone without stating a verb.",
      "If several people could be the missing subject, the phrase becomes ambiguous. Try restoring each possible subject and compare the meanings.",
    ],
    examples: [
      e("Marie travaille et étudie le soir.", "Marie works and studies the evening.", "Marie works and studies in the evening."),
      e("Encore malade, Luc reste au lit.", "Still ill, Luc stays at the bed.", "Still ill, Luc stays in bed."),
      e("Qui dit mer dit plage, dit vagues et dit soleil.", "Who says sea says beach, says waves and says sun.", "The seaside means beaches, waves and sunshine."),
    ],
  },
  {
    title: "Negation with ne … pas",
    paragraphs: [
      "Ne comes before the conjugated verb and pas comes after it. Ne becomes n' before a vowel or mute h. An object pronoun stays between ne and the verb.",
      "In compound tenses, ne … pas surrounds the auxiliary. With an infinitive, both negative words usually come before it. In casual speech, ne is often dropped, but keep it in writing.",
      "After a negative verb, un, une and des usually become de or d'. Definite articles such as le, la and les remain.",
    ],
    table: {
      headers: ["Negation", "Meaning", "Example"],
      rows: [
        ["ne … pas", "not", "Je ne sors pas."],
        ["ne … jamais", "never", "Je ne sors jamais."],
        ["ne … plus", "no longer", "Je ne sors plus."],
        ["ne … rien", "nothing", "Je ne dis rien."],
        ["ne … personne", "nobody", "Je ne vois personne."],
      ],
    },
    examples: [
      e("Les enfants ne viennent pas.", "The children do not come.", "The children aren't coming."),
      e("Il ne te dit rien.", "He does not to you say nothing.", "He tells you nothing."),
      e("Je n'ai pas oublié.", "I have not forgotten.", "I haven't forgotten."),
      e("Je préfère ne pas sortir.", "I prefer not to go out.", "I'd rather not go out."),
    ],
  },
  {
    title: "Car, parce que and other connectors",
    paragraphs: [
      "Car joins two clauses and gives a reason. It cannot normally answer the question pourquoi ?, where parce que is used. Unlike parce que, car does not usually begin a sentence.",
      "Et adds information. Alors introduces a consequence. Compare the direction: je reste, car je suis malade gives the reason; je suis malade, alors je reste gives the result.",
    ],
    examples: [
      e("Je dors, car je suis fatigué.", "I sleep, for I am tired.", "I'm sleeping because I'm tired."),
      e("Pourquoi restes-tu ? Parce que je travaille.", "Why stay you? Because I work.", "Why are you staying? Because I'm working."),
      e("Nous prenons le car et le train.", "We take the coach and the train.", "We're taking the coach and the train."),
    ],
  },
  {
    title: "Pour + infinitive: expressing purpose",
    paragraphs: [
      "Pour followed by an infinitive explains why someone does something: in order to. The same person usually performs both actions.",
      "If the second action has a different subject, use pour que followed by the subjunctive. Before a noun, pour means for.",
      "The negative form is pour ne pas + infinitive.",
    ],
    examples: [
      e("On danse pour s'amuser.", "One dances for to enjoy oneself.", "We dance to have fun."),
      e("Je travaille pour payer mes études.", "I work for to pay my studies.", "I work to pay for my studies."),
      e("Je parle doucement pour ne pas réveiller les enfants.", "I speak softly for not to wake the children.", "I speak quietly so I don't wake the children."),
      e("J'ouvre la fenêtre pour que tu entendes la musique.", "I open the window so that you hear the music.", "I'm opening the window so you can hear the music."),
    ],
  },
  {
    title: "La veille and other ways to refer to days",
    paragraphs: [
      "La veille refers to the day before a particular day or event. It is often followed by de + a noun. Hier means yesterday, counted back from the moment of speaking.",
      "Veille can also mean staying awake or keeping watch, and veiller means to stay up late or watch over someone. En veille means on standby.",
    ],
    table: {
      headers: ["French", "English"],
      rows: [
        ["l'avant-veille", "two days before"],
        ["la veille", "the day before"],
        ["le jour même", "the same day"],
        ["le lendemain", "the following day"],
        ["hier", "yesterday"],
        ["aujourd'hui", "today"],
        ["demain", "tomorrow"],
      ],
    },
    examples: [
      e("L'examen était lundi ; j'ai révisé la veille.", "The exam was Monday; I have revised the day before.", "The exam was on Monday; I revised the day before."),
      e("Elle veille sur son petit frère.", "She watches over her little brother.", "She looks after her little brother."),
      e("Nous avons veillé tard samedi.", "We have stayed up late Saturday.", "We stayed up late on Saturday."),
    ],
  },
  {
    title: "Gender, number and agreement",
    paragraphs: [
      "Every French noun is masculine or feminine. Learn each noun with its article. A final -e often indicates a feminine noun, but le problème, le monde and le divorce are masculine.",
      "Most plurals add -s, which is usually silent. Travail becomes travaux. Tiers-monde is a compound noun; its usual plural is tiers-mondes.",
      "Adjectives agree in gender and number with the noun they describe. A mixed group uses the masculine plural. With être, past participles agree with the subject. With avoir, the participle usually stays unchanged unless a direct object comes before the verb.",
      "Tout comes before the article: tout le problème, toute la dette, tous les problèmes, toutes les dépenses.",
    ],
    table: {
      headers: ["Masculine singular", "Feminine singular", "Masculine plural", "Feminine plural"],
      rows: [
        ["le problème seul", "la fille seule", "les problèmes seuls", "les filles seules"],
        ["il est assis", "elle est assise", "ils sont assis", "elles sont assises"],
        ["un homme sourd", "une femme sourde", "des hommes sourds", "des femmes sourdes"],
        ["il est venu", "elle est venue", "ils sont venus", "elles sont venues"],
        ["tout le jour", "toute la nuit", "tous les jours", "toutes les nuits"],
      ],
    },
    examples: [
      e("Toutes mes amies sont venues seules.", "All my friends are come alone.", "All my female friends came on their own."),
      e("Les travaux commencent demain.", "The works begin tomorrow.", "The building work starts tomorrow."),
      e("Elle a oublié ses clés.", "She has forgotten her keys.", "She forgot her keys."),
    ],
  },
  {
    title: "Articles, prepositions and elision",
    paragraphs: [
      "French uses definite articles for general ideas more often than English does: l'amour means love in general. The proverb-like pattern qui dit X dit Y often leaves articles out, but the song also includes some articles, such as les before plural nouns.",
      "Le and la become l' before a vowel or mute h: l'étude, l'argent, l'huissier. De + le becomes du, and de + les becomes des.",
      "Dans places something inside a space or a figurative situation. With time, dans means after a certain period. De can show origin, possession or the time something comes from.",
    ],
    examples: [
      e("L'amour est compliqué.", "The love is complicated.", "Love is complicated."),
      e("Il est dans une situation difficile.", "He is in a situation difficult.", "He's in a difficult situation."),
      e("Le train part dans dix minutes.", "The train leaves in ten minutes.", "The train leaves in ten minutes."),
      e("Je parle des problèmes du quartier.", "I speak of the problems of the neighbourhood.", "I'm talking about the neighbourhood's problems."),
    ],
  },
  {
    title: "Credit and debt: who owes whom",
    paragraphs: [
      "Imagine that a bank lends Léa 1,000 euros. Léa takes out un crédit. For Léa, the 1,000 euros are une dette, and Léa is la débitrice. For the bank, the same 1,000 euros are une créance, and the bank is le créancier.",
      "If Léa does not repay and the bank obtains a court order, un huissier can enforce payment. The sequence in the song moves from borrowing to the creditor's claim, then to debt and finally to enforcement.",
    ],
    table: {
      headers: ["Term", "Point of view", "English"],
      rows: [
        ["le crédit", "The loan or borrowed money", "credit, loan"],
        ["la créance", "The lender's right to be paid", "debt claim, receivable"],
        ["la dette", "The borrower's obligation to pay", "debt"],
        ["le créancier / la créancière", "The person who is owed money", "creditor"],
        ["le débiteur / la débitrice", "The person who owes money", "debtor"],
        ["l'huissier", "The officer who can enforce payment", "bailiff"],
      ],
    },
    examples: [
      e("Léa doit mille euros à la banque.", "Léa owes thousand euros to the bank.", "Léa owes the bank a thousand euros."),
      e("La banque est le créancier de Léa.", "The bank is the creditor of Léa.", "The bank is Léa's creditor."),
      e("Léa rembourse son crédit.", "Léa repays her credit.", "Léa is paying back her loan."),
    ],
  },
];

export const noblePractice: { title: string; steps: CourseExample[] }[] = [
  {
    title: "Building a sentence about going out",
    steps: [
      e("On sort.", "One goes out.", "We're going out."),
      e("Alors on sort.", "So one goes out.", "So we're going out."),
      e("Alors on sort ce soir.", "So one goes out this evening.", "So we're going out tonight."),
      e("Alors on sort ce soir pour danser.", "So one goes out this evening for to dance.", "So we're going out tonight to dance."),
      e("Alors on sort ce soir pour oublier le travail.", "So one goes out this evening for to forget the work.", "So we're going out tonight to forget about work."),
      e("On est fatigués, alors on sort pour oublier le travail.", "One is tired, so one goes out for to forget the work.", "We're tired, so we're going out to forget about work."),
    ],
  },
  {
    title: "Building a sentence about telling someone",
    steps: [
      e("Je dis.", "I say.", "I say."),
      e("Je te dis.", "I to you say.", "I'm telling you."),
      e("Je te dis la vérité.", "I to you say the truth.", "I'm telling you the truth."),
      e("Je ne te dis pas la vérité.", "I do not to you say the truth.", "I'm not telling you the truth."),
      e("Je ne te dis pas la vérité, car j'ai peur.", "I do not to you say the truth, for I have fear.", "I'm not telling you the truth because I'm afraid."),
      e("Je ne lui dis pas la vérité, car j'ai peur.", "I do not to him say the truth, for I have fear.", "I'm not telling him the truth because I'm afraid."),
    ],
  },
  {
    title: "Building a chain of associations",
    steps: [
      e("Qui dit voyage…", "Who says journey…", "When you say travel…"),
      e("Qui dit voyage dit valise.", "Who says journey says suitcase.", "Travel means a suitcase."),
      e("Qui dit valise dit vêtements.", "Who says suitcase says clothes.", "A suitcase means clothes."),
      e("Qui dit vêtements dit dépenses.", "Who says clothes says expenses.", "Clothes mean spending money."),
      e("Qui dit voyage dit dépenses, car il faut payer le train.", "Who says journey says expenses, for it is necessary to pay the train.", "Travel means spending money, because you have to pay for the train."),
    ],
  },
  {
    title: "Building a sentence about the day before",
    steps: [
      e("Je suis fatigué.", "I am tired.", "I'm tired."),
      e("Je suis encore fatigué.", "I am still tired.", "I'm still tired."),
      e("Je suis encore fatigué de la veille.", "I am still tired from the day before.", "I'm still tired from the day before."),
      e("Elle est encore fatiguée de la veille.", "She is still tired from the day before.", "She's still tired from the day before."),
      e("Elle est encore fatiguée de la veille, alors elle reste assise.", "She is still tired from the day before, so she remains seated.", "She's still tired from the day before, so she stays seated."),
    ],
  },
];

export const sentencePractice: CourseExample[] = [
  e("J'ai beaucoup de taf aujourd'hui.", "I have much of work today.", "I've got a lot of work today."),
  e("Les gosses veulent voir leurs proches.", "The kids want to see their loved ones.", "The kids want to see their family and close friends."),
  e("Je n'ai pas de thunes pour ce crédit.", "I do not have any cash for this credit.", "I don't have any money for this loan."),
  e("Qui dit enfant dit responsabilité.", "Who says child says responsibility.", "Having a child means responsibility."),
  e("Elle te dit toujours la vérité.", "She to you says always the truth.", "She always tells you the truth."),
  e("Nous sortons pour danser.", "We go out for to dance.", "We're going out to dance."),
  e("Il ne vient pas, car il est fatigué.", "He does not come, for he is tired.", "He isn't coming because he's tired."),
  e("Les filles étaient assises dans le jardin.", "The girls were seated in the garden.", "The girls were sitting in the garden."),
  e("J'ai préparé mon sac la veille du voyage.", "I have prepared my bag the day before of the journey.", "I packed my bag the day before the trip."),
  e("Toutes les dépenses sont notées.", "All the expenses are noted.", "All the expenses have been recorded."),
  e("Alors on va oublier cette dispute.", "So one goes to forget this argument.", "So we're going to forget this argument."),
  e("Mon réveil n'a pas sonné ce matin.", "My alarm clock has not rung this morning.", "My alarm didn't go off this morning."),
  e("L'huissier lui a envoyé une lettre.", "The bailiff to him has sent a letter.", "The bailiff sent him a letter."),
  e("Après le divorce, elle habite seule.", "After the divorce, she lives alone.", "After the divorce, she lives alone."),
  e("La crise touche le monde entier.", "The crisis touches the world entire.", "The crisis affects the whole world."),
  e("Je suis encore sourd après le concert.", "I am still deaf after the concert.", "My ears are still ringing after the concert."),
];

export type SongQuiz = { question: string; options: string[]; answer: number; explanation: string };

export const songQuiz: SongQuiz[] = [
  { question: "In « Elle te dit un secret », which word is the indirect object?", options: ["Elle", "te", "un secret", "dit"], answer: 1, explanation: "Te means to you. Un secret is the direct object, the thing being told." },
  { question: "In « Elle te dit un secret », which words form the direct object?", options: ["Elle", "te", "un secret", "dit"], answer: 2, explanation: "Un secret is what she tells you." },
  { question: "In « Nous avons oublié la dette », which word is the past participle?", options: ["Nous", "avons", "oublié", "dette"], answer: 2, explanation: "Oublié is the past participle of oublier. Avons is the conjugated auxiliary." },
  { question: "In « Les enfants sont venus », which word is the conjugated verb?", options: ["Les", "enfants", "sont", "venus"], answer: 2, explanation: "Sont is the conjugated form of être. Venus is the past participle and agrees with enfants." },
  { question: "Which sentence means « The problems don't come alone »?", options: ["Les problèmes ne viennent pas seuls.", "Les problèmes ne vient pas seules.", "Les problèmes viennent ne pas seul.", "Le problème ne viennent pas seuls."], answer: 0, explanation: "Problèmes is masculine plural, so it takes viennent and seuls. Ne … pas surrounds the verb." },
  { question: "Complete: « On ___ ce soir. » (sortir)", options: ["sortons", "sortent", "sort", "sors"], answer: 2, explanation: "On always takes the third-person singular: on sort." },
  { question: "Complete: « Vous ___ la vérité. » (dire, present)", options: ["disez", "dites", "disent", "disons"], answer: 1, explanation: "Dire is irregular: vous dites." },
  { question: "What is the plural of le travail?", options: ["les travails", "les travailses", "les travaux", "les travail"], answer: 2, explanation: "Travail has the irregular plural travaux." },
  { question: "A bank has the right to receive money from a borrower. From the bank's point of view, what is this?", options: ["une créance", "une dépense", "une étude", "une veille"], answer: 0, explanation: "The lender holds une créance. The borrower has une dette." },
  { question: "Which word is a neutral alternative to the slang word taf?", options: ["la thune", "le travail", "le deuil", "le réveil"], answer: 1, explanation: "Taf is informal for travail, meaning work." },
  { question: "Complete: « Je sors ___ danser. »", options: ["car", "pour", "dans", "alors"], answer: 1, explanation: "Pour + infinitive expresses purpose." },
  { question: "What does car mean in « Je reste ici, car il pleut »?", options: ["car", "because", "so", "still"], answer: 1, explanation: "Car introduces a reason. A car is une voiture." },
  { question: "The party is on Saturday. Which day is la veille de la fête?", options: ["Friday", "Saturday", "Sunday", "Monday"], answer: 0, explanation: "La veille is the day before." },
  { question: "Complete for a group of women: « Elles sont ___ ici. »", options: ["assis", "assise", "assises", "asseoir"], answer: 2, explanation: "Assises is feminine plural." },
  { question: "Which sentence correctly says « She went out yesterday »?", options: ["Elle a sortie hier.", "Elle est sortie hier.", "Elle est sorti hier.", "Elle sortit est hier."], answer: 1, explanation: "Sortir meaning to go out uses être, and the participle agrees with elle." },
  { question: "Complete: « ___ les dépenses »", options: ["Tout", "Toute", "Tous", "Toutes"], answer: 3, explanation: "Dépenses is feminine plural, so it takes toutes." },
];

export const writtenPractice: { question: string; answer: string }[] = [
  { question: "Rewrite in neutral French: « J'ai du taf et je veux des thunes. »", answer: "J'ai du travail et je veux de l'argent." },
  { question: "Make negative: « Il te dit la vérité. »", answer: "Il ne te dit pas la vérité." },
  { question: "Make negative: « Elle est sortie hier. »", answer: "Elle n'est pas sortie hier." },
  { question: "Replace « à Paul » with a pronoun: « Je parle à Paul. »", answer: "Je lui parle." },
  { question: "Change to the passé composé: « Nous sortons. » Use a masculine or mixed group.", answer: "Nous sommes sortis." },
  { question: "Change to the futur simple: « Vous oubliez vos problèmes. »", answer: "Vous oublierez vos problèmes." },
  { question: "Combine with pour: « On danse. On veut oublier la fatigue. »", answer: "On danse pour oublier la fatigue." },
  { question: "Combine with car: « Je reste assis. Je suis fatigué. »", answer: "Je reste assis, car je suis fatigué." },
  { question: "Make feminine plural: « Il est seul et sourd. »", answer: "Elles sont seules et sourdes." },
  { question: "Create an association using qui dit X dit Y, with pluie and parapluie.", answer: "Qui dit pluie dit parapluie. (Rain means an umbrella.)" },
  { question: "Explain the two readings of « Et lui dit merci. »", answer: "Lui can be an indirect object: [someone] says thank you to him or her. It can also be an emphatic subject: he says thank you." },
  { question: "Conjugate s'asseoir in the present with nous, and in the passé composé with elle.", answer: "Nous nous asseyons (or nous nous assoyons). Elle s'est assise." },
];
