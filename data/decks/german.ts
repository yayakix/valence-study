import type { Deck, DeckItemKind } from "@/domain/decks/types";

type GermanEntry = readonly [id: string, german: string, english: string, kind: DeckItemKind];

const ENTRIES: readonly GermanEntry[] = [
  // Greetings and introductions
  ["hello", "Guten Tag!", "Hello! (Good day!)", "phrase"],
  ["excuse-me", "Entschuldigen Sie.", "Excuse me. (formal)", "phrase"],
  ["how-are-you", "Wie geht es Ihnen?", "How are you? (formal)", "phrase"],
  ["very-well", "Sehr gut, danke. Und Ihnen?", "Very well, thanks. And you? (formal)", "phrase"],
  ["fine-too", "Auch gut, danke.", "Fine too, thanks.", "phrase"],
  ["my-name", "Ich heiße Mary.", "My name is Mary.", "phrase"],
  ["your-name", "Wie heißen Sie?", "What’s your name? (formal)", "phrase"],
  ["american-question", "Sind Sie Amerikanerin?", "Are you American? (formal, asking a woman)", "phrase"],
  ["american-answer", "Ja, ich bin Amerikanerin.", "Yes, I’m American. (said by a woman)", "phrase"],
  ["come-from", "Ich komme aus Amerika.", "I’m from America.", "phrase"],

  // Languages and pronouns
  ["english-question", "Verstehen Sie Englisch?", "Do you understand English? (formal)", "phrase"],
  ["no-english", "Nein, ich verstehe kein Englisch.", "No, I don’t understand any English.", "phrase"],
  ["some-german", "Ich verstehe ein bisschen Deutsch.", "I understand a little German.", "phrase"],
  ["speak-german", "Ich spreche nicht sehr gut Deutsch.", "I don’t speak German very well.", "phrase"],
  ["understand", "Ich verstehe.", "I understand.", "phrase"],
  ["you-formal", "Sie", "you (formal)", "word"],
  ["you-informal", "du", "you (informal singular)", "word"],
  ["him", "ihn", "him (direct object)", "word"],
  ["in", "in", "in", "word"],
  ["to-them", "ihnen", "to them (lowercase)", "word"],

  // Directions and knowing
  ["street", "die Straße", "the street", "word"],
  ["square", "der Opernplatz", "Opera Square", "word"],
  ["where-square", "Wo ist der Opernplatz?", "Where is Opera Square?", "phrase"],
  ["over-there", "dort drüben", "over there", "phrase"],
  ["here", "hier", "here", "word"],
  ["square-over-there", "Der Opernplatz ist dort drüben.", "Opera Square is over there.", "phrase"],
  ["dont-you-know", "Wissen Sie es nicht?", "Don’t you know? (formal)", "phrase"],
  ["i-know", "Ich weiß es.", "I know.", "phrase"],
  ["i-dont-know", "Ich weiß es nicht.", "I don’t know.", "phrase"],
  ["actually-i-know", "Doch, ich weiß es.", "Actually, I do know. (contradicting a negative)", "phrase"],

  // Food, drinks, and making plans
  ["something", "etwas", "something", "word"],
  ["eat", "essen", "to eat", "word"],
  ["drink", "trinken", "to drink", "word"],
  ["i-would-like", "ich möchte", "I would like", "phrase"],
  ["you-would-like", "Sie möchten", "you would like (formal)", "phrase"],
  ["eat-later", "Ich möchte später etwas essen. Sie auch?", "I’d like to eat something later. You too? (formal)", "phrase"],
  ["offer-drink", "Möchten Sie etwas trinken?", "Would you like something to drink? (formal)", "phrase"],
  ["drink-only", "Nein, ich möchte nur etwas trinken.", "No, I’d only like something to drink.", "phrase"],
  ["now-later", "Nicht jetzt, später.", "Not now, later.", "phrase"],
  ["not-at-mine", "Ich auch. Aber nicht bei mir.", "Me too. But not at my place.", "phrase"],

  // Short words for building replies
  ["and", "und", "and", "word"],
  ["also", "auch", "also / too", "word"],
  ["please", "bitte", "please", "word"],
  ["thanks", "danke", "thanks", "word"],
  ["good", "gut", "good / well", "word"],
  ["very-good", "sehr gut", "very good / very well", "phrase"],
  ["not", "nicht", "not", "word"],
  ["yes", "ja", "yes", "word"],
  ["no", "nein", "no", "word"],
  ["later", "später", "later", "word"],

  // Masculine counterparts to the introductions above
  ["american-question-masculine", "Sind Sie Amerikaner?", "Are you American? (formal, asking a man)", "phrase"],
  ["american-answer-masculine", "Ja, ich bin Amerikaner.", "Yes, I’m American. (said by a man)", "phrase"],
  ["john-introduction", "Ich heiße John und bin Amerikaner.", "My name is John, and I’m American.", "phrase"],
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
  items: ENTRIES.map(([id, german, english, kind]) => ({
    id,
    kind,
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
