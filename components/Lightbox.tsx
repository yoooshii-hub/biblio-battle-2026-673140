'use client';

import { useEffect, useRef } from 'react';
import type { Photo } from '@/content/album';
import { photoPath } from '@/lib/assetPath';

type Props = { photos: Photo[]; index: number; onChange: (i: number) => void; onClose: () => void };

export default function Lightbox({ photos, index, onChange, onClose }: Props) {
  const startX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const prev = () => onChange((index - 1 + photos.length) % photos.length);
  const next = () => onChange((index + 1) % photos.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  });

  useEffect(() => closeBtn.current?.focus(), []);

  const ph = photos[index];
  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (startX.current === null) return;
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        startX.current = null;
      }}
    >
      <img src={photoPath(ph.file)} alt={ph.caption || ''} />
      {photos.length > 1 && (
        <>
          <button className="prev" onClick={prev} aria-label="前の写真">‹</button>
          <button className="next" onClick={next} aria-label="次の写真">›</button>
        </>
      )}
      <button className="close" ref={closeBtn} onClick={onClose} aria-label="閉じる">×</button>
      <div className="lbCap">
        {ph.caption ? `${ph.caption}  ` : ''}
        {index + 1} / {photos.length}
      </div>
    </div>
  );
}
