import type { Deck, DeckItemKind } from "@/domain/decks/types";

type GermanEntry = readonly [id: string, german: string, english: string, kind: DeckItemKind, category?: string];

const ENTRIES: readonly GermanEntry[] = [
  // Greetings and introductions
  ["hello", "Guten Tag!", "Hello! (Good day!)", "phrase", "Greetings and introductions"],
  ["excuse-me", "Entschuldigen Sie.", "Excuse me. (formal)", "phrase", "Greetings and introductions"],
  ["how-are-you", "Wie geht es Ihnen?", "How are you? (formal)", "phrase", "Greetings and introductions"],
  ["very-well", "Sehr gut, danke. Und Ihnen?", "Very well, thanks. And you? (formal)", "phrase", "Greetings and introductions"],
  ["fine-too", "Auch gut, danke.", "Fine too, thanks.", "phrase", "Greetings and introductions"],
  ["my-name", "Ich heiße Mary.", "My name is Mary.", "phrase", "Greetings and introductions"],
  ["your-name", "Wie heißen Sie?", "What’s your name? (formal)", "phrase", "Greetings and introductions"],
  ["american-question", "Sind Sie Amerikanerin?", "Are you American? (formal, asking a woman)", "phrase", "Greetings and introductions"],
  ["american-answer", "Ja, ich bin Amerikanerin.", "Yes, I’m American. (said by a woman)", "phrase", "Greetings and introductions"],
  ["come-from", "Ich komme aus Amerika.", "I’m from America.", "phrase", "Greetings and introductions"],

  // Languages and pronouns
  ["english-question", "Verstehen Sie Englisch?", "Do you understand English? (formal)", "phrase", "Languages and pronouns"],
  ["no-english", "Nein, ich verstehe kein Englisch.", "No, I don’t understand any English.", "phrase", "Languages and pronouns"],
  ["some-german", "Ich verstehe ein bisschen Deutsch.", "I understand a little German.", "phrase", "Languages and pronouns"],
  ["speak-german", "Ich spreche nicht sehr gut Deutsch.", "I don’t speak German very well.", "phrase", "Languages and pronouns"],
  ["understand", "Ich verstehe.", "I understand.", "phrase", "Languages and pronouns"],
  ["you-formal", "Sie", "you (formal)", "word", "Languages and pronouns"],
  ["you-informal", "du", "you (informal singular)", "word", "Languages and pronouns"],
  ["him", "ihn", "him (direct object)", "word", "Languages and pronouns"],
  ["in", "in", "in", "word", "Languages and pronouns"],
  ["to-them", "ihnen", "to them (lowercase)", "word", "Languages and pronouns"],

  // Directions and knowing
  ["street", "die Straße", "the street", "word", "Places and directions"],
  ["square", "der Opernplatz", "Opera Square", "word", "Places and directions"],
  ["where-square", "Wo ist der Opernplatz?", "Where is Opera Square?", "phrase", "Places and directions"],
  ["over-there", "dort drüben", "over there", "phrase", "Places and directions"],
  ["here", "hier", "here", "word", "Places and directions"],
  ["square-over-there", "Der Opernplatz ist dort drüben.", "Opera Square is over there.", "phrase", "Places and directions"],
  ["dont-you-know", "Wissen Sie es nicht?", "Don’t you know? (formal)", "phrase", "Conversation basics"],
  ["i-know", "Ich weiß es.", "I know.", "phrase", "Conversation basics"],
  ["i-dont-know", "Ich weiß es nicht.", "I don’t know.", "phrase", "Conversation basics"],
  ["actually-i-know", "Doch, ich weiß es.", "Actually, I do know. (contradicting a negative)", "phrase", "Conversation basics"],

  // Food, drinks, and making plans
  ["something", "etwas", "something", "word", "Food and plans"],
  ["eat", "essen", "to eat", "word", "Food and plans"],
  ["drink", "trinken", "to drink", "word", "Food and plans"],
  ["i-would-like", "ich möchte", "I would like", "phrase", "Food and plans"],
  ["you-would-like", "Sie möchten", "you would like (formal)", "phrase", "Food and plans"],
  ["eat-later", "Ich möchte später etwas essen. Sie auch?", "I’d like to eat something later. You too? (formal)", "phrase", "Food and plans"],
  ["offer-drink", "Möchten Sie etwas trinken?", "Would you like something to drink? (formal)", "phrase", "Food and plans"],
  ["drink-only", "Nein, ich möchte nur etwas trinken.", "No, I’d only like something to drink.", "phrase", "Food and plans"],
  ["now-later", "Nicht jetzt, später.", "Not now, later.", "phrase", "Food and plans"],
  ["not-at-mine", "Ich auch. Aber nicht bei mir.", "Me too. But not at my place.", "phrase", "Food and plans"],

  // Short words for building replies
  ["and", "und", "and", "word", "Conversation basics"],
  ["also", "auch", "also / too", "word", "Conversation basics"],
  ["please", "bitte", "please", "word", "Conversation basics"],
  ["thanks", "danke", "thanks", "word", "Conversation basics"],
  ["good", "gut", "good / well", "word", "Conversation basics"],
  ["very-good", "sehr gut", "very good / very well", "phrase", "Conversation basics"],
  ["not", "nicht", "not", "word", "Conversation basics"],
  ["yes", "ja", "yes", "word", "Conversation basics"],
  ["no", "nein", "no", "word", "Conversation basics"],
  ["later", "später", "later", "word", "Conversation basics"],

  // Masculine counterparts to the introductions above
  ["american-question-masculine", "Sind Sie Amerikaner?", "Are you American? (formal, asking a man)", "phrase", "Greetings and introductions"],
  ["american-answer-masculine", "Ja, ich bin Amerikaner.", "Yes, I’m American. (said by a man)", "phrase", "Greetings and introductions"],
  ["john-introduction", "Ich heiße John und bin Amerikaner.", "My name is John, and I’m American.", "phrase", "Greetings and introductions"],
];

const LESSON_7: readonly GermanEntry[] = [
  ["at-my-place", "bei mir", "at my place", "phrase"],
  ["at-your-place", "bei dir", "at your place (informal)", "phrase"],
  ["at-cafe-berlin", "im Café Berlin", "in Café Berlin", "phrase"],
  ["im-contraction", "im", "in the (short for in dem)", "word"],
  ["i-am", "ich bin", "I am / I’m", "phrase"],
  ["not-british-masculine", "Ich bin kein Brite.", "I’m not British (said by a man).", "phrase"],
  ["not-british-feminine", "Ich bin keine Britin.", "I’m not British (said by a woman).", "phrase"],
  ["but-you-are-british", "Aber du bist Brite?", "But you’re British? (informal, asking a man)", "phrase"],
  ["would-like-to-eat-something", "Ich möchte etwas essen.", "I would like to eat something.", "phrase"],
  ["now", "jetzt", "now", "word"],
  ["offer-drink-informal", "Möchtest du etwas trinken?", "Would you like something to drink? (informal)", "phrase"],
  ["but-id-like-to-eat", "Aber ich möchte etwas essen.", "But I would like to eat something.", "phrase"],
  ["me-too", "Ich auch.", "Me too.", "phrase"],
  ["when", "wann", "when?", "word"],
  ["where-to-eat-informal", "Wo möchtest du essen?", "Where would you like to eat? (informal)", "phrase"],
  ["eat-here-informal", "Möchtest du hier essen?", "Would you like to eat here? (informal)", "phrase"],
  ["where", "wo", "where?", "word"],
  ["over-there-question", "Dort drüben?", "Over there?", "phrase"],
  ["market-square", "der Marktplatz", "the market square", "word"],
  ["at-market-square", "am Marktplatz", "at / by the market square", "phrase"],
  ["in-market-square", "auf dem Marktplatz", "in the market square itself", "phrase"],
  ["gladly", "gern / gerne", "gladly / with pleasure", "word"],
  ["in-the-restaurant", "im Restaurant", "in the restaurant", "phrase"],
  ["restaurant", "das Restaurant", "the restaurant", "word"],
  ["to-the-unicorn", "Zum Einhorn", "To the Unicorn (restaurant name)", "phrase"],
  ["what", "was", "what?", "word"],
  ["what-to-eat-informal", "Was möchtest du essen?", "What would you like to eat? (informal)", "phrase"],
  ["wine", "der Wein", "the wine", "word"],
  ["would-like-wine", "Ich möchte Wein trinken.", "I would like to drink wine.", "phrase"],
  ["mineral-water", "das Mineralwasser", "mineral water", "word"],
  ["water", "das Wasser", "water", "word"],
  ["beer", "das Bier", "beer", "word"],
  ["or", "oder", "or", "word"],
  ["mineral-water-or-wine", "Ich möchte Mineralwasser oder Wein.", "I would like mineral water or wine.", "phrase"],
  ["do-you-know-informal", "Weißt du es?", "Do you know? (informal)", "phrase"],
  ["where-is-the-restaurant", "Wo ist das Restaurant?", "Where is the restaurant?", "phrase"],
  ["is", "ist", "is (as in it is)", "word"],
  ["on-beethoven-street", "in der Beethovenstraße", "on Beethoven Street", "phrase"],
  ["restaurant-on-beethoven-street", "Das Restaurant ist in der Beethovenstraße.", "The restaurant is on Beethoven Street.", "phrase"],
  ["here-on-beethoven-street", "hier in der Beethovenstraße", "here on Beethoven Street", "phrase"],
  ["offer-wine-informal", "Möchtest du Wein trinken?", "Would you like to drink wine? (informal)", "phrase"],
  ["but-id-like-to-drink-now", "Aber ich möchte jetzt etwas trinken.", "But I would like to drink something now.", "phrase"],
  ["at-someones-place", "bei", "at (someone’s place)", "word"],
];

export const GERMAN_DECK: Deck = {
  id: "beginner-german",
  title: "German 1",
  shortTitle: "German",
  itemNoun: "words and phrases",
  description: "Practice greetings, introductions, directions, and making plans in German.",
  fields: [
    { id: "german", label: "German", speechLanguage: "de-DE" },
    { id: "english", label: "English", vocabularyVisibility: "hidden" },
  ],
  prompts: [
    { id: "english-to-german", from: "english", to: "german", label: "English → German", shortLabel: "E → G", question: "Say it in German" },
    { id: "german-to-english", from: "german", to: "english", label: "German → English", shortLabel: "G → E", question: "What does this mean?" },
  ],
  sectionSize: 10,
  items: [...ENTRIES, ...LESSON_7].map(([id, german, english, kind, category = "Lesson 7"]) => ({
    id,
    kind,
    category,
    fields: { german, english },
  })),
};

function germanLevel(level: number, description: string, entries: readonly GermanEntry[]): Deck {
  return {
    ...GERMAN_DECK,
    id: `german-${level}`,
    title: `German ${level}`,
    shortTitle: `German ${level}`,
    description,
    items: entries.map(([id, german, english, kind]) => ({
      id,
      kind,
      fields: { german, english },
    })),
  };
}

// Original practice cards inspired by themes in the Pimsleur reading booklets.
export const GERMAN_LATER_LEVELS: readonly Deck[] = [
  germanLevel(2, "Practice shopping, meeting friends, and talking about what you did.", [
    ["yesterday", "gestern", "yesterday", "word"],
    ["together", "zusammen", "together", "word"],
    ["shopping", "einkaufen", "to go shopping", "word"],
    ["saw-friends", "Gestern habe ich Freunde getroffen.", "I met up with friends yesterday.", "phrase"],
    ["bought-jacket", "Ich habe eine Jacke gekauft.", "I bought a jacket.", "phrase"],
    ["ate-together", "Wir haben zusammen gegessen.", "We ate together.", "phrase"],
  ]),
  germanLevel(3, "Practice airports, hotel stays, and pharmacy visits.", [
    ["airport", "der Flughafen", "the airport", "word"],
    ["pharmacy", "die Apotheke", "the pharmacy", "word"],
    ["suitcase", "der Koffer", "the suitcase", "word"],
    ["reserved-room", "Ich habe ein Zimmer reserviert.", "I reserved a room.", "phrase"],
    ["nearest-pharmacy", "Wo ist die nächste Apotheke?", "Where is the nearest pharmacy?", "phrase"],
    ["flight-delayed", "Mein Flug hat Verspätung.", "My flight is delayed.", "phrase"],
  ]),
  germanLevel(4, "Practice travel narration and changes to an itinerary.", [
    ["round-trip-tour", "die Rundreise", "the tour (returning to the starting point)", "word"],
    ["stopover", "der Zwischenstopp", "the stopover", "word"],
    ["detour", "der Umweg", "the detour", "word"],
    ["stayed-longer", "Wir sind länger geblieben als geplant.", "We stayed longer than planned.", "phrase"],
    ["unexpected-stop", "Unterwegs haben wir spontan angehalten.", "We made an unplanned stop along the way.", "phrase"],
    ["changed-plans", "Weil es regnete, änderten wir unsere Pläne.", "Because it was raining, we changed our plans.", "phrase"],
  ]),
  germanLevel(5, "Practice storytelling and vocabulary for historical fiction.", [
    ["knight", "der Ritter", "the knight", "word"],
    ["castle", "die Burg", "the castle (fortress)", "word"],
    ["messenger", "der Bote", "the messenger", "word"],
    ["delivered-message", "Der Bote überbrachte eine Nachricht.", "The messenger delivered a message.", "phrase"],
    ["returned-at-dawn", "Bei Sonnenaufgang kehrte der Ritter zurück.", "The knight returned at sunrise.", "phrase"],
    ["before-the-gate-closed", "Sie kamen an, bevor sich das Tor schloss.", "They arrived before the gate closed.", "phrase"],
  ]),
];
