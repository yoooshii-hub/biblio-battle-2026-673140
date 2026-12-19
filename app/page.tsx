import Hero from '@/components/Hero';
import Tabs from '@/components/Tabs';
import { album, tabs } from '@/content/album';

export default function Page() {
  return (
    <>
      <Hero />
      <Tabs tabs={tabs} />
      <footer>
        {album.title} ・ {album.dateLabel} {album.place}
      </footer>
    </>
  );
}
