import type { Deck, DeckItemKind } from "@/domain/decks/types";

type SpanishEntry = readonly [id: string, spanish: string, english: string, kind: DeckItemKind];

const ENTRIES: readonly SpanishEntry[] = [
  ["hello", "Hola.", "Hello.", "word"],
  ["good-morning", "Buenos días.", "Good morning.", "phrase"],
  ["thank-you", "Gracias.", "Thank you.", "word"],
  ["please", "Por favor.", "Please.", "phrase"],
  ["excuse-me", "Perdón.", "Excuse me.", "word"],
  ["how-are-you", "¿Cómo estás?", "How are you? (informal)", "phrase"],
  ["well", "Estoy bien, gracias.", "I’m well, thanks.", "phrase"],
  ["your-name", "¿Cómo te llamas?", "What’s your name? (informal)", "phrase"],
  ["my-name", "Me llamo Mary.", "My name is Mary.", "phrase"],
  ["nice-to-meet-you", "Mucho gusto.", "Nice to meet you.", "phrase"],
  ["water", "el agua", "water", "word"],
  ["coffee", "el café", "coffee", "word"],
  ["bread", "el pan", "bread", "word"],
  ["apple", "la manzana", "the apple", "word"],
  ["eat", "comer", "to eat", "word"],
  ["drink", "beber", "to drink", "word"],
  ["want-water", "Quiero agua.", "I want water.", "phrase"],
  ["order-coffee", "Un café, por favor.", "A coffee, please.", "phrase"],
  ["how-much", "¿Cuánto cuesta?", "How much does it cost?", "phrase"],
  ["bill", "La cuenta, por favor.", "The bill, please.", "phrase"],
  ["here", "aquí", "here", "word"],
  ["over-there", "allí", "over there", "word"],
  ["left", "a la izquierda", "to the left", "phrase"],
  ["right", "a la derecha", "to the right", "phrase"],
  ["street", "la calle", "the street", "word"],
  ["station", "la estación", "the station", "word"],
  ["where-bathroom", "¿Dónde está el baño?", "Where is the bathroom?", "phrase"],
  ["dont-understand", "No entiendo.", "I don’t understand.", "phrase"],
  ["speak-spanish", "Hablo un poco de español.", "I speak a little Spanish.", "phrase"],
  ["repeat", "¿Puedes repetir?", "Can you repeat that? (informal)", "phrase"],

  // Family, drinks, and plans
  ["husband", "el esposo / el marido", "husband", "word"],
  ["wife", "la esposa", "wife", "word"],
  ["my-husband", "mi esposo", "my husband", "phrase"],
  ["my-wife", "mi esposa", "my wife", "phrase"],
  ["beer", "la cerveza", "beer", "word"],
  ["soda", "el refresco", "soda / soft drink", "word"],
  ["sodas", "los refrescos", "sodas / soft drinks", "word"],
  ["tomar", "tomar", "to drink / to have (a drink)", "word"],
  ["have-beers", "tomar cervezas", "to have beers", "phrase"],
  ["going-for-drinks", "Vamos a tomar algo.", "We’re going to have something to drink.", "phrase"],
  ["going-for-beers", "Vamos a tomar unas cervezas.", "We’re going to have some beers.", "phrase"],
  ["have-a-soda", "¿Quiere tomar un refresco?", "Would you like a soda? (formal)", "phrase"],

  // Prices and time
  ["how-much-plural", "¿Cuánto cuestan?", "How much do they cost?", "phrase"],
  ["costs-fifty", "Cuesta cincuenta pesos.", "It costs fifty pesos.", "phrase"],
  ["two-beers-price", "¿Cuánto cuestan dos cervezas?", "How much do two beers cost?", "phrase"],
  ["too-much", "demasiado", "too much / excessively", "word"],
  ["costs-too-much", "Cuesta demasiado.", "It costs too much.", "phrase"],
  ["too-early", "demasiado temprano", "too early", "phrase"],
  ["too-late", "demasiado tarde", "too late", "phrase"],
  ["it-is-too-early", "Es demasiado temprano.", "It’s too early.", "phrase"],
  ["it-is-too-late", "Es demasiado tarde.", "It’s too late.", "phrase"],

  // Can and have
  ["can", "poder", "to be able to", "word"],
  ["i-can", "puedo", "I can", "word"],
  ["we-can", "podemos", "we can", "word"],
  ["can-we", "¿Podemos…?", "Can we…?", "phrase"],
  ["can-you-formal", "¿Puede…?", "Can you…? (formal)", "phrase"],
  ["can-you-informal", "¿Puedes…?", "Can you…? (informal)", "phrase"],
  ["can-we-have-a-beer", "¿Podemos tomar una cerveza?", "Can we have a beer?", "phrase"],
  ["have", "tener", "to have (possess)", "word"],
  ["i-have", "tengo", "I have (possess)", "word"],
  ["we-have", "tenemos", "we have (possess)", "word"],
  ["do-we-have", "¿Tenemos…?", "Do we have…?", "phrase"],
  ["do-you-have-formal", "¿Tiene…?", "Do you have…? (formal)", "phrase"],
  ["do-you-have-informal", "¿Tienes…?", "Do you have…? (informal)", "phrase"],
  ["do-you-have-sodas", "¿Tiene refrescos?", "Do you have sodas? (formal)", "phrase"],
  ["have-we-paid", "¿Hemos pagado?", "Have we paid?", "phrase"],
  ["have-you-paid", "¿Ha pagado?", "Have you paid? (formal)", "phrase"],
  ["we-have-paid", "Hemos pagado.", "We have paid.", "phrase"],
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
  items: [...ENTRIES, ...NUMBER_ENTRIES].map(([id, spanish, english, kind]) => ({
    id,
    kind,
    fields: { spanish, english },
  })),
};
