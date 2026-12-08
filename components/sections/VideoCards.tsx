"use client";

import { useState } from "react";

export type Video = { id: string; title: string; channel: string };

/** Click-to-play YouTube cards. Nothing loads from YouTube's player until a click. */
export function VideoCards({ videos }: { videos: Video[] }) {
  const [playing, setPlaying] = useState<string[]>([]);

  return (
    <div className="vc-grid">
      {videos.map((v) =>
        playing.includes(v.id) ? (
          <div key={v.id} className="vc">
            <span className="vc-thumb">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                title={v.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </span>
            <h3>{v.title}</h3>
            <span className="vc-channel">{v.channel}</span>
          </div>
        ) : (
          <button
            key={v.id}
            type="button"
            className="vc"
            aria-label={`Play video: ${v.title}`}
            onClick={() => setPlaying((p) => [...p, v.id])}
          >
            <span className="vc-thumb" style={{ backgroundImage: `url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)` }}>
              <span className="vc-play">
                <svg width="60" height="60" viewBox="0 0 60 60" aria-hidden="true">
                  <circle cx="30" cy="30" r="30" fill="#fff" />
                  <path d="M25 20.5v19L40.5 30z" fill="#1f3742" />
                </svg>
              </span>
            </span>
            <h3>{v.title}</h3>
            <span className="vc-channel">{v.channel}</span>
          </button>
        )
      )}
    </div>
  );
}
