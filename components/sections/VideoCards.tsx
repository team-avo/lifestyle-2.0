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
                <svg width="64" height="46" viewBox="0 0 68 48" aria-hidden="true">
                  <path
                    d="M66.5 7.5a8 8 0 0 0-5.6-5.7C56 0 34 0 34 0S12 0 7.1 1.8A8 8 0 0 0 1.5 7.5C0 12.4 0 24 0 24s0 11.6 1.5 16.5a8 8 0 0 0 5.6 5.7C12 48 34 48 34 48s22 0 26.9-1.8a8 8 0 0 0 5.6-5.7C68 35.6 68 24 68 24s0-11.6-1.5-16.5z"
                    fill="#f00"
                  />
                  <path d="M27 34l18-10-18-10z" fill="#fff" />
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
