import { useSyncExternalStore } from "react";
import { DESKTOP_MEDIA_QUERY, GRID_COLUMNS } from "@/config/grid";

/** Returns how many columns the grid has at the current screen width. */
export function useColumnCount() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_MEDIA_QUERY).matches,
    () => true, // The server cannot know the width, so it uses desktop.
  );

  return isDesktop ? GRID_COLUMNS.desktop : GRID_COLUMNS.mobile;
}

function subscribe(onChange: () => void) {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}
