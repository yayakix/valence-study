import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { LoadingState } from "@/components/common/loading-state";
import { DeckStudy } from "@/components/decks/deck-study";
import { DECKS, getDeck } from "@/data/decks";

export function generateStaticParams() {
  return DECKS.map((deck) => ({ deck: deck.id }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[deck]">): Promise<Metadata> {
  const deck = getDeck((await params).deck);
  if (!deck) return {};
  const title = `${deck.title} Flashcards`;
  const description = `${deck.description} Practice with free flashcards and spaced repetition.`;
  const url = `/topics/${deck.id}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    twitter: { title, description },
  };
}

export default function TopicPage({ params }: PageProps<"/topics/[deck]">) {
  return (
    <Suspense fallback={<LoadingState label="Loading topic…" />}>
      <TopicContent params={params} />
    </Suspense>
  );
}

async function TopicContent({ params }: { params: PageProps<"/topics/[deck]">["params"] }) {
  const deck = getDeck((await params).deck);
  if (!deck) notFound();

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-3 flex items-baseline gap-2 text-sm text-muted-foreground sm:mb-2">
        <Link href="/" className="hover:text-foreground hover:underline">
          Topics
        </Link>
        <span aria-hidden>/</span>
        <h1 className="text-lg font-semibold tracking-tight text-foreground sm:hidden">{deck.shortTitle}<span className="sr-only"> flashcards</span></h1>
        <span className="hidden text-foreground sm:inline">{deck.shortTitle}</span>
      </nav>
      <div className="mb-5 hidden sm:block">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{deck.title} flashcards</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{deck.description}</p>
      </div>

      <DeckStudy deckId={deck.id} />
    </>
  );
}
