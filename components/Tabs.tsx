'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Tab } from '@/content/album';
import Story from './Story';

export default function Tabs({ tabs }: { tabs: Tab[] }) {
  const [cur, setCur] = useState(0);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const read = () => {
      const m = /^#tab-(\d+)$/.exec(window.location.hash);
      const i = m ? Number(m[1]) - 1 : 0;
      setCur(i >= 0 && i < tabs.length ? i : 0);
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [tabs.length]);

  const go = useCallback((i: number, toTop: boolean) => {
    setCur(i);
    history.replaceState(null, '', `#tab-${i + 1}`);
    if (toTop) {
      window.scrollTo({ top: 0 });
    } else if (bar.current) {
      const y = bar.current.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > y) window.scrollTo({ top: y });
    }
  }, []);

  if (tabs.length === 1) return <Story tab={tabs[0]} index={0} />;

  const next = tabs[cur + 1];
  return (
    <>
      <div className="tabbar" role="tablist" ref={bar}>
        {tabs.map((t, i) => (
          <button key={t.name} role="tab" aria-selected={i === cur} onClick={() => go(i, false)}>
            {t.name}
          </button>
        ))}
      </div>
      <main role="tabpanel">
        <Story key={cur} tab={tabs[cur]} index={cur} />
        {next && (
          <div className="nextTab">
            <button onClick={() => go(cur + 1, true)}>次は「{next.name}」</button>
          </div>
        )}
      </main>
    </>
  );
}
