export type CourseExample = { fr: string; direct: string; natural: string };
export type CourseWord = {
  fr: string;
  en: string;
  grammar: string;
  family: string;
  note?: string;
  example: CourseExample;
};

function w(
  fr: string,
  en: string,
  grammar: string,
  family: string,
  example: string,
  note?: string,
): CourseWord {
  const [f, direct, natural] = example.split(" | ");
  return { fr, en, grammar, family, example: { fr: f, direct, natural }, note };
}

export const courseVocabulary: { id: string; title: string; words: CourseWord[] }[] = [
  {
    id: "work",
    title: "Study, work and money",
    words: [
      w("l'étude", "study; a study", "Feminine noun: une étude, des études. Often plural for a person's education.", "étudier (to study), étudiant / étudiante (student), studieux / studieuse (studious)", "Mes études commencent en septembre. | My studies begin in September. | My course starts in September."),
      w("le travail", "work; a job", "Masculine noun. Irregular plural: les travaux, which also means building work.", "travailler (to work), travailleur / travailleuse (worker), travaillé (worked)", "Je commence le travail à neuf heures. | I begin the work at nine hours. | I start work at nine."),
      w("le taf", "work; a job (slang)", "Masculine noun: un taf. Informal, very common in everyday speech.", "taffer (to work, slang), le travail (neutral equivalent)", "J'ai trop de taf cette semaine. | I have too much work this week. | I've got loads of work this week.", "Use le travail or un emploi in formal writing or with people you do not know well. Also spelled taff."),
      w("les thunes", "money; cash (slang)", "Feminine noun, usually plural. Une thune can mean a coin or a euro in older or informal usage.", "la thune, l'argent (neutral), le fric (informal), le pognon (informal)", "Je n'ai plus de thunes. | I no longer have any cash. | I'm out of cash.", "Informal. Use l'argent in neutral or formal situations."),
      w("l'argent", "money; silver", "Masculine noun: l'argent is used before a vowel. Usually singular when it means money.", "argenté / argentée (silvery), argenterie (silverware), argent de poche (pocket money)", "Cette bague est en argent. | This ring is in silver. | This ring is made of silver.", "The meaning depends on context: avoir de l'argent means to have money; une montre en argent is a silver watch."),
      w("la dépense", "expense; expenditure", "Feminine noun: une dépense, des dépenses.", "dépenser (to spend), dépensier / dépensière (spendthrift)", "Nous notons toutes nos dépenses. | We note all our expenses. | We keep track of all our spending."),
      w("le crédit", "credit; a loan", "Masculine noun: un crédit, des crédits.", "créditer (to credit an account), créditeur / créditrice (creditor), le créancier (creditor), à crédit (on credit)", "Ils ont pris un crédit pour acheter une voiture. | They have taken a credit for to buy a car. | They took out a loan to buy a car.", "It can mean borrowed money, a loan from a bank, or money added to an account. Acheter à crédit means to buy now and pay later."),
      w("la créance", "a debt claim; money owed to a creditor", "Feminine noun: une créance, des créances.", "le créancier / la créancière (creditor), recouvrer une créance (to recover a debt)", "La banque possède une créance sur cette entreprise. | The bank possesses a debt claim on this company. | The company owes money to the bank.", "A créance and a dette describe the same obligation from opposite sides. The lender has a créance, the right to receive payment; the borrower has a dette, the obligation to pay."),
      w("la dette", "debt", "Feminine noun: une dette, des dettes.", "s'endetter (to get into debt), endetté / endettée (in debt), le débiteur / la débitrice (debtor)", "Elle rembourse sa dette chaque mois. | She repays her debt each month. | She pays off some of her debt every month."),
      w("l'huissier", "bailiff; enforcement officer; usher", "Masculine noun: un huissier, des huissiers. The h is mute. Feminine: une huissière.", "huissier de justice, commissaire de justice (current official title in France)", "L'huissier a envoyé une lettre au débiteur. | The bailiff has sent a letter to the debtor. | The bailiff sent the debtor a letter.", "A legal huissier serves official documents and enforces court decisions, including debt recovery. In France these officers have officially been called commissaires de justice since 2022. An huissier can also be someone who shows people in at a formal building."),
    ],
  },
  {
    id: "life",
    title: "Love, family and hardship",
    words: [
      w("la merde", "shit (vulgar)", "Feminine noun. Can stand alone as an exclamation.", "merdique (lousy, vulgar), emmerder (to annoy, vulgar), merder (to mess up, vulgar)", "Merde, j'ai oublié mes clés ! | Shit, I have forgotten my keys! | Shit, I forgot my keys!", "Vulgar. Recognise it, but avoid it in polite or professional situations. In a theatre, wishing someone merde is equivalent to saying break a leg."),
      w("l'amour", "love", "Usually masculine in the singular: un grand amour. Literary plural amours can be feminine.", "aimer (to love), amoureux / amoureuse (in love), amour-propre (self-esteem)", "Leur amour dure depuis vingt ans. | Their love lasts since twenty years. | They have loved each other for twenty years.", "The capital letter in the song can make love read like a general concept or a personified subject."),
      w("les gosses", "kids (informal)", "Un gosse (boy), une gosse (girl), des gosses (children). Informal, not necessarily rude.", "l'enfant (neutral), le gamin / la gamine (informal)", "Les gosses jouent dans le jardin. | The kids play in the garden. | The kids are playing in the garden."),
      w("le divorce", "divorce", "Masculine noun: un divorce, des divorces.", "divorcer (to get divorced), divorcé / divorcée (divorced)", "Après leur divorce, ils sont restés amis. | After their divorce, they are remained friends. | After their divorce, they remained friends."),
      w("les proches", "loved ones; close family and friends", "Plural noun: un proche, une proche, des proches. Also an adjective meaning close or near.", "proche (close), approcher (to approach), se rapprocher (to get closer), la proximité (proximity)", "Mes proches habitent loin d'ici. | My loved ones live far from here. | My family and close friends live far away from here.", "As a noun it means the people close to you. As an adjective, la gare est proche means the station is nearby."),
      w("le deuil", "bereavement; mourning; grief", "Masculine noun: un deuil, des deuils.", "être en deuil (to be in mourning), faire son deuil de (to come to terms with losing)", "Cette famille est en deuil. | This family is in mourning. | This family is grieving.", "The plural deuils refers to several losses or periods of mourning."),
      w("le problème", "problem", "Masculine noun, even though it ends in -e: un problème, des problèmes.", "problématique (problematic), sans problème (no problem)", "Ce problème est difficile à résoudre. | This problem is difficult to solve. | This problem is hard to solve."),
      w("la crise", "crisis; fit; attack", "Feminine noun: une crise, des crises.", "critique (critical), une crise économique (economic crisis), une crise de nerfs (fit of nerves)", "La ville traverse une crise économique. | The town crosses an economic crisis. | The town is going through an economic crisis."),
      w("le monde", "world; people", "Masculine noun: un monde, des mondes.", "mondial / mondiale (worldwide), tout le monde (everyone), le tiers-monde (the Third World)", "Il y a beaucoup de monde au marché. | There has much of people at the market. | There are lots of people at the market.", "Le monde can mean the whole world or, especially after du or beaucoup de, people."),
      w("la famine", "famine", "Feminine noun: une famine, des famines.", "la faim (hunger), affamé / affamée (starving)", "La sécheresse a provoqué une famine. | The drought has caused a famine. | The drought caused a famine."),
      w("le tiers-monde", "the Third World", "Masculine compound noun. Tiers means third.", "un tiers (a third), tiers / tierce (third), le monde (world)", "Ce livre décrit l'histoire du tiers-monde. | This book describes the history of the Third World. | This book describes the history of the Third World.", "An older term coined in French. It can sound outdated or dismissive; current writing often uses les pays en développement or les pays du Sud."),
    ],
  },
  {
    id: "tiredness",
    title: "Tiredness and going out",
    words: [
      w("la fatigue", "tiredness; fatigue", "Feminine noun: la fatigue.", "fatiguer (to tire), fatigué / fatiguée (tired), fatigant / fatigante (tiring)", "Je sens la fatigue après le voyage. | I feel the tiredness after the journey. | I feel tired after the journey."),
      w("le réveil", "waking up; alarm clock", "Masculine noun: un réveil, des réveils.", "réveiller (to wake someone), se réveiller (to wake up), éveiller (to awaken)", "Mon réveil sonne à six heures. | My alarm clock rings at six hours. | My alarm goes off at six.", "Au réveil means on waking up. Un réveil can also be the alarm clock itself."),
      w("sourd", "deaf", "Adjective: sourd, sourde, sourds, sourdes. Can also describe a muffled sound.", "la surdité (deafness), assourdir (to deafen), assourdissant (deafening), faire la sourde oreille (to turn a deaf ear)", "Elle est encore sourde après le concert. | She is still deaf after the concert. | Her ears are still deafened after the concert."),
      w("la veille", "the day before; the previous evening; keeping watch", "Feminine noun: la veille, des veilles.", "veiller (to stay up, to watch over), la veillée (evening gathering), veiller sur (to look after)", "Nous avons préparé les sacs la veille du départ. | We have prepared the bags the day before of the departure. | We packed our bags the day before leaving.", "La veille is relative to the day being discussed. Hier means yesterday relative to now. The opposite is le lendemain, the following day. De la veille means from the day or night before."),
      w("dire", "to say; to tell", "Irregular verb. Past participle dit; auxiliary avoir.", "le dit (saying), redire (to say again), contredire (to contradict), interdire (to forbid), prédire (to predict)", "Dis-moi la vérité. | Tell me the truth. | Tell me the truth."),
      w("venir", "to come", "Irregular verb. Past participle venu; auxiliary être.", "revenir (to come back), devenir (to become), prévenir (to warn), la venue (arrival)", "Mes amis viennent ce soir. | My friends come this evening. | My friends are coming tonight."),
      w("sortir", "to go out; to take out", "Irregular verb. Uses être for going out and avoir when it takes a direct object.", "la sortie (exit, outing), ressortir (to go out again)", "On sort samedi soir. | One goes out Saturday evening. | We're going out on Saturday night."),
      w("oublier", "to forget", "Regular -er verb. Past participle oublié; auxiliary avoir.", "l'oubli (forgetting, oversight), oublieux / oublieuse (forgetful), inoubliable (unforgettable)", "Je veux oublier cette journée. | I want to forget this day. | I want to forget about today."),
      w("assis", "sitting; seated", "Past participle of asseoir, also used as an adjective: assis, assise, assis, assises.", "asseoir (to seat), s'asseoir (to sit down), se rasseoir (to sit down again), le siège (seat)", "Elle est assise près de la fenêtre. | She is seated near the window. | She's sitting by the window."),
      w("danser", "to dance", "Regular -er verb. This is the verb in the song's title.", "la danse (dance), danseur / danseuse (dancer), dansant / dansante (danceable)", "Nous dansons dans la cuisine. | We dance in the kitchen. | We're dancing in the kitchen."),
    ],
  },
  {
    id: "small-words",
    title: "Pronouns, articles and small words",
    words: [
      w("alors", "so; then; well", "Adverb or connector. Invariable.", "alors que (whereas, while), et alors ? (so what?), jusqu'alors (until then)", "Il pleut, alors je reste ici. | It rains, so I stay here. | It's raining, so I'm staying here.", "It can introduce a consequence, refer to a time (at that time), or start a conversational turn (well, so...)."),
      w("on", "one; we; people; you (general)", "Indefinite subject pronoun. The verb is always third-person singular.", "nous (we), quelqu'un (someone), tout le monde (everyone)", "On mange ensemble demain ? | One eats together tomorrow? | Shall we eat together tomorrow?", "In speech, on usually replaces nous. It can also mean people in general. An adjective or participle can be plural or feminine to match the people meant: on est prêtes."),
      w("qui", "who; whoever", "Relative or interrogative pronoun. Invariable.", "que (whom, that), celui qui / celle qui (the one who), quiconque (whoever)", "Qui cherche trouve parfois une surprise. | Who seeks finds sometimes a surprise. | Whoever looks sometimes finds a surprise.", "In the construction qui dit X dit Y, qui has no stated antecedent and means anyone who says X."),
      w("te", "you; to you (informal)", "Unstressed object pronoun, before the verb. Becomes t' before a vowel or mute h.", "tu (you as subject), toi (stressed you), vous (formal or plural you), ton / ta / tes (your)", "Je te donne mon adresse. | I to you give my address. | I'll give you my address.", "Te can be a direct object (je te vois, I see you) or an indirect object (je te parle, I speak to you)."),
      w("lui", "him; her; to him; to her; he (emphatic)", "Invariable pronoun. Before a verb it usually means to him or to her. As a stressed pronoun it means he or him.", "il (he), elle (she), le / la (him / her as direct object), leur (to them)", "Lui, il préfère rester à la maison. | He, he prefers to stay at the house. | As for him, he'd rather stay at home."),
      w("le / la / les", "the; him, her, them", "Definite articles: le masculine singular, la feminine singular, l' before a vowel, les plural.", "un / une / des (a, an, some), du / de la / des (some)", "La fille connaît les voisins. | The girl knows the neighbours. | The girl knows the neighbours.", "Before a verb, le, la and les can be object pronouns: je les vois means I see them."),
      w("et", "and", "Coordinating conjunction. The final t is silent.", "aussi (also), ou (or)", "Je prends un thé et un croissant. | I take a tea and a croissant. | I'll have a tea and a croissant.", "Do not confuse et (and) with est (is)."),
      w("toujours", "always; still; forever", "Adverb. Invariable.", "pour toujours (forever), jamais (never), encore (still, again)", "Tu habites toujours ici ? | You live still here? | Do you still live here?", "Depending on context, toujours means always, still, or forever."),
      w("car", "for; because", "Coordinating conjunction introducing a reason. More common in writing and careful speech.", "parce que (because), puisque (since), comme (as)", "Je reste ici, car je suis malade. | I stay here, for I am ill. | I'm staying here because I'm ill.", "Car is a false friend: it does not mean a car. A car is une voiture. Un car is a coach or long-distance bus."),
      w("ne … pas", "not", "Negation surrounding the conjugated verb. Ne becomes n' before a vowel.", "ne … jamais (never), ne … plus (no longer), ne … rien (nothing)", "Il ne comprend pas la question. | He does not understand the question. | He doesn't understand the question."),
      w("seul", "alone; only; single", "Adjective: seul, seule, seuls, seules.", "seulement (only), la solitude (solitude), solitaire (solitary)", "Elles sont venues seules. | They are come alone. | They came on their own."),
      w("dans", "in; inside; in (future time)", "Preposition. Invariable.", "dedans (inside), en (in), à (at, to)", "Le téléphone est dans mon sac. | The phone is in my bag. | The phone is in my bag."),
      w("encore", "still; again; yet", "Adverb. Invariable.", "encore une fois (once again), pas encore (not yet), toujours (still)", "Je suis encore fatigué. | I am still tired. | I'm still tired."),
      w("de", "of; from", "Preposition. Becomes d' before a vowel; de + le = du; de + les = des.", "du, de la, de l', des", "Ce pain vient de la boulangerie. | This bread comes from the bakery. | This bread comes from the bakery."),
      w("pour", "for; in order to", "Preposition. Before an infinitive it expresses purpose.", "pour que + subjunctive (so that), afin de (in order to)", "J'économise pour voyager. | I save for to travel. | I'm saving up to travel."),
      w("tous", "all; every", "Masculine plural of tout: tout, toute, tous, toutes.", "tout le monde (everyone), toutes (all, feminine)", "Tous mes voisins sont gentils. | All my neighbours are kind. | All my neighbours are kind.", "Before a noun, the s in tous is usually silent. When tous stands alone as a pronoun, the s is pronounced."),
    ],
  },
];

export type CourseExpression = { title: string; explanation: string[]; examples: CourseExample[] };

function e(fr: string, direct: string, natural: string): CourseExample {
  return { fr, direct, natural };
}

export const courseExpressions: CourseExpression[] = [
  {
    title: "Qui dit X dit Y",
    explanation: [
      "This fixed pattern links two things: mentioning X brings Y with it, or X necessarily involves Y. A literal reading is whoever says X says Y. Natural English is X means Y, or where there's X, there's Y.",
      "The first qui is a general pronoun meaning whoever. Both verbs are in the third-person singular present. Articles are often dropped before the two general nouns, as in proverbs.",
      "The song repeats this pattern to build a chain of consequences, moving from work and money to family and wider problems.",
    ],
    examples: [
      e("Qui dit vacances dit repos.", "Who says holidays says rest.", "Holidays mean rest."),
      e("Qui dit hiver dit froid.", "Who says winter says cold.", "Winter means cold weather."),
      e("Qui dit nouveau travail dit nouvelles habitudes.", "Who says new work says new habits.", "A new job means new habits."),
    ],
  },
  {
    title: "Alors on…",
    explanation: [
      "Alors on… leaves the listener waiting for a verb. Alors introduces a consequence or resumes the conversation, and on is the subject. The last line of the passage supplies a verb: people go out.",
      "On can mean we, including the singer and listener, or people in general. Both readings fit a song about a shared way of escaping problems.",
    ],
    examples: [
      e("Alors on commence ?", "So one begins?", "So, shall we start?"),
      e("Il fait beau, alors on marche.", "It makes beautiful, so one walks.", "The weather's nice, so we walk."),
    ],
  },
  {
    title: "Te dit and qui te dit",
    explanation: [
      "Te dit normally means tells you or says to you. In the pattern qui dit X te dit Y, the te can address the listener directly: mentioning X also brings Y to your mind.",
      "The phrase qui te dit X can also be read as whoever tells you X. If te comes before the first verb, it may simply attach the listener to that first verb.",
      "Another possibility is an ethical dative: a conversational te that adds a sense of personal involvement without changing the basic facts. These readings overlap, and the compressed lyrics do not settle on only one.",
    ],
    examples: [
      e("Qui te dit ça ?", "Who to you says that?", "Who's telling you that?"),
      e("Ce mot me dit quelque chose.", "This word to me says something.", "That word rings a bell."),
      e("Je te dis merci.", "I to you say thank you.", "I'm saying thank you to you."),
    ],
  },
  {
    title: "Et lui dit…",
    explanation: [
      "Lui dit has two possible grammatical readings. Lui can be an indirect object before the verb, meaning says to him or says to her, with the subject left out. It can also be an emphatic subject, meaning he says.",
      "In the passage, the preceding person mentioned is the huissier. One reading is that the bailiff tells the debtor he is in serious trouble. Another is that the bailiff, or the debtor himself, is the one speaking or sitting in trouble. The line does not name the subject or the person who is assis, so neither reading is certain.",
      "In standard French, an emphatic subject is often reinforced: lui, il dit… The song's short, parallel lines allow this kind of omission.",
    ],
    examples: [
      e("Elle lui dit bonjour.", "She to him says hello.", "She says hello to him."),
      e("Lui dit toujours la vérité.", "He says always the truth.", "He, unlike the others, always tells the truth."),
      e("Je lui parle de mon travail.", "I to her speak of my work.", "I'm talking to her about my work."),
    ],
  },
  {
    title: "Être assis dans la merde",
    explanation: [
      "Être dans la merde is a vulgar expression meaning to be in serious trouble, often financial or personal. Adding assis paints a stronger picture: being stuck sitting in that trouble.",
      "Assis agrees with the person described: assise for a woman, assis or assises for a plural group. Neutral alternatives are être dans une situation difficile or avoir de gros problèmes.",
    ],
    examples: [
      e("Sans travail, il est dans la merde.", "Without work, he is in the shit.", "Without a job, he's in deep trouble."),
      e("Nous sommes dans une situation difficile.", "We are in a situation difficult.", "We're in a difficult situation."),
    ],
  },
  {
    title: "Dit toujours…",
    explanation: [
      "A line can begin with dit and leave out the repeated subject and the first half of the pattern. The reader carries over qui dit… from the preceding line.",
      "Toujours can describe permanence, as in a promise of forever, or something that keeps happening. In a list about love and divorce, it can suggest promising forever, while the next word introduces the possibility of separation.",
    ],
    examples: [
      e("Elle promet de rester pour toujours.", "She promises to stay for always.", "She promises to stay forever."),
      e("Il change toujours d'avis.", "He changes always of opinion.", "He's always changing his mind."),
    ],
  },
  {
    title: "Encore sourd… and de la veille",
    explanation: [
      "This kind of phrase has no conjugated verb. It describes a person's state and attaches to the surrounding context. Encore means the state continues.",
      "De la veille means from the previous day or night. Sourd de… can be understood as deafened by something, such as the noise of the night before, or still deaf from the previous day. The adjective is masculine singular, which presents a generic person or a male speaker.",
      "The fatigue and the alarm connect naturally here: the person wakes up still affected by the previous night.",
    ],
    examples: [
      e("Encore fatigué de la veille, Paul boit un café.", "Still tired from the day before, Paul drinks a coffee.", "Still tired from the day before, Paul has a coffee."),
      e("Je garde le pain de la veille.", "I keep the bread from the day before.", "I'm keeping yesterday's bread."),
    ],
  },
  {
    title: "Ne viennent pas seuls",
    explanation: [
      "The idea that problems do not come alone corresponds to the English saying that troubles never come singly, or it never rains but it pours. Car introduces this general observation as the reason for the preceding list.",
      "Seuls is masculine plural and agrees with problèmes.",
    ],
    examples: [
      e("Les ennuis ne viennent jamais seuls.", "The troubles do not come never alone.", "Troubles never come alone."),
      e("Je reste à la maison, car mes enfants sont malades.", "I stay at the house, for my children are ill.", "I'm staying home because my children are ill."),
    ],
  },
];
