import type { Deck, DeckItemKind } from "@/domain/decks/types";

type SwedishEntry = readonly [id: string, swedish: string, english: string, kind: DeckItemKind];

const LANGUAGES: readonly SwedishEntry[] = [
  ["excuse-me", "Ursäkta.", "Excuse me.", "word"],
  ["understand-english", "Förstår du engelska?", "Do you understand English?", "phrase"],
  ["dont-understand", "Jag förstår inte.", "I don’t understand.", "phrase"],
  ["understand-some-swedish", "Jag förstår lite svenska.", "I understand a little Swedish.", "phrase"],
  ["are-you-american", "Är du amerikan?", "Are you American?", "phrase"],
  ["im-not-american", "Jag är inte amerikan.", "I’m not American.", "phrase"],
  ["english", "engelska", "English (the language)", "word"],
  ["swedish", "svenska", "Swedish (the language)", "word"],
  ["a-little", "lite", "a little", "word"],
  ["not", "inte", "not", "word"],
  ["i", "jag", "I", "word"],
  ["you", "du", "you (singular)", "word"],
  ["yes", "ja", "yes", "word"],
  ["no", "nej", "no", "word"],
  ["understand-now", "Nu förstår jag.", "Now I understand.", "phrase"],
];

const GREETINGS: readonly SwedishEntry[] = [
  ["hello", "Hej!", "Hi!", "word"],
  ["goodbye", "Hej då!", "Goodbye!", "phrase"],
  ["thanks", "Tack!", "Thanks!", "word"],
  ["how-is-it", "Hur är det?", "How’s it going?", "phrase"],
  ["fine-thanks", "Bara bra, tack.", "Just fine, thanks.", "phrase"],
  ["and-you", "Och du då?", "And you?", "phrase"],
  ["im-good-too", "Det är bra med mig också.", "I’m doing well too.", "phrase"],
  ["thanks-for-today", "Tack för idag!", "Thanks for today!", "phrase"],
  ["good-morning", "God morgon!", "Good morning!", "phrase"],
  ["good-evening", "God kväll!", "Good evening!", "phrase"],
  ["good-night", "God natt!", "Good night!", "phrase"],
  ["see-you", "Vi ses!", "See you!", "phrase"],
  ["have-a-nice-day", "Ha en bra dag!", "Have a nice day!", "phrase"],
  ["welcome", "Välkommen!", "Welcome! (to one person)", "word"],
  ["youre-welcome", "Varsågod!", "You’re welcome! (to one person)", "word"],
];

const CLARIFICATION: readonly SwedishEntry[] = [
  ["speak-swedish", "Talar du svenska?", "Do you speak Swedish?", "phrase"],
  ["speak-a-little", "Jag talar lite svenska.", "I speak a little Swedish.", "phrase"],
  ["say-it-again", "Kan du säga det igen?", "Can you say that again?", "phrase"],
  ["speak-slower", "Kan du prata långsammare?", "Can you speak more slowly?", "phrase"],
  ["what-does-it-mean", "Vad betyder det?", "What does that mean?", "phrase"],
  ["how-do-you-say", "Hur säger man det på svenska?", "How do you say that in Swedish?", "phrase"],
  ["how-do-you-spell", "Hur stavar man det?", "How do you spell that?", "phrase"],
  ["i-dont-know", "Jag vet inte.", "I don’t know.", "phrase"],
  ["could-you-help", "Kan du hjälpa mig?", "Can you help me?", "phrase"],
  ["thank-you-very-much", "Tack så mycket!", "Thank you very much!", "phrase"],
];

const INTRODUCTIONS: readonly SwedishEntry[] = [
  ["whats-your-name", "Vad heter du?", "What’s your name?", "phrase"],
  ["my-name-is", "Jag heter Alex.", "My name is Alex.", "phrase"],
  ["nice-to-meet-you", "Trevligt att träffas!", "Nice to meet you!", "phrase"],
  ["where-are-you-from", "Varifrån kommer du?", "Where are you from?", "phrase"],
  ["from-the-us", "Jag kommer från USA.", "I’m from the United States.", "phrase"],
  ["where-do-you-live", "Var bor du?", "Where do you live?", "phrase"],
  ["i-live-in", "Jag bor i Stockholm.", "I live in Stockholm.", "phrase"],
  ["im-learning-swedish", "Jag lär mig svenska.", "I’m learning Swedish.", "phrase"],
  ["sweden", "Sverige", "Sweden", "word"],
  ["friend", "en vän", "a friend", "word"],
  ["family", "en familj", "a family", "word"],
  ["we", "vi", "we", "word"],
  ["they", "de", "they", "word"],
  ["my-friend", "Det här är min vän.", "This is my friend.", "phrase"],
  ["how-old", "Hur gammal är du?", "How old are you?", "phrase"],
];

const FOOD: readonly SwedishEntry[] = [
  ["water", "vatten", "water", "word"],
  ["coffee", "kaffe", "coffee", "word"],
  ["tea", "te", "tea", "word"],
  ["milk", "mjölk", "milk", "word"],
  ["bread", "bröd", "bread", "word"],
  ["sandwich", "en smörgås", "a sandwich", "word"],
  ["apple", "ett äpple", "an apple", "word"],
  ["breakfast", "frukost", "breakfast", "word"],
  ["lunch", "lunch", "lunch", "word"],
  ["dinner", "middag", "dinner", "word"],
  ["hungry", "Jag är hungrig.", "I’m hungry.", "phrase"],
  ["coffee-please", "En kopp kaffe, tack.", "A cup of coffee, please.", "phrase"],
  ["water-please", "Kan jag få ett glas vatten?", "Can I have a glass of water?", "phrase"],
  ["how-much", "Vad kostar det?", "How much does it cost?", "phrase"],
  ["check-please", "Kan vi få notan, tack?", "Can we have the check, please?", "phrase"],
];

const DIRECTIONS: readonly SwedishEntry[] = [
  ["here", "här", "here", "word"],
  ["there", "där", "there", "word"],
  ["left", "vänster", "left (direction)", "word"],
  ["right", "höger", "right (direction)", "word"],
  ["straight-ahead", "rakt fram", "straight ahead", "phrase"],
  ["train", "ett tåg", "a train", "word"],
  ["bus", "en buss", "a bus", "word"],
  ["ticket", "en biljett", "a ticket", "word"],
  ["station", "en station", "a station", "word"],
  ["restroom", "en toalett", "a restroom / toilet", "word"],
  ["where-restroom", "Var ligger toaletten?", "Where is the restroom?", "phrase"],
  ["where-station", "Var ligger stationen?", "Where is the station?", "phrase"],
  ["where-bus-stop", "Var ligger busshållplatsen?", "Where is the bus stop?", "phrase"],
  ["turn-left", "Sväng till vänster.", "Turn left.", "phrase"],
  ["ticket-stockholm", "En biljett till Stockholm, tack.", "One ticket to Stockholm, please.", "phrase"],
];

const NUMBERS_AND_TIME: readonly SwedishEntry[] = [
  ["number-1", "ett", "one (when counting)", "word"],
  ["number-2", "två", "two", "word"],
  ["number-3", "tre", "three", "word"],
  ["number-4", "fyra", "four", "word"],
  ["number-5", "fem", "five", "word"],
  ["number-6", "sex", "six", "word"],
  ["number-7", "sju", "seven", "word"],
  ["number-8", "åtta", "eight", "word"],
  ["number-9", "nio", "nine", "word"],
  ["number-10", "tio", "ten", "word"],
  ["today", "idag", "today", "word"],
  ["tomorrow", "i morgon", "tomorrow", "word"],
  ["yesterday", "igår", "yesterday", "word"],
  ["what-time", "Vad är klockan?", "What time is it?", "phrase"],
  ["three-oclock", "Klockan är tre.", "It’s three o’clock.", "phrase"],
];

export const SWEDISH_DECK: Deck = {
  id: "beginner-swedish",
  title: "Swedish 1",
  shortTitle: "Swedish",
  itemNoun: "words and phrases",
  description: "Practice everyday Swedish greetings, introductions, ordering food, directions, numbers, and time.",
  fields: [
    { id: "swedish", label: "Swedish", speechLanguage: "sv-SE" },
    { id: "english", label: "English", vocabularyVisibility: "hidden" },
  ],
  prompts: [
    { id: "swedish-to-english", from: "swedish", to: "english", label: "Swedish → English", shortLabel: "S → E", question: "What does this mean?" },
    { id: "english-to-swedish", from: "english", to: "swedish", label: "English → Swedish", shortLabel: "E → S", question: "Say it in Swedish" },
  ],
  sectionSize: 10,
  items: [
    { category: "Languages and understanding", entries: LANGUAGES },
    { category: "Greetings and replies", entries: GREETINGS },
    { category: "Asking for clarification", entries: CLARIFICATION },
    { category: "Introductions", entries: INTRODUCTIONS },
    { category: "Food and ordering", entries: FOOD },
    { category: "Directions and travel", entries: DIRECTIONS },
    { category: "Numbers and time", entries: NUMBERS_AND_TIME },
  ].flatMap(({ category, entries }) => entries.map(([id, swedish, english, kind]) => ({
    id,
    kind,
    category,
    fields: { swedish, english },
  }))),
};
