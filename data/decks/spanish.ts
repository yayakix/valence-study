import type { Deck, DeckItemKind } from "@/domain/decks/types";

type SpanishEntry = readonly [id: string, spanish: string, english: string, kind: DeckItemKind, category?: string];

const ENTRIES: readonly SpanishEntry[] = [
  ["hello", "Hola.", "Hello.", "word", "Greetings and introductions"],
  ["good-morning", "Buenos días.", "Good morning.", "phrase", "Greetings and introductions"],
  ["thank-you", "Gracias.", "Thank you.", "word", "Greetings and introductions"],
  ["please", "Por favor.", "Please.", "phrase", "Greetings and introductions"],
  ["excuse-me", "Perdón.", "Excuse me.", "word", "Greetings and introductions"],
  ["how-are-you", "¿Cómo estás?", "How are you? (informal)", "phrase", "Greetings and introductions"],
  ["well", "Estoy bien, gracias.", "I’m well, thanks.", "phrase", "Greetings and introductions"],
  ["your-name", "¿Cómo te llamas?", "What’s your name? (informal)", "phrase", "Greetings and introductions"],
  ["my-name", "Me llamo Mary.", "My name is Mary.", "phrase", "Greetings and introductions"],
  ["nice-to-meet-you", "Mucho gusto.", "Nice to meet you.", "phrase", "Greetings and introductions"],
  ["water", "el agua", "water", "word", "Food and drinks"],
  ["coffee", "el café", "coffee", "word", "Food and drinks"],
  ["bread", "el pan", "bread", "word", "Food and drinks"],
  ["apple", "la manzana", "the apple", "word", "Food and drinks"],
  ["eat", "comer", "to eat", "word", "Food and drinks"],
  ["drink", "beber", "to drink", "word", "Food and drinks"],
  ["want-water", "Quiero agua.", "I want water.", "phrase", "Food and drinks"],
  ["order-coffee", "Un café, por favor.", "A coffee, please.", "phrase", "Food and drinks"],
  ["how-much", "¿Cuánto cuesta?", "How much does it cost?", "phrase", "Prices and shopping"],
  ["bill", "La cuenta, por favor.", "The bill, please.", "phrase", "Prices and shopping"],
  ["here", "aquí", "here", "word", "Places and directions"],
  ["over-there", "allí", "over there", "word", "Places and directions"],
  ["left", "a la izquierda", "to the left", "phrase", "Places and directions"],
  ["right", "a la derecha", "to the right", "phrase", "Places and directions"],
  ["street", "la calle", "the street", "word", "Places and directions"],
  ["station", "la estación", "the station", "word", "Places and directions"],
  ["where-bathroom", "¿Dónde está el baño?", "Where is the bathroom?", "phrase", "Places and directions"],
  ["dont-understand", "No entiendo.", "I don’t understand.", "phrase", "Conversation basics"],
  ["speak-spanish", "Hablo un poco de español.", "I speak a little Spanish.", "phrase", "Conversation basics"],
  ["repeat", "¿Puedes repetir?", "Can you repeat that? (informal)", "phrase", "Conversation basics"],

  // Family, drinks, and plans
  ["husband", "el esposo / el marido", "husband", "word", "Family"],
  ["wife", "la esposa", "wife", "word", "Family"],
  ["my-husband", "mi esposo", "my husband", "phrase", "Family"],
  ["my-wife", "mi esposa", "my wife", "phrase", "Family"],
  ["beer", "la cerveza", "beer", "word", "Food and drinks"],
  ["soda", "el refresco", "soda / soft drink", "word", "Food and drinks"],
  ["sodas", "los refrescos", "sodas / soft drinks", "word", "Food and drinks"],
  ["tomar", "tomar", "to drink / to have (a drink)", "word", "Food and drinks"],
  ["have-beers", "tomar cervezas", "to have beers", "phrase", "Food and drinks"],
  ["going-for-drinks", "Vamos a tomar algo.", "We’re going to have something to drink.", "phrase", "Food and drinks"],
  ["going-for-beers", "Vamos a tomar unas cervezas.", "We’re going to have some beers.", "phrase", "Food and drinks"],
  ["have-a-soda", "¿Quiere tomar un refresco?", "Would you like a soda? (formal)", "phrase", "Food and drinks"],

  // Prices and time
  ["how-much-plural", "¿Cuánto cuestan?", "How much do they cost?", "phrase", "Prices and shopping"],
  ["costs-fifty", "Cuesta cincuenta pesos.", "It costs fifty pesos.", "phrase", "Prices and shopping"],
  ["two-beers-price", "¿Cuánto cuestan dos cervezas?", "How much do two beers cost?", "phrase", "Prices and shopping"],
  ["too-much", "demasiado", "too much / excessively", "word", "Prices and shopping"],
  ["costs-too-much", "Cuesta demasiado.", "It costs too much.", "phrase", "Prices and shopping"],
  ["too-early", "demasiado temprano", "too early", "phrase", "Time and plans"],
  ["too-late", "demasiado tarde", "too late", "phrase", "Time and plans"],
  ["it-is-too-early", "Es demasiado temprano.", "It’s too early.", "phrase", "Time and plans"],
  ["it-is-too-late", "Es demasiado tarde.", "It’s too late.", "phrase", "Time and plans"],

  // Can and have
  ["can", "poder", "to be able to", "word", "Common verbs"],
  ["i-can", "puedo", "I can", "word", "Common verbs"],
  ["we-can", "podemos", "we can", "word", "Common verbs"],
  ["can-we", "¿Podemos…?", "Can we…?", "phrase", "Common verbs"],
  ["can-you-formal", "¿Puede…?", "Can you…? (formal)", "phrase", "Common verbs"],
  ["can-you-informal", "¿Puedes…?", "Can you…? (informal)", "phrase", "Common verbs"],
  ["can-we-have-a-beer", "¿Podemos tomar una cerveza?", "Can we have a beer?", "phrase", "Food and drinks"],
  ["have", "tener", "to have (possess)", "word", "Common verbs"],
  ["i-have", "tengo", "I have (possess)", "word", "Common verbs"],
  ["we-have", "tenemos", "we have (possess)", "word", "Common verbs"],
  ["do-we-have", "¿Tenemos…?", "Do we have…?", "phrase", "Common verbs"],
  ["do-you-have-formal", "¿Tiene…?", "Do you have…? (formal)", "phrase", "Common verbs"],
  ["do-you-have-informal", "¿Tienes…?", "Do you have…? (informal)", "phrase", "Common verbs"],
  ["do-you-have-sodas", "¿Tiene refrescos?", "Do you have sodas? (formal)", "phrase", "Food and drinks"],
  ["have-we-paid", "¿Hemos pagado?", "Have we paid?", "phrase", "Common verbs"],
  ["have-you-paid", "¿Ha pagado?", "Have you paid? (formal)", "phrase", "Common verbs"],
  ["we-have-paid", "Hemos pagado.", "We have paid.", "phrase", "Common verbs"],
];

const NUMBERS_TO_29 = [
  "cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve",
  "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve",
  "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve",
];

const TENS_FROM_30 = ["treinta", "cuarenta", "cincuenta", "sesenta", "setenta", "ochenta", "noventa"];

const NUMBER_ENTRIES: SpanishEntry[] = [
  ...NUMBERS_TO_29.map((word, value): SpanishEntry => [`number-${value}`, word, String(value), "word"]),
  ...TENS_FROM_30.flatMap((ten, index) =>
    NUMBERS_TO_29.slice(0, 10).map((ones, digit): SpanishEntry => {
      const value = (index + 3) * 10 + digit;
      return [`number-${value}`, digit === 0 ? ten : `${ten} y ${ones}`, String(value), "word"];
    }),
  ),
  ["number-100", "cien", "100", "word"],
];

export const SPANISH_DECK: Deck = {
  id: "beginner-spanish",
  title: "Beginner Spanish",
  shortTitle: "Spanish",
  itemNoun: "words and phrases",
  description: "Practice greetings, drinks, prices, numbers through 100, and everyday conversations in Spanish.",
  fields: [
    { id: "spanish", label: "Spanish", speechLanguage: "es-MX" },
    { id: "english", label: "English", vocabularyVisibility: "hidden" },
  ],
  prompts: [
    { id: "english-to-spanish", from: "english", to: "spanish", label: "English → Spanish", shortLabel: "E → S", question: "Say it in Spanish" },
    { id: "spanish-to-english", from: "spanish", to: "english", label: "Spanish → English", shortLabel: "S → E", question: "What does this mean?" },
  ],
  sectionSize: 10,
  items: [...ENTRIES, ...NUMBER_ENTRIES].map(([id, spanish, english, kind, category = "Numbers and counting"]) => ({
    id,
    kind,
    category,
    fields: { spanish, english },
  })),
};
