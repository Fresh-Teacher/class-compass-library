import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { useLocation, useRouter } from "@tanstack/react-router";
import { Maximize2, X } from "lucide-react";
import { Button } from "@/components/freshflix/ui/button";
import { closeDock, useDockItem } from "@/lib/freshflix/video-dock";

const MoviePlayback = lazy(() => import("./MoviePlayer").then(module => ({ default: module.MoviePlayback })));
const LiveTvPlayback = lazy(() => import("./LiveTvPlayer").then(module => ({ default: module.LiveTvPlayback })));

/** One media instance, displayed over its page slot or in a compact top-layer window. */
export function FloatingVideoDock() {
  const item = useDockItem();
  const router = useRouter();
  const pathname = useLocation({ select: location => location.pathname });
  const floating = Boolean(item && (!item.slot?.isConnected || pathname !== item.path));
  const frame = useRef<HTMLElement>(null);
  const [rect, setRect] = useState<CSSProperties>({});
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  useEffect(() => { setOffset({ x: 0, y: 0 }); }, [item?.session]);
  useLayoutEffect(() => {
    const slot = item?.slot;
    if (floating || !slot) return;
    const position = () => {
      const box = slot.getBoundingClientRect();
      setRect({ left: box.left, top: box.top, width: box.width, height: box.height });
    };
    position();
    const observer = new ResizeObserver(position);
    observer.observe(slot);
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    return () => { observer.disconnect(); window.removeEventListener("scroll", position, true); window.removeEventListener("resize", position); };
  }, [item?.slot, floating]);
  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    // Native popovers sit above even the document viewer's maximum z-index and fullscreen layer.
    const raise = () => {
      if (!element.showPopover || !element.hasAttribute('popover')) return;
      if (element.matches(":popover-open")) element.hidePopover();
      if (floating) element.showPopover();
    };
    const scheduled = requestAnimationFrame(raise);
    document.addEventListener("fullscreenchange", raise);
    return () => { cancelAnimationFrame(scheduled); document.removeEventListener("fullscreenchange", raise); };
  }, [floating, item?.session, pathname]);
  if (!item) return null;
  const title = item.kind === "movie" ? item.title : `${item.channel.name} live`;
  const onDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    const box = frame.current?.getBoundingClientRect();
    if (!start || !box) return;
    const bottom = document.querySelector('.app-bottom-nav')?.getBoundingClientRect().top ?? window.innerHeight;
    const x = start.ox + event.clientX - start.x;
    const y = start.oy + event.clientY - start.y;
    setOffset({ x: Math.max(8 - (box.left - offset.x), Math.min(x, window.innerWidth - box.width - 8 - (box.left - offset.x))),
      y: Math.max(8 - (box.top - offset.y), Math.min(y, bottom - box.height - 8 - (box.top - offset.y))) });
  };
  return <aside ref={frame} popover={floating ? "manual" : undefined}
    aria-label={floating ? `Mini player: ${title}` : `Video player: ${title}`}
    className={`persistent-video-frame dark ${floating ? "persistent-video-floating" : "persistent-video-full"}`}
    style={floating ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : rect}>
    <div hidden={!floating} className="persistent-video-header" onPointerDown={onDown} onPointerMove={onMove}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
      <p>{title}</p><div onPointerDown={event => event.stopPropagation()}>
        <Button variant="ghost" size="icon" aria-label="Open full player" title="Open full player" onClick={() => router.history.push(item.href)}><Maximize2 /></Button>
        <Button variant="ghost" size="icon" aria-label="Close mini player" title="Close mini player" onClick={closeDock}><X /></Button>
      </div>
    </div>
    <div className="persistent-video-content"><Suspense fallback={null}>
      {item.kind === "movie" ? <MoviePlayback key={item.session} src={item.src} title={item.title} youtube={item.youtube} mini={floating} {...item.callbacks} />
        : <LiveTvPlayback key={item.session} channel={item.channel} mini={floating} {...item.callbacks} />}
    </Suspense></div>
  </aside>;
}