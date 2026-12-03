import type { Deck, DeckItemKind } from "@/domain/decks/types";

const ENTRIES: readonly [id: string, german: string, english: string, kind: DeckItemKind][] = [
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
  title: "Beginner German",
  shortTitle: "German",
  itemNoun: "words and phrases",
  description: "Practice greetings, introductions, directions, and making plans in German.",
  fields: [
    { id: "number", label: "#" },
    { id: "german", label: "German" },
    { id: "english", label: "English" },
  ],
  prompts: [
    { id: "english-to-german", from: "english", to: "german", label: "English → German", question: "Say it in German" },
    { id: "german-to-english", from: "german", to: "english", label: "German → English", question: "What does this mean?" },
  ],
  sectionLabelField: "number",
  sectionSize: 10,
  reorderable: true,
  items: ENTRIES.map(([id, german, english, kind], index) => ({
    id,
    kind,
    fields: { number: String(index + 1), german, english },
  })),
};
