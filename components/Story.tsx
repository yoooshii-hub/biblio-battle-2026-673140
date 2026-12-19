'use client';

import { useState } from 'react';
import type { Photo, Tab } from '@/content/album';
import { album } from '@/content/album';
import { thumbPath } from '@/lib/assetPath';
import Lightbox from './Lightbox';

export default function Story({ tab, index }: { tab: Tab; index: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const all: Photo[] = tab.blocks.flatMap((b) => (b.type === 'photos' ? b.photos : []));
  const dense = all.length > 20;
  let n = 0;

  return (
    <section className="chapter">
      <div className="chapHead">
        <span className="num">{index + 1}</span>
        <h2>{tab.heading}</h2>
      </div>
      {tab.blocks.map((b, bi) => {
        if (b.type === 'text') {
          return (
            <div className="para" key={bi}>
              {b.text.split('\n').map((line, li) => (
                <p key={li}>{line}</p>
              ))}
            </div>
          );
        }
        return (
          <div className={`group n${b.photos.length}${dense ? ' dense' : ''}`} key={bi}>
            {b.photos.map((ph) => {
              const at = n++;
              return (
                <figure key={ph.file}>
                  <button onClick={() => setOpen(at)} aria-label="写真を拡大する">
                    <img
                      src={thumbPath(ph.file)}
                      width={ph.w}
                      height={ph.h}
                      loading="lazy"
                      alt={ph.caption || `${album.title} ${tab.name} ${at + 1}`}
                    />
                  </button>
                  {ph.caption && <figcaption>{ph.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        );
      })}
      {open !== null && <Lightbox photos={all} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
