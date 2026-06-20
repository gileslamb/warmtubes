'use client';

import { useEffect, useRef } from 'react';
import { LibraryItem } from '@/data/library';

type Props = {
  item: LibraryItem;
  onBack: () => void;
};

// Minimal typings for the bits of the YouTube IFrame API we use.
declare global {
  interface Window {
    YT?: {
      Player: new (el: HTMLElement, opts: unknown) => { destroy: () => void };
      PlayerState: { ENDED: number };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Load the IFrame API script once and resolve when window.YT is ready.
let apiReady: Promise<void> | null = null;
function loadYouTubeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (apiReady) return apiReady;

  apiReady = new Promise<void>((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  });
  return apiReady;
}

export default function Player({ item, onBack }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  // Keep latest onBack without re-running the player effect.
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  useEffect(() => {
    let player: { destroy: () => void } | null = null;
    let cancelled = false;

    loadYouTubeApi().then(() => {
      if (cancelled || !mountRef.current || !window.YT) return;

      player = new window.YT.Player(mountRef.current, {
        videoId: item.id,
        playerVars: {
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          controls: 1,
          autoplay: 1, // autoplay THIS chosen video only
          fs: 1,
        },
        events: {
          onStateChange: (e: { data: number }) => {
            // When the video ends, return to the grid. Never auto-advance.
            if (window.YT && e.data === window.YT.PlayerState.ENDED) {
              onBackRef.current();
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      try {
        player?.destroy();
      } catch {
        /* ignore */
      }
    };
  }, [item.id]);

  return (
    <div className="player">
      <div className="player-bar">
        <button className="back-btn" onClick={onBack} aria-label="Back to the menu">
          <span aria-hidden>←</span> Back
        </button>
        <span className="player-title">{item.title}</span>
      </div>
      <div className="player-stage">
        <div className="player-frame">
          {/* The API replaces this inner div with the player iframe. */}
          <div ref={mountRef} />
        </div>
      </div>
    </div>
  );
}
