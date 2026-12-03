"use client";

import { Fragment, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, GripVertical, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DeckItemKind } from "@/domain/decks/types";
import { deckCategories } from "@/domain/decks/deck.service";
import { deckItemsMastery } from "@/domain/decks/deck-study.service";
import type { useDeck } from "@/hooks/useDeck";
import { cn } from "@/lib/utils";
import { DeckPronunciation } from "./deck-pronunciation";

const vocabularyViews = [
  { id: "all", label: "Words first" },
  { id: "word", label: "Words" },
  { id: "phrase", label: "Phrases" },
  { id: "deck", label: "Deck order" },
] as const;

type VocabularyView = DeckItemKind | "all" | "deck";

function searchText(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ß", "ss");
}

export function DeckVocabulary({ api, onPractice }: { api: ReturnType<typeof useDeck>; onPractice: () => void }) {
  const { deck, progress, ready } = api;
  const [fieldVisibility, setFieldVisibility] = useState<Record<string, boolean>>({});
  const showsField = (field: (typeof deck.fields)[number]) =>
    fieldVisibility[field.id] ?? field.vocabularyVisibility !== "hidden";
  const hasKinds = deck.items.some(({ kind }) => kind === "word") && deck.items.some(({ kind }) => kind === "phrase");
  const [view, setView] = useState<VocabularyView>("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const categories = deckCategories(deck);
  const [draft, setDraft] = useState<Set<string> | null>(null);
  const selected = draft ?? new Set(progress?.selectedItemIds);
  const reorder = !hasKinds || view === "deck";
  const query = searchText(search.trim());
  const numbered = deck.items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) =>
      (!category || item.category === category) &&
      (!query || Object.values(item.fields).some((value) => searchText(value).includes(query))),
    );
  const words = numbered.filter(({ item }) => item.kind === "word");
  const phrases = numbered.filter(({ item }) => item.kind !== "word");
  const rows = reorder ? numbered : view === "all" ? [...words, ...phrases] : view === "word" ? words : phrases;
  const deckPositions = reorder && !query && !category;
  const rangeStart = deckPositions ? (api.range?.start ?? 0) + 1 : 1;
  const rangeEnd = deckPositions && api.range ? api.range.end + 1 : Math.min(5, rows.length);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [targetId, setTargetId] = useState<string | null>(null);

  function bulkSelection(entries: typeof rows, label: string) {
    if (!entries.length) return null;
    const allSelected = entries.every(({ item }) => selected.has(item.id));
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={!ready}
        onClick={() => {
          const next = new Set(selected);
          for (const { item } of entries) {
            if (allSelected) next.delete(item.id);
            else next.add(item.id);
          }
          setDraft(next);
        }}
      >
        {allSelected ? "Deselect" : "Select"} all {label}
      </Button>
    );
  }

  function clearDrag() {
    setDraggedId(null);
    setTargetId(null);
  }

  return (
    <section aria-label="Vocabulary list" className="space-y-3">
      <label className="relative block max-w-sm">
        <span className="sr-only">Search vocabulary</span>
        <Search aria-hidden className="pointer-events-none absolute inset-y-0 left-3 my-auto size-4 text-muted-foreground" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search vocabulary"
          className="h-10 w-full rounded-lg border bg-background pr-3 pl-9 text-base focus-visible:ring-2 focus-visible:ring-ring"
        />
      </label>
      {categories.size > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Vocabulary category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-10 max-w-full rounded-lg border bg-background px-2 text-base"
          >
            <option value="">All categories</option>
            {Array.from(categories, ([name, ids]) => <option key={name} value={name}>{name} ({ids.length})</option>)}
          </select>
          {category && (
            <Button type="button" disabled={!ready || !rows.length} onClick={() => {
              api.selectItems(rows.map(({ item }) => item.id));
              onPractice();
            }}>
              Practice shown ({rows.length})
            </Button>
          )}
        </div>
      )}
      <form
        key={`${view}:${category}:${query}`}
        className="flex flex-wrap items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const from = Number(fields.get("from")) - 1;
          const to = Number(fields.get("to")) - 1;
          const start = Math.min(from, to);
          const end = Math.max(from, to);
          const ids = rows.slice(start, end + 1).map(({ item }) => item.id);
          if (!ids.length) return;
          if (deckPositions) api.setRange({ start, end });
          else api.selectItems(ids);
          onPractice();
        }}
      >
        <label className="grid gap-1 text-sm">
          From
          <input name="from" type="number" required min={1} max={rows.length} defaultValue={rangeStart} disabled={!rows.length} className="h-9 w-20 rounded-lg border bg-background px-2 text-base" />
        </label>
        <label className="grid gap-1 text-sm">
          To
          <input name="to" type="number" required min={1} max={rows.length} defaultValue={rangeEnd} disabled={!rows.length} className="h-9 w-20 rounded-lg border bg-background px-2 text-base" />
        </label>
        <Button type="submit" disabled={!ready || !rows.length}>Practice range</Button>
      </form>
      <div className="sticky top-[57px] z-10 flex flex-wrap items-center justify-between gap-2 border-b bg-background py-2">
        {hasKinds && <div role="group" aria-label="Vocabulary view" className="flex flex-wrap gap-1">
          {vocabularyViews.map(({ id, label }) => (
            <Button key={id} type="button" size="sm" variant={view === id ? "secondary" : "ghost"} aria-pressed={view === id} onClick={() => setView(id)}>
              {label}
            </Button>
          ))}
        </div>}
        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            <Button type="button" variant="ghost" size="sm" onClick={() => setDraft(new Set())}>Clear selection</Button>
          )}
          <Button type="button" size="sm" disabled={!ready || selected.size === 0} onClick={() => {
            api.selectItems([...selected]);
            onPractice();
          }}>
            Practice selected{selected.size > 0 && ` (${selected.size})`}
          </Button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        {reorder ? "Drag a row or use its arrows to change the practice order." : "Check entries to build a quick set. Switch to Deck order to reorder them."}
      </p>
      {(view !== "all" || !hasKinds) && bulkSelection(rows, query ? "matches" : view === "word" ? "words" : view === "phrase" ? "phrases" : "entries")}
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th scope="col" className="px-2 py-2"><span className="sr-only">Select</span></th>
              <th scope="col" className="px-2 py-2">#</th>
              {deck.fields.map((field) => (
                <th key={field.id} scope="col" className="px-2 py-2">
                  <div className="flex items-center gap-1">
                    {field.label}
                    {field.vocabularyVisibility && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Show ${field.label}`}
                        aria-pressed={showsField(field)}
                        title={`${showsField(field) ? "Hide" : "Show"} ${field.label}`}
                        onClick={() => setFieldVisibility({ ...fieldVisibility, [field.id]: !showsField(field) })}
                      >
                        {showsField(field) ? <Eye aria-hidden /> : <EyeOff aria-hidden />}
                      </Button>
                    )}
                  </div>
                </th>
              ))}
              {reorder && <th scope="col" className="px-2 py-2"><span className="sr-only">Reorder</span></th>}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr className="border-t">
                <td colSpan={deck.fields.length + 2 + Number(reorder)} className="px-3 py-4 text-muted-foreground">
                  <span role="status">No matching entries in this view.</span>
                </td>
              </tr>
            )}
            {rows.map(({ item, index }, rowIndex) => {
              const firstField = deck.fields[0];
              const itemLabel = firstField ? item.fields[firstField.id] : item.id;
              const previous = deck.items[index - 1];
              const next = deck.items[index + 1];
              const mastery = progress && deckItemsMastery(progress, [item.id]);
              const known = mastery && mastery.mastered === mastery.total;
              const groupStart = !reorder && view === "all" && (rowIndex === 0 || rowIndex === words.length);
              return (
                <Fragment key={item.id}>
                  {groupStart && (
                    <tr className="border-t bg-muted/30">
                      <th colSpan={deck.fields.length + 2} className="px-2 py-2 text-sm font-semibold">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.kind === "word" ? "Words" : "Phrases"}
                          {item.kind === "word"
                            ? bulkSelection(words, query ? "matching words" : "words")
                            : bulkSelection(phrases, query ? "matching phrases" : "phrases")}
                        </div>
                      </th>
                    </tr>
                  )}
                  <tr
                    className={cn("border-t", (targetId === item.id || selected.has(item.id)) && "bg-accent")}
                    onDragOver={(event) => {
                      if (!draggedId) return;
                      event.preventDefault();
                      event.dataTransfer.dropEffect = "move";
                      setTargetId(item.id);
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      if (draggedId) api.moveItem(draggedId, item.id);
                      clearDrag();
                    }}
                  >
                    <td className="px-2 py-2">
                      <input
                        type="checkbox"
                        aria-label={`Select ${itemLabel}`}
                        checked={selected.has(item.id)}
                        disabled={!ready}
                        className="size-4 align-middle accent-primary"
                        onChange={(event) => {
                          const checked = new Set(selected);
                          if (event.target.checked) checked.add(item.id);
                          else checked.delete(item.id);
                          setDraft(checked);
                        }}
                      />
                    </td>
                    <td className="px-2 py-2 tabular-nums text-muted-foreground">
                      <span className="flex items-center gap-1">
                        {reorder && <span
                          draggable={ready}
                          className="hidden cursor-grab sm:inline-flex"
                          onDragStart={(event) => {
                            event.dataTransfer.effectAllowed = "move";
                            event.dataTransfer.setData("text/plain", item.id);
                            setDraggedId(item.id);
                          }}
                          onDragEnd={clearDrag}
                        >
                          <GripVertical aria-hidden className="size-4" />
                        </span>}
                        {rowIndex + 1}
                      </span>
                    </td>
                    {deck.fields.map((field, fieldIndex) => {
                      const value = item.fields[field.id];
                      const visible = showsField(field);
                      return (
                        <td key={field.id} className={cn("group/translation px-2 py-2", fieldIndex === 0 ? "font-medium" : "text-muted-foreground")}>
                          {visible ? (
                            <div className="flex items-center gap-1">
                              <span lang={field.speechLanguage}>{value}</span>
                              {value && field.speechLanguage && <DeckPronunciation text={value} language={field.speechLanguage} compact />}
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="group/reveal relative block w-full rounded-sm text-left focus-visible:ring-2 focus-visible:ring-ring"
                              aria-label={`${field.label} for ${itemLabel}: ${value}`}
                            >
                              <span lang={field.speechLanguage} className="opacity-0 group-hover/translation:opacity-100 group-focus-visible/reveal:opacity-100 group-active/reveal:opacity-100">
                                {value}
                              </span>
                              <span
                                aria-hidden
                                className="pointer-events-none absolute inset-y-0 left-0 flex items-center group-hover/translation:opacity-0 group-focus-visible/reveal:opacity-0 group-active/reveal:opacity-0"
                              >
                                <EyeOff className="size-4" />
                              </span>
                            </button>
                          )}
                          {fieldIndex === 0 && known && <span className="block text-xs text-success">Known</span>}
                        </td>
                      );
                    })}
                    {reorder && <td className="px-1 py-2">
                      <div className="flex justify-end">
                        <Button size="icon-sm" variant="ghost" aria-label={`Move ${itemLabel} up`} disabled={!ready || !previous} onClick={() => previous && api.moveItem(item.id, previous.id)}>
                          <ArrowUp />
                        </Button>
                        <Button size="icon-sm" variant="ghost" aria-label={`Move ${itemLabel} down`} disabled={!ready || !next} onClick={() => next && api.moveItem(item.id, next.id)}>
                          <ArrowDown />
                        </Button>
                      </div>
                    </td>}
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
