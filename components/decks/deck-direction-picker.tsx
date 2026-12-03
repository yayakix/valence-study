"use client";

import { Button } from "@/components/ui/button";
import type { DeckPrompt } from "@/domain/decks/types";

export function DeckDirectionPicker({
  prompts,
  selectedIds,
  onChange,
}: {
  prompts: readonly DeckPrompt[];
  selectedIds: readonly string[];
  onChange: (ids: readonly string[]) => void;
}) {
  if (prompts.length < 2) return null;

  const options = [
    ...prompts.map(({ id, label, shortLabel }) => ({ key: id, label, shortLabel, ids: [id] })),
    { key: "all-prompts", label: "Mixed", shortLabel: undefined, ids: prompts.map(({ id }) => id) },
  ];

  return (
    <div role="group" aria-label="Card direction" className="flex flex-wrap gap-1.5">
      {options.map(({ key, label, shortLabel, ids }) => {
        const selected = selectedIds.length === ids.length && ids.every((id) => selectedIds.includes(id));
        return (
          <Button
            key={key}
            type="button"
            size="sm"
            variant={selected ? "default" : "outline"}
            aria-label={label}
            aria-pressed={selected}
            onClick={() => {
              if (!selected) onChange(ids);
            }}
          >
            {shortLabel && <span className="sm:hidden">{shortLabel}</span>}
            <span className={shortLabel ? "hidden sm:inline" : undefined}>{label}</span>
          </Button>
        );
      })}
    </div>
  );
}
