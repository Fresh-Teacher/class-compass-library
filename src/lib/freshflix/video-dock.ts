import { useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import type { LiveTvChannel } from "./live-tv";

type PlaybackCallbacks = { onError: () => void; onSlowLoadingChange?: (slow: boolean) => void; onChannelChange?: (id: string) => void; overlay?: ReactNode };
export type DockItem = (
  | { kind: "movie"; src: string; title: string; youtube: boolean }
  | { kind: "live"; channel: LiveTvChannel }
) & { href: string; path: string; session: number; slot: HTMLElement | null; callbacks: PlaybackCallbacks };
export type VideoSelection = (
  | { kind: "movie"; src: string; title: string; youtube: boolean }
  | { kind: "live"; channel: LiveTvChannel }
) & PlaybackCallbacks;
let item: DockItem | null = null;
let sequence = 0;
const listeners = new Set<() => void>();
const emit = () => { for (const listener of listeners) listener(); };
export const peekDock = () => item;
export const closeDock = () => { item = null; emit(); };
export function attachVideo(selection: VideoSelection, slot: HTMLElement, href: string, path: string) {
  console.debug('video-attach', path);
  const same = item?.kind === selection.kind && (selection.kind === "movie"
    ? item.kind === "movie" && item.src === selection.src
    : item.kind === "live" && item.channel.id === selection.channel.id);
  const session = same && item ? item.session : ++sequence;
  const { onError, onSlowLoadingChange, onChannelChange, overlay, ...media } = selection;
  item = { ...media, href, path, session, slot, callbacks: { onError,
    ...(onSlowLoadingChange ? { onSlowLoadingChange } : {}),
    ...(onChannelChange ? { onChannelChange } : {}), ...(overlay ? { overlay } : {}) } };
  emit();
  return () => {
    console.debug('video-detach', path);
    if (item?.slot !== slot) return;
    // Detach presentation only: the root-owned media instance and its buffer survive.
    item = { ...item, slot: null, callbacks: { onError: closeDock } };
    emit();
  };
}
export const useDockItem = () => useSyncExternalStore(
  listener => { listeners.add(listener); return () => { listeners.delete(listener); }; },
  () => item, () => null,
);