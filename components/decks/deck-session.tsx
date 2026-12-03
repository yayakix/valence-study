"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { buildDeckCard } from "@/domain/decks/deck.service";
import type { useDeck } from "@/hooks/useDeck";
import { DeckPronunciation } from "./deck-pronunciation";
import { DeckFlashcard } from "./deck-flashcard";

type DeckApi = ReturnType<typeof useDeck>;

export function DeckSession({ api, active }: { api: DeckApi; active: NonNullable<DeckApi["active"]> }) {
  const { session, progress } = active;
  const sessionRef = useRef<HTMLDivElement>(null);
  const listenRef = useRef<HTMLButtonElement>(null);
  const [reviewPosition, setReviewPosition] = useState<number | null>(null);
  const position = reviewPosition ?? session.position;
  const reviewing = position < session.position;
  const reviewId = reviewing ? session.queue[position] : undefined;
  const card = reviewId ? buildDeckCard(api.deck, reviewId) : active.card;
  const revealed = reviewing || active.revealed;
  const previous = () => setReviewPosition(Math.max(0, position - 1));
  const next = () => {
    if (reviewing) {
      setReviewPosition(position + 1 < session.position ? position + 1 : null);
    } else {
      api.rate("good");
    }
  };
  const missed = () => api.rate("again");

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      const control = target instanceof Element
        ? target.closest("button, a[href], [role=tab]")
        : null;
      if (target instanceof Element && target.closest("input, textarea, select, [contenteditable], [role=dialog]")) return;
      if (control && !sessionRef.current?.contains(control)) return;

      if (event.key.toLowerCase() === "l" && listenRef.current) {
        event.preventDefault();
        if (!event.repeat) listenRef.current.click();
      } else if (event.key === "ArrowLeft" && position > 0) {
        event.preventDefault();
        previous();
      } else if (event.key === "ArrowRight" || (!control && (event.key === " " || event.key === "Enter"))) {
        event.preventDefault();
        if (revealed) next();
        else api.reveal();
      } else if (!reviewing && revealed && (event.key === "x" || event.key === "1")) {
        event.preventDefault();
        missed();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!card) return null;
  const frontLanguage = api.deck.fields.find(({ id }) => id === card.prompt.from)?.speechLanguage;
  const answerLanguage = api.deck.fields.find(({ id }) => id === card.prompt.to)?.speechLanguage;
  const speechLanguage = frontLanguage ?? (revealed ? answerLanguage : undefined);
  const speechText = frontLanguage ? card.front : card.answer;

  return (
    <div ref={sessionRef} className="flex flex-col gap-4">
      <Progress value={progress.ratio * 100} aria-label="Round progress" className="h-1" />
      <div className="flex items-center justify-between gap-2">
        <Button type="button" variant="outline" size="sm" disabled={position === 0} onClick={previous}>
          <ArrowLeft data-icon="inline-start" /> Previous
        </Button>
        <span className="text-sm text-muted-foreground tabular-nums" data-testid="session-counter">
          {position + 1} / {progress.total}
        </span>
      </div>
      <DeckFlashcard
        key={`${card.id}-${position}`}
        card={card}
        revealed={revealed}
        onReveal={api.reveal}
        onNext={next}
        isRepeat={!reviewing && active.isRepeat}
      />
      {speechLanguage && (
        <div className="flex justify-center">
          <DeckPronunciation key={position} text={speechText} language={speechLanguage} buttonRef={listenRef} />
        </div>
      )}
      {reviewing ? (
        <Button size="lg" className="h-12 w-full text-base" onClick={next}>
          {position + 1 === session.position ? "Back to current card" : "Next"}
          <ArrowRight data-icon="inline-end" />
        </Button>
      ) : revealed ? (
        <div className="grid grid-cols-[1fr_2fr] gap-2">
          <Button size="lg" variant="outline" className="h-12 text-base" onClick={missed}>
            <X data-icon="inline-start" /> Missed it
          </Button>
          <Button size="lg" className="h-12 text-base" onClick={next}>
            Next <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      ) : (
        <Button size="lg" className="h-12 w-full text-base" onClick={api.reveal}>
          Show answer
        </Button>
      )}
      <p className="hidden text-center text-xs text-muted-foreground sm:block">
        ← goes back · → flips, then advances{speechLanguage && " · L to listen"} · X if you missed it
      </p>
    </div>
  );
}
