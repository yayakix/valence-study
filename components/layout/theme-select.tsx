"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ThemeSelect() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);

  return (
    <label className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground">
      <span className="sr-only sm:not-sr-only">Theme</span>
      <select
        disabled={!mounted}
        value={mounted ? theme ?? "system" : "system"}
        onChange={(event) => setTheme(event.target.value)}
        className="h-9 rounded-md border bg-background px-2 text-base text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
