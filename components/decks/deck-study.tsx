"use client";

import { useEffect, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useDeck } from "@/hooks/useDeck";
import { cn } from "@/lib/utils";
import { DeckProgressPanel } from "./deck-progress-panel";
import { DeckRangePicker } from "./deck-range-picker";
import { DeckVocabulary } from "./deck-vocabulary";
import { DeckSession } from "./deck-session";

export function DeckStudy({ deckId }: { deckId: string }) {
  const api = useDeck(deckId);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [tab, setTab] = useState("flashcards");
  const { ready, active, lastSummary, startRound, dismissSummary } = api;

  useEffect(() => {
    if (tab !== "flashcards" || !ready || active) return;
    if (lastSummary) {
      toast.success(`Round complete: ${lastSummary.correct} of ${lastSummary.totalAnswers} right`, {
        description: "Starting the next round.",
      });
      dismissSummary();
      return;
    }
    startRound();
  }, [tab, ready, active, lastSummary, startRound, dismissSummary]);

  const currentPromptIds = api.progress?.promptIds;
  const showDirection = deckId === "beginner-german";
  const directions = [
    ...api.deck.prompts.map((prompt) => ({ label: prompt.label, ids: [prompt.id] })),
    { label: "Mixed", ids: api.deck.prompts.map((prompt) => prompt.id) },
  ];
  const label = active?.session.mode === "review" ? "Due for review" : api.rangeLabel;

  const flashcards = (
    <div className="space-y-12">
      <div className="mx-auto w-full max-w-xl space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-expanded={pickerOpen}
            aria-controls="deck-range"
            onClick={() => setPickerOpen((open) => !open)}
            className="flex h-9 touch-manipulation items-center gap-1.5 rounded-lg border bg-card px-3 text-sm font-medium transition-colors hover:bg-muted"
          >
            <SlidersHorizontal className="size-4 text-muted-foreground" />
            <span className="sr-only">Change what you practice, currently </span>
            {label}
            <ChevronDown className={cn("size-4 text-muted-foreground transition-transform", pickerOpen && "rotate-180")} />
          </button>
        </div>

        {pickerOpen && ready && (
          <DeckRangePicker api={api} showCardTypes={!showDirection} onDone={() => setPickerOpen(false)} />
        )}

        {showDirection && ready && currentPromptIds && (
          <div role="group" aria-label="Card direction" className="flex flex-wrap gap-1.5">
            {directions.map(({ label, ids }) => {
              const selected = currentPromptIds.length === ids.length && ids.every((id) => currentPromptIds.includes(id));
              return (
                <Button
                  key={label}
                  type="button"
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  onClick={() => { if (!selected) api.setPrompts(ids); }}
                >
                  {label}
                </Button>
              );
            })}
          </div>
        )}

        {active ? (
          <DeckSession key={active.session.id} api={api} active={active} />
        ) : (
          <div role="status" className="flex flex-col gap-4">
            <span className="sr-only">Loading your cards…</span>
            <Skeleton className="h-1 w-full" />
            <Skeleton className="h-72 w-full rounded-2xl sm:h-80" />
            <Skeleton className="h-12 w-full" />
          </div>
        )}
      </div>

      {ready && <DeckProgressPanel api={api} />}
    </div>
  );

  if (!api.deck.reorderable) return flashcards;

  return (
    <Tabs value={tab} onValueChange={setTab} className="gap-5">
      <TabsList aria-label="Study views">
        <TabsTrigger value="flashcards" className="px-3">Flashcards</TabsTrigger>
        <TabsTrigger value="vocabulary" className="px-3">Vocabulary</TabsTrigger>
      </TabsList>
      <TabsContent value="flashcards">{flashcards}</TabsContent>
      <TabsContent value="vocabulary">
        <DeckVocabulary api={api} onPractice={() => {
          setPickerOpen(false);
          setTab("flashcards");
          window.scrollTo({ top: 0 });
        }} />
      </TabsContent>
    </Tabs>
  );
}
