import type { Deck } from "@/domain/decks/types";
import { GERMAN_DECK, GERMAN_LATER_LEVELS } from "./german";
import { JAPANESE_DECK } from "./japanese";
import { HIRAGANA_DECK, KATAKANA_DECK } from "./kana";
import { NATO_DECK } from "./nato";
import { SPANISH_DECK } from "./spanish";
import { SWEDISH_DECK } from "./swedish";

export const DECKS: readonly Deck[] = [
  NATO_DECK,
  GERMAN_DECK,
  ...GERMAN_LATER_LEVELS,
  SPANISH_DECK,
  SWEDISH_DECK,
  JAPANESE_DECK,
  HIRAGANA_DECK,
  KATAKANA_DECK,
];

export function getDeck(id: string): Deck | undefined {
  return DECKS.find((deck) => deck.id === id);
}
