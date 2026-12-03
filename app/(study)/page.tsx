import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { DeckProgressBadge } from "@/components/decks/deck-progress-badge";
import { DECKS } from "@/data/decks";

export const metadata: Metadata = {
  title: "Periodic Table, German and Spanish Flashcards",
  description:
    "Memorize the periodic table or practice beginner German and Spanish vocabulary with free flashcards and spaced repetition.",
  alternates: { canonical: "/" },
};

const COMING_SOON = ["Morse code", "US presidents", "Phlebotomy tubes", "Country flags", "US states"];

export default function TopicsPage() {
  return (
    <>
      <PageHeader
        title="Topics"
        description="Choose a topic to start studying."
      />
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li>
          <Link href="/blank-table" className="flex h-full flex-col gap-2 rounded-xl border bg-card p-4 transition-colors hover:bg-muted">
            <span className="font-semibold">Periodic table</span>
            <span className="text-sm text-muted-foreground">All 118 elements, with the blank table, number drill, and flashcards.</span>
            <span className="mt-auto flex items-center gap-1 text-sm font-medium text-primary">
              Open <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </li>
        {DECKS.map((deck) => (
          <li key={deck.id}>
            <Link
              href={`/topics/${deck.id}`}
              className="flex h-full flex-col gap-2 rounded-xl border bg-card p-4 transition-colors hover:bg-muted"
            >
              <span className="font-semibold">{deck.title} flashcards</span>
              <span className="text-sm text-muted-foreground">{deck.description}</span>
              <span className="mt-auto flex items-center justify-between gap-2">
                <DeckProgressBadge deckId={deck.id} />
                <span className="flex items-center gap-1 text-sm font-medium text-primary">
                  Study <ArrowRight className="size-3.5" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="mt-8">
        <h2 className="text-sm font-medium text-muted-foreground">Coming soon</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {COMING_SOON.map((topic) => (
            <li key={topic} className="rounded-full border border-dashed px-3 py-1 text-sm text-muted-foreground">
              {topic}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
