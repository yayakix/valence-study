import type { Deck } from "@/domain/decks/types";
import { GERMAN_DECK, GERMAN_LATER_LEVELS } from "./german";
import { NATO_DECK } from "./nato";
import { SPANISH_DECK } from "./spanish";

export const DECKS: readonly Deck[] = [NATO_DECK, GERMAN_DECK, ...GERMAN_LATER_LEVELS, SPANISH_DECK];

export function getDeck(id: string): Deck | undefined {
  return DECKS.find((deck) => deck.id === id);
}
