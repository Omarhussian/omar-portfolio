"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import SnakeGame from "@/components/SnakeGame";
import { useKonamiCode } from "@/components/KonamiCode";
import type { PostMetadata } from "@/types/blog";
import type { ExhibitId } from "./types";
import { findExhibit } from "./exhibits";
import GalleryDialog from "./GalleryDialog";
import GalleryStage from "./GalleryStage";

interface GalleryProps {
  posts: PostMetadata[];
}

const VIEW_PARAM = "view";
/** history.state flag: this entry was pushed on top of the closed gallery. */
const PUSHED_KEY = "galleryPushed";

function parseView(search: { get(name: string): string | null }): ExhibitId | null {
  return findExhibit(search.get(VIEW_PARAM))?.id ?? null;
}

/** The URL right now; React state lags it because Next applies it in a transition. */
function currentView(): ExhibitId | null {
  return parseView(new URLSearchParams(window.location.search));
}

function urlFor(id: ExhibitId | null): string {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set(VIEW_PARAM, id);
  else url.searchParams.delete(VIEW_PARAM);
  return url.pathname + url.search + url.hash;
}

function wasPushed(): boolean {
  const state: unknown = window.history.state;
  return typeof state === "object" && state !== null && PUSHED_KEY in state;
}

// Next's own history state is never spread into these calls: its patched
// pushState/replaceState adds it, and skips syncing the router if it is present.
function replaceView(id: ExhibitId | null) {
  const state = id && wasPushed() ? { [PUSHED_KEY]: true } : {};
  window.history.replaceState(state, "", urlFor(id));
}

function noop() {}

function GalleryWithUrl({ posts }: GalleryProps) {
  const openId = parseView(useSearchParams());
  const isOpen = openId !== null;
  // The deep link this mount started from; later opens must not change it.
  const [initialId] = useState(openId);

  const rootRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const focusFrame = useRef(0);
  const goingBack = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      goingBack.current = false;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const open = useCallback((id: ExhibitId) => {
    if (goingBack.current) return;
    if (currentView()) {
      replaceView(id);
      return;
    }
    const active = document.activeElement;
    openerRef.current =
      active instanceof HTMLElement && active !== document.body ? active : null;
    window.history.pushState({ [PUSHED_KEY]: true }, "", urlFor(id));
  }, []);

  const close = useCallback(() => {
    // back() is async, so a second close must not go back twice.
    if (goingBack.current || !currentView()) return;
    if (wasPushed()) {
      goingBack.current = true;
      window.history.back();
    } else {
      // Direct deep link: there is no gallery entry behind us to return to.
      replaceView(null);
    }
  }, []);

  const openArcade = useCallback(() => {
    if (!currentView()) open("arcade");
  }, [open]);
  useKonamiCode(openArcade);

  const restoreFocus = useCallback(() => {
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    if (!opener || document.activeElement !== opener) {
      rootRef.current?.focus({ preventScroll: true });
    }
  }, []);

  // Runs for every way of closing, including browser Back. Waits a frame so
  // the stage has re-enabled its controls.
  useEffect(() => {
    if (!isOpen) return;
    cancelAnimationFrame(focusFrame.current);
    return () => {
      focusFrame.current = requestAnimationFrame(restoreFocus);
    };
  }, [isOpen, restoreFocus]);

  return (
    <div ref={rootRef} tabIndex={-1} className="relative h-dvh w-full outline-none">
      <GalleryStage openId={openId} onOpen={open} initialId={initialId} />
      {openId && openId !== "arcade" && (
        <GalleryDialog id={openId} posts={posts} onClose={close} onNavigate={open} />
      )}
      <SnakeGame isOpen={openId === "arcade"} onClose={close} />
    </div>
  );
}

export default function Gallery({ posts }: GalleryProps) {
  return (
    // Statically prerendered pages render this fallback, then the browser
    // renders the real tree with the URL known, so nothing can mismatch.
    <Suspense
      fallback={
        <div className="relative h-dvh w-full">
          <GalleryStage openId={null} onOpen={noop} initialId={null} />
        </div>
      }
    >
      <GalleryWithUrl posts={posts} />
    </Suspense>
  );
}
