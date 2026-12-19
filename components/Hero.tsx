import { album } from '@/content/album';
import { photoPath } from '@/lib/assetPath';

export default function Hero() {
  return (
    <header className="hero">
      <img src={photoPath(album.hero.file)} width={album.hero.w} height={album.hero.h} alt={`${album.title}の集合写真`} />
      <div className="heroText">
        <h1>{album.title}</h1>
        <div className="heroSub">
          <span>{album.subtitle}</span>
          <span className="meta">
            {album.dateLabel} {album.place}
          </span>
        </div>
      </div>
    </header>
  );
}
