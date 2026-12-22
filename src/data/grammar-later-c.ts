import type { GrammarTopic } from "./types";

export const laterGrammarTopicsC: GrammarTopic[] = [
  {
    id: "causative-faire",
    order: 31,
    level: "B1",
    title: "The causative with faire",
    week: 16,
    summary: "Faire plus an infinitive means to have something done, or to make someone do something.",
    sections: [
      {
        heading: "Have something done",
        body: "Je fais réparer la pompe means someone else repairs the pump, and I arrange it. The infinitive stays next to faire. Se faire plus an infinitive means to have something done to oneself.",
        examples: [
          { fr: "Je fais réparer la pompe.", en: "I am having the pump repaired." },
          { fr: "Elle fait travailler l'équipe.", en: "She makes the team work." },
          { fr: "Je me fais couper les cheveux.", en: "I am having my hair cut." },
        ],
        forms: [
          { form: "faire + infinitive", meaning: "to have something done", fr: "Je fais réparer la pompe.", en: "I am having the pump repaired." },
          { form: "faire + person + infinitive", meaning: "to make someone do", fr: "Elle fait travailler l'équipe.", en: "She makes the team work." },
          { form: "se faire", meaning: "to have something done to oneself", fr: "Je me fais couper les cheveux.", en: "I am having my hair cut." },
        ],
      },
      {
        heading: "Faire changes, the infinitive does not",
        body: "Only faire is conjugated. The second verb stays in the infinitive: elle fait réparer, nous faisons réparer.",
        examples: [
          { fr: "Nous faisons réparer la machine.", en: "We are having the machine repaired." },
          { fr: "Le technicien va réparer la pompe.", en: "The technician is going to repair the pump." },
        ],
        forms: [
          { form: "je fais", meaning: "I have something done", fr: "Je fais réparer la pompe.", en: "I am having the pump repaired." },
          { form: "nous faisons", meaning: "we have something done", fr: "Nous faisons réparer la machine.", en: "We are having the machine repaired." },
        ],
      },
    ],
    questions: [
      { prompt: "Je fais réparer la pompe means…", options: ["I repair the pump myself", "I am having the pump repaired", "The pump repairs me"], answer: 1 },
      { prompt: "Complete: Elle _____ travailler l'équipe.", options: ["fait", "fais", "font"], answer: 0 },
      { prompt: "After faire in this pattern, the second verb is…", options: ["a past participle", "an infinitive", "an imperative"], answer: 1 },
      { prompt: "Je me fais couper les cheveux means…", options: ["I cut hair for others", "I am having my hair cut", "I must cut the hair"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Je fais réparer la pompe », which word is the conjugated verb?",
        options: ["Je", "fais", "réparer"],
        answer: 1,
        explain: "Fais is the present of faire. Réparer stays in the infinitive.",
      },
      {
        prompt: "In « Je fais réparer la pompe », which word is the infinitive?",
        options: ["fais", "réparer", "pompe"],
        answer: 1,
        explain: "Réparer is the action that someone else does.",
      },
      {
        prompt: "In « Je me fais couper les cheveux », which word is the reflexive pronoun?",
        options: ["Je", "me", "fais"],
        answer: 1,
        explain: "Me belongs to se faire. The haircut is done to the speaker.",
      },
    ],
  },
  {
    id: "ce-qui-ce-que",
    order: 32,
    level: "B1",
    title: "Ce qui and ce que",
    week: 16,
    summary: "Ce qui is the subject of the second clause. Ce que is the object. Ce dont replaces de.",
    sections: [
      {
        heading: "What, without a named noun",
        body: "Use ce qui when the next word is the verb. Use ce que when the next words are a subject and a verb. Use ce dont when the verb needs de.",
        examples: [
          { fr: "Ce qui m'intéresse, c'est la suite.", en: "What interests me is the rest." },
          { fr: "Ce que je veux dire est simple.", en: "What I mean is simple." },
          { fr: "Ce dont j'ai besoin, c'est du temps.", en: "What I need is time." },
        ],
        forms: [
          { form: "ce qui", meaning: "what, as subject", fr: "Ce qui m'intéresse, c'est la suite.", en: "What interests me is the rest." },
          { form: "ce que", meaning: "what, as object", fr: "Ce que je veux dire est simple.", en: "What I mean is simple." },
          { form: "ce dont", meaning: "what, after de", fr: "Ce dont j'ai besoin, c'est du temps.", en: "What I need is time." },
        ],
      },
      {
        heading: "Compare with qui and que",
        body: "Qui and que follow a noun: le livre que je lis. Ce qui and ce que do not follow a named noun. They mean what.",
        examples: [
          { fr: "Voici ce que je propose.", en: "Here is what I suggest." },
          { fr: "Ce que je veux dire, c'est que le plan change.", en: "What I mean is that the plan is changing." },
        ],
        forms: [
          { form: "voici ce que", meaning: "here is what", fr: "Voici ce que je propose pour demain.", en: "Here is what I suggest for tomorrow." },
          { form: "ce que je veux dire", meaning: "what I mean", fr: "Ce que je veux dire, c'est que le plan change.", en: "What I mean is that the plan is changing." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: _____ m'intéresse, c'est la suite.", options: ["Ce qui", "Ce que", "Ce dont"], answer: 0 },
      { prompt: "Complete: _____ je veux dire est simple.", options: ["Ce qui", "Ce que", "Ce dont"], answer: 1 },
      { prompt: "Complete: _____ j'ai besoin, c'est du temps.", options: ["Ce qui", "Ce que", "Ce dont"], answer: 2 },
      { prompt: "Ce que is followed by…", options: ["a verb only", "a subject and a verb", "an infinitive only"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Ce que je veux dire », which word is the relative pronoun?",
        options: ["Ce", "que", "veux"],
        answer: 1,
        explain: "Que is the object pronoun. Je is the subject of veux.",
      },
      {
        prompt: "In « Ce qui m'intéresse, c'est la suite », which word is the subject of intéresse?",
        options: ["Ce qui", "m'", "suite"],
        answer: 0,
        explain: "Ce qui is the subject of intéresse. There is no separate noun before it.",
      },
      {
        prompt: "In « Ce dont j'ai besoin », which word replaces de?",
        options: ["Ce", "dont", "besoin"],
        answer: 1,
        explain: "Avoir besoin de becomes ce dont. Dont carries the de.",
      },
    ],
  },
  {
    id: "concession",
    order: 33,
    level: "B1",
    title: "Concession and contrast",
    week: 17,
    summary: "Pourtant, cependant, and quand même mark a contrast. Bien que plus the subjunctive means although.",
    sections: [
      {
        heading: "Contrast between two sentences",
        body: "Pourtant and cependant often start the second sentence. Quand même usually comes near the verb. Bien que joins two clauses and takes the subjunctive.",
        examples: [
          { fr: "Le prix est élevé. Pourtant, la chambre est bien.", en: "The price is high. Yet the room is good." },
          { fr: "Bien que ce soit difficile, je continue.", en: "Although it is difficult, I am continuing." },
          { fr: "Il est tard, mais je viens quand même.", en: "It is late, but I am coming anyway." },
        ],
        forms: [
          { form: "pourtant", meaning: "yet, however", fr: "Il pleut. Pourtant, nous sortons.", en: "It is raining. Yet we are going out." },
          { form: "cependant", meaning: "however", fr: "Le train est cher. Cependant, il est rapide.", en: "The train is expensive. However, it is fast." },
          { form: "quand même", meaning: "anyway, even so", fr: "Il est tard, mais je viens quand même.", en: "It is late, but I am coming anyway." },
          { form: "bien que", meaning: "although", fr: "Bien que ce soit difficile, je continue.", en: "Although it is difficult, I am continuing." },
        ],
      },
      {
        heading: "Bien que and the subjunctive",
        body: "After bien que, use the subjunctive: bien que ce soit, bien qu'il pleuve. Pourtant does not change the verb.",
        examples: [
          { fr: "Bien qu'il pleuve, nous sortons.", en: "Although it is raining, we are going out." },
          { fr: "Il pleut. Pourtant, nous sortons.", en: "It is raining. Yet we are going out." },
        ],
        forms: [
          { form: "soit", meaning: "be, subjunctive after bien que", fr: "Bien que ce soit difficile, je continue.", en: "Although it is difficult, I am continuing." },
          { form: "pleuve", meaning: "rain, subjunctive after bien que", fr: "Bien qu'il pleuve, nous sortons.", en: "Although it is raining, we are going out." },
        ],
      },
    ],
    questions: [
      { prompt: "Yet, however, at the start of a second sentence is often…", options: ["pourtant", "parce que", "depuis"], answer: 0 },
      { prompt: "Complete: Bien que ce _____ difficile, je continue.", options: ["est", "soit", "être"], answer: 1 },
      { prompt: "Quand même means…", options: ["because", "anyway", "never"], answer: 1 },
      { prompt: "Cependant means…", options: ["however", "because", "until"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Bien que ce soit difficile », which word is the subjunctive verb?",
        options: ["Bien", "ce", "soit"],
        answer: 2,
        explain: "Soit is the subjunctive of être after bien que.",
      },
      {
        prompt: "In « Il pleut. Pourtant, nous sortons », which word marks the contrast?",
        options: ["pleut", "Pourtant", "sortons"],
        answer: 1,
        explain: "Pourtant means yet. It introduces the second sentence.",
      },
      {
        prompt: "In « Il est tard, mais je viens quand même », which words mean anyway?",
        options: ["mais", "je viens", "quand même"],
        answer: 2,
        explain: "Quand même means anyway or even so.",
      },
    ],
  },
  {
    id: "argument",
    order: 34,
    level: "B1",
    title: "Building an argument",
    week: 17,
    summary: "Order an explanation with d'abord, ensuite, and enfin. Give a cause with parce que, and a result with donc.",
    sections: [
      {
        heading: "Order and result",
        body: "D'abord opens the first point. Ensuite adds the next point. Enfin closes the list. Donc introduces a result. Parce que introduces a cause.",
        examples: [
          { fr: "D'abord, le prix est trop élevé. Ensuite, le délai est trop court.", en: "First, the price is too high. Next, the deadline is too short." },
          { fr: "Le train est annulé, donc je prends le bus.", en: "The train is cancelled, so I am taking the bus." },
        ],
        forms: [
          { form: "d'abord", meaning: "first", fr: "D'abord, lisez la question.", en: "First, read the question." },
          { form: "ensuite", meaning: "next", fr: "Ensuite, vérifiez le verbe.", en: "Next, check the verb." },
          { form: "enfin", meaning: "finally", fr: "Enfin, relisez la phrase.", en: "Finally, reread the sentence." },
          { form: "donc", meaning: "so, therefore", fr: "Le train est annulé, donc je prends le bus.", en: "The train is cancelled, so I am taking the bus." },
        ],
      },
      {
        heading: "Cause and result are different",
        body: "Parce que answers why. Donc answers what follows. Do not use donc where you mean because.",
        examples: [
          { fr: "Je reste parce que je suis fatigué.", en: "I am staying because I am tired." },
          { fr: "Je suis fatigué, donc je reste.", en: "I am tired, so I am staying." },
        ],
        forms: [
          { form: "parce que", meaning: "because", fr: "Je reste parce que je suis fatigué.", en: "I am staying because I am tired." },
          { form: "donc", meaning: "so", fr: "Je suis fatigué, donc je reste.", en: "I am tired, so I am staying." },
        ],
      },
    ],
    questions: [
      { prompt: "First, in an ordered explanation, is often…", options: ["d'abord", "donc", "pourtant"], answer: 0 },
      { prompt: "Donc introduces…", options: ["a cause", "a result", "a place"], answer: 1 },
      { prompt: "Complete: Le train est annulé, _____ je prends le bus.", options: ["donc", "parce que de", "depuis"], answer: 0 },
      { prompt: "Enfin means…", options: ["first", "next", "finally"], answer: 2 },
    ],
    partQuestions: [
      {
        prompt: "In « Le train est annulé, donc je prends le bus », which word is the connector?",
        options: ["train", "donc", "bus"],
        answer: 1,
        explain: "Donc links the cancellation to the result.",
      },
      {
        prompt: "In « D'abord, lisez la question », which word means first?",
        options: ["D'abord", "lisez", "question"],
        answer: 0,
        explain: "D'abord opens the first step.",
      },
      {
        prompt: "In « Ensuite, vérifiez le verbe », which word is the imperative?",
        options: ["Ensuite", "vérifiez", "verbe"],
        answer: 1,
        explain: "Vérifiez is the vous imperative. Ensuite means next.",
      },
    ],
  },
  {
    id: "prices-payment",
    order: 35,
    level: "B1",
    title: "Prices and payment",
    week: 18,
    summary: "Ask the price with combien, and say how you pay with par carte or en espèces. A refund is un remboursement.",
    sections: [
      {
        heading: "Asking and paying",
        body: "Combien ça coûte and combien ça fait both ask for a price. Par carte means by card. En espèces means in cash. Je voudrais softens the request.",
        examples: [
          { fr: "Combien ça coûte ?", en: "How much does it cost?" },
          { fr: "Je paie par carte.", en: "I am paying by card." },
          { fr: "Je voudrais un remboursement.", en: "I would like a refund." },
        ],
        forms: [
          { form: "combien", meaning: "how much", fr: "Combien ça coûte ?", en: "How much does it cost?" },
          { form: "par carte", meaning: "by card", fr: "Je paie par carte.", en: "I am paying by card." },
          { form: "en espèces", meaning: "in cash", fr: "Je paie en espèces.", en: "I am paying in cash." },
          { form: "un remboursement", meaning: "a refund", fr: "Je voudrais un remboursement.", en: "I would like a refund." },
        ],
      },
      {
        heading: "A price in a sentence",
        body: "Coûter takes the amount after the verb: ce billet coûte vingt euros. Ça fait vingt euros is the amount it comes to.",
        examples: [
          { fr: "Ce billet coûte vingt euros.", en: "This ticket costs twenty euros." },
          { fr: "Combien ça fait ?", en: "How much does that come to?" },
        ],
        forms: [
          { form: "coûte", meaning: "costs", fr: "Ce billet coûte vingt euros.", en: "This ticket costs twenty euros." },
          { form: "ça fait", meaning: "that comes to", fr: "Ça fait vingt euros.", en: "That comes to twenty euros." },
        ],
      },
    ],
    questions: [
      { prompt: "How much does it cost?", options: ["Combien ça coûte ?", "Comment ça coûte ?", "Où ça coûte ?"], answer: 0 },
      { prompt: "By card is…", options: ["en carte", "par carte", "à carte"], answer: 1 },
      { prompt: "In cash is…", options: ["par espèces", "en espèces", "à espèces"], answer: 1 },
      { prompt: "A refund is…", options: ["un remboursement", "un retard", "une monnaie de train"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Je voudrais un remboursement », which word is the conjugated verb?",
        options: ["Je", "voudrais", "remboursement"],
        answer: 1,
        explain: "Voudrais is the conditional of vouloir. It softens the request.",
      },
      {
        prompt: "In « Je paie par carte », which words mean by card?",
        options: ["Je paie", "par carte", "Je"],
        answer: 1,
        explain: "Par carte means by card.",
      },
      {
        prompt: "In « Ce billet coûte vingt euros », which word is the verb?",
        options: ["billet", "coûte", "euros"],
        answer: 1,
        explain: "Coûte is the present of coûter.",
      },
    ],
  },
  {
    id: "quantity",
    order: 36,
    level: "B1",
    title: "Quantity and approximation",
    week: 18,
    summary: "Use un peu de, beaucoup de, assez de, and trop de. After these expressions, French uses de, not du or des.",
    sections: [
      {
        heading: "De after a quantity",
        body: "Say un peu de pain, not un peu du pain. Beaucoup de monde, assez de temps, and trop de sel follow the same rule. Environ means about, roughly.",
        examples: [
          { fr: "Je voudrais un peu de pain.", en: "I would like a little bread." },
          { fr: "Il y a trop de sel.", en: "There is too much salt." },
          { fr: "Il y a beaucoup de monde.", en: "There are a lot of people." },
        ],
        forms: [
          { form: "un peu de", meaning: "a little", fr: "Je voudrais un peu de pain.", en: "I would like a little bread." },
          { form: "beaucoup de", meaning: "a lot of", fr: "Il y a beaucoup de monde.", en: "There are a lot of people." },
          { form: "assez de", meaning: "enough", fr: "J'ai assez de temps.", en: "I have enough time." },
          { form: "trop de", meaning: "too much, too many", fr: "Il y a trop de sel.", en: "There is too much salt." },
        ],
      },
      {
        heading: "Enough, and about",
        body: "Assez de means enough. Environ comes before a number: environ vingt minutes.",
        examples: [
          { fr: "J'ai assez de temps.", en: "I have enough time." },
          { fr: "Le trajet dure environ vingt minutes.", en: "The journey takes about twenty minutes." },
        ],
        forms: [
          { form: "assez de temps", meaning: "enough time", fr: "J'ai assez de temps pour finir.", en: "I have enough time to finish." },
          { form: "environ", meaning: "about", fr: "Le trajet dure environ vingt minutes.", en: "The journey takes about twenty minutes." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Je voudrais un peu _____ pain.", options: ["de", "du", "des"], answer: 0 },
      { prompt: "Too much salt is…", options: ["trop de sel", "trop du sel", "très sel"], answer: 0 },
      { prompt: "Enough time is…", options: ["assez de temps", "assez du temps", "assez temps de"], answer: 0 },
      { prompt: "Beaucoup de monde means…", options: ["a few people", "a lot of people", "no people"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Il y a trop de sel », which word marks the quantity?",
        options: ["Il", "trop", "sel"],
        answer: 1,
        explain: "Trop means too much. De follows it before the noun.",
      },
      {
        prompt: "In « Je voudrais un peu de pain », which word is the preposition after the quantity?",
        options: ["peu", "de", "pain"],
        answer: 1,
        explain: "After un peu, French uses de before the noun.",
      },
      {
        prompt: "In « J'ai assez de temps », which word means enough?",
        options: ["ai", "assez", "temps"],
        answer: 1,
        explain: "Assez means enough. De comes before temps.",
      },
    ],
  },
  {
    id: "instructions",
    order: 37,
    level: "B1",
    title: "Instructions and safety",
    week: 19,
    summary: "Workshop instructions use the imperative. A prohibition uses ne … pas, and a warning can use il faut.",
    sections: [
      {
        heading: "Do this, and do not do this",
        body: "Coupez, vérifiez, and portez are vous imperatives. N'ouvrez pas is the negative imperative. Il faut plus an infinitive states a necessity without naming one person.",
        examples: [
          { fr: "Coupez le courant.", en: "Switch off the power." },
          { fr: "N'ouvrez pas la porte.", en: "Do not open the door." },
          { fr: "Il faut porter un casque.", en: "You must wear a helmet." },
        ],
        forms: [
          { form: "imperative", meaning: "do this", fr: "Coupez le courant.", en: "Switch off the power." },
          { form: "negative imperative", meaning: "do not do this", fr: "N'ouvrez pas la porte.", en: "Do not open the door." },
          { form: "il faut", meaning: "it is necessary", fr: "Il faut porter un casque.", en: "You must wear a helmet." },
          { form: "passive instruction", meaning: "something is done", fr: "La pièce est contrôlée avant la livraison.", en: "The part is checked before delivery." },
        ],
      },
      {
        heading: "A warning on the machine",
        body: "Le voyant est rouge means the indicator light is red. The instruction can follow: n'ouvrez pas la porte.",
        examples: [
          { fr: "N'ouvrez pas la porte, le voyant est rouge.", en: "Do not open the door, the light is red." },
          { fr: "Avant de démarrer, vérifiez le niveau d'huile.", en: "Before starting, check the oil level." },
        ],
        forms: [
          { form: "le voyant est rouge", meaning: "the light is red", fr: "Le voyant est rouge.", en: "The light is red." },
          { form: "vérifiez", meaning: "check", fr: "Vérifiez le niveau d'huile.", en: "Check the oil level." },
        ],
      },
    ],
    questions: [
      { prompt: "Switch off the power, as a vous instruction:", options: ["Coupez le courant.", "Vous coupez le courant.", "Couper le courant vous."], answer: 0 },
      { prompt: "Do not open the door:", options: ["N'ouvrez pas la porte.", "Ne ouvrez la porte pas.", "Ouvrez ne pas la porte."], answer: 0 },
      { prompt: "Il faut porter un casque means…", options: ["The helmet is optional", "You must wear a helmet", "The helmet is broken"], answer: 1 },
      { prompt: "An imperative usually…", options: ["names the subject", "leaves out the subject pronoun", "uses a past participle"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « Coupez le courant », which word is the imperative verb?",
        options: ["Coupez", "le", "courant"],
        answer: 0,
        explain: "Coupez is the vous imperative of couper.",
      },
      {
        prompt: "In « Il faut porter un casque », which word is the infinitive?",
        options: ["faut", "porter", "casque"],
        answer: 1,
        explain: "After il faut, the next verb is an infinitive: porter.",
      },
      {
        prompt: "In « N'ouvrez pas la porte », which words make the instruction negative?",
        options: ["N' … pas", "la porte", "ouvrez only"],
        answer: 0,
        explain: "N' and pas surround the verb and make the instruction negative.",
      },
    ],
  },
  {
    id: "technical-passive",
    order: 38,
    level: "B1",
    title: "The passive in technical French",
    week: 19,
    summary: "Technical French often uses the passive because the part matters more than the person doing the work.",
    sections: [
      {
        heading: "The part as subject",
        body: "La pièce est mesurée puts the part first. The participle agrees: la pièce est mesurée, les pièces sont contrôlées. A past passive uses a été: la machine a été réparée.",
        examples: [
          { fr: "La pièce est mesurée avant l'assemblage.", en: "The part is measured before assembly." },
          { fr: "Les pièces sont contrôlées chaque matin.", en: "The parts are checked every morning." },
          { fr: "La machine a été réparée hier.", en: "The machine was repaired yesterday." },
        ],
        forms: [
          { form: "est mesurée", meaning: "is measured", fr: "La pièce est mesurée avant l'assemblage.", en: "The part is measured before assembly." },
          { form: "sont contrôlées", meaning: "are checked", fr: "Les pièces sont contrôlées chaque matin.", en: "The parts are checked every morning." },
          { form: "a été réparée", meaning: "was repaired", fr: "La machine a été réparée hier.", en: "The machine was repaired yesterday." },
          { form: "doit être", meaning: "must be", fr: "La vis doit être serrée.", en: "The screw must be tightened." },
        ],
      },
      {
        heading: "Must be done",
        body: "Doit être plus a participle means must be done. The participle still agrees with the subject.",
        examples: [
          { fr: "La vis doit être serrée.", en: "The screw must be tightened." },
          { fr: "La pompe a été réparée hier.", en: "The pump was repaired yesterday." },
        ],
        forms: [
          { form: "doit être serrée", meaning: "must be tightened", fr: "La vis doit être serrée.", en: "The screw must be tightened." },
          { form: "a été réparée", meaning: "was repaired, feminine", fr: "La pompe a été réparée hier.", en: "The pump was repaired yesterday." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: La pièce _____ mesurée.", options: ["est", "a", "sont"], answer: 0 },
      { prompt: "Complete: Les pièces _____ contrôlées.", options: ["est", "sont", "a"], answer: 1 },
      { prompt: "Complete: La machine _____ réparée hier.", options: ["a été", "est été", "a"], answer: 0 },
      { prompt: "La vis doit être serrée means…", options: ["The screw tightened the door", "The screw must be tightened", "The screw is loose on purpose"], answer: 1 },
    ],
    partQuestions: [
      {
        prompt: "In « La pièce est mesurée », which word is the past participle?",
        options: ["pièce", "est", "mesurée"],
        answer: 2,
        explain: "Mesurée is the participle. It agrees with la pièce.",
      },
      {
        prompt: "In « La machine a été réparée hier », which word is the participle of the main verb?",
        options: ["été", "réparée", "hier"],
        answer: 1,
        explain: "Réparée is the participle of réparer. Été is the participle of être.",
      },
      {
        prompt: "In « Les pièces sont contrôlées », which word shows the plural?",
        options: ["pièces", "sont", "both pièces and the ending of contrôlées"],
        answer: 2,
        explain: "Pièces is plural, sont is plural, and contrôlées agrees with the plural feminine subject.",
      },
    ],
  },
  {
    id: "tense-review",
    order: 39,
    level: "B1",
    title: "Review of the main tenses",
    week: 20,
    summary: "Choose the tense from the time of the action: present, passé composé, imparfait, future, conditional, or plus-que-parfait.",
    sections: [
      {
        heading: "One phrase, several times",
        body: "Je vais au travail is the present. Hier, je suis allé au travail is a finished past. J'allais au travail is a past habit. Demain, j'irai is the future. J'irais is the conditional. Le train était déjà parti is an earlier past.",
        examples: [
          { fr: "Je vais au travail.", en: "I go to work." },
          { fr: "Hier, je suis allé au travail.", en: "Yesterday I went to work." },
          { fr: "Demain, j'irai au travail.", en: "Tomorrow I will go to work." },
        ],
        forms: [
          { form: "present", meaning: "now, or a habit", fr: "Je vais au travail.", en: "I go to work." },
          { form: "passé composé", meaning: "a finished past action", fr: "Hier, je suis allé au travail.", en: "Yesterday I went to work." },
          { form: "imparfait", meaning: "a past habit or description", fr: "J'allais au travail en bus.", en: "I used to go to work by bus." },
          { form: "futur simple", meaning: "a future fact", fr: "Demain, j'irai au travail.", en: "Tomorrow I will go to work." },
          { form: "conditionnel", meaning: "would", fr: "J'irais au travail à pied.", en: "I would go to work on foot." },
          { form: "plus-que-parfait", meaning: "earlier past", fr: "Le train était déjà parti.", en: "The train had already left." },
        ],
      },
      {
        heading: "The time word is a clue",
        body: "Hier often points to the passé composé. Demain often points to the future. Déjà, with a past, often points to the plus-que-parfait. Il faut que points to the subjunctive.",
        examples: [
          { fr: "J'irais au travail.", en: "I would go to work." },
          { fr: "Il faut que j'aille au travail.", en: "I have to go to work." },
        ],
        forms: [
          { form: "hier", meaning: "yesterday, often passé composé", fr: "Hier, je suis allé au travail.", en: "Yesterday I went to work." },
          { form: "demain", meaning: "tomorrow, often future", fr: "Demain, j'irai au travail.", en: "Tomorrow I will go to work." },
          { form: "il faut que", meaning: "necessity, often subjunctive", fr: "Il faut que j'aille au travail.", en: "I have to go to work." },
        ],
      },
    ],
    questions: [
      { prompt: "Complete: Demain, j'_____ au travail.", options: ["irai", "vais allé", "allais"], answer: 0 },
      { prompt: "Complete: Hier, je _____ allé au travail.", options: ["suis", "serai", "irai"], answer: 0 },
      { prompt: "J'irais au travail is…", options: ["present", "conditional", "imperative"], answer: 1 },
      { prompt: "Le train était déjà parti is…", options: ["plus-que-parfait", "futur proche", "imperative"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Demain, j'irai au travail », which word is the future verb?",
        options: ["Demain", "j'", "irai"],
        answer: 2,
        explain: "Irai is the futur simple of aller.",
      },
      {
        prompt: "In « Hier, je suis allé au travail », which word is the past participle?",
        options: ["suis", "allé", "travail"],
        answer: 1,
        explain: "Allé is the past participle. Suis is the helping verb, because aller uses être.",
      },
      {
        prompt: "In « Le train était déjà parti », which word is the past participle?",
        options: ["était", "déjà", "parti"],
        answer: 2,
        explain: "Parti is the participle. Était is the imparfait of être, so the tense is the plus-que-parfait.",
      },
    ],
  },
  {
    id: "sentence-building",
    order: 40,
    level: "B1",
    title: "Building a clear sentence",
    week: 20,
    summary: "A clear sentence has a subject, a conjugated verb, and often an object. A connector can add a second clause.",
    sections: [
      {
        heading: "The parts",
        body: "Je vérifie la mesure has a subject, je, a conjugated verb, vérifie, and an object, la mesure. Parce que can add a second clause with its own subject and verb.",
        examples: [
          { fr: "Je vérifie la mesure.", en: "I check the measurement." },
          { fr: "Je vérifie la mesure parce que le chiffre semble faux.", en: "I check the measurement because the figure seems wrong." },
        ],
        forms: [
          { form: "subject", meaning: "who or what", fr: "Je vérifie la mesure.", en: "I check the measurement." },
          { form: "conjugated verb", meaning: "the form that agrees", fr: "Elle vérifie la mesure.", en: "She checks the measurement." },
          { form: "object", meaning: "what receives the action", fr: "Je vérifie la mesure.", en: "I check the measurement." },
          { form: "connector", meaning: "the link to a second clause", fr: "Je vérifie, parce que le chiffre semble faux.", en: "I check, because the figure seems wrong." },
        ],
      },
      {
        heading: "Change one part",
        body: "Keep the sentence clear by changing one part at a time: the subject, the tense, the object, or the negation. Then read the whole sentence again.",
        examples: [
          { fr: "Elle vérifie la mesure.", en: "She checks the measurement." },
          { fr: "Je ne vérifie pas la mesure.", en: "I do not check the measurement." },
        ],
        forms: [
          { form: "subject change", meaning: "je becomes elle", fr: "Elle vérifie la mesure.", en: "She checks the measurement." },
          { form: "negation", meaning: "ne … pas around the verb", fr: "Je ne vérifie pas la mesure.", en: "I do not check the measurement." },
        ],
      },
    ],
    questions: [
      { prompt: "In « Je vérifie la mesure », the subject is…", options: ["Je", "vérifie", "mesure"], answer: 0 },
      { prompt: "In « Je vérifie la mesure », the conjugated verb is…", options: ["Je", "vérifie", "la"], answer: 1 },
      { prompt: "In « Je vérifie la mesure », the object is…", options: ["Je", "vérifie", "mesure"], answer: 2 },
      { prompt: "Parce que introduces…", options: ["a second clause of cause", "only a noun", "an imperative"], answer: 0 },
    ],
    partQuestions: [
      {
        prompt: "In « Je vérifie la mesure », which word is the conjugated verb?",
        options: ["Je", "vérifie", "mesure"],
        answer: 1,
        explain: "Vérifie changes with the subject: je vérifie, elle vérifie.",
      },
      {
        prompt: "In « Je vérifie la mesure parce que le chiffre semble faux », which words are the connector?",
        options: ["Je vérifie", "parce que", "semble faux"],
        answer: 1,
        explain: "Parce que joins the two clauses.",
      },
      {
        prompt: "In « Je ne vérifie pas la mesure », which word is the subject?",
        options: ["Je", "ne", "vérifie"],
        answer: 0,
        explain: "Je is still the subject. Ne and pas make the verb negative.",
      },
    ],
  },
];
