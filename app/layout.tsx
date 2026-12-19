import type { Metadata } from 'next';
import { Zen_Kaku_Gothic_New, Noto_Sans_JP } from 'next/font/google';
import { album } from '@/content/album';
import { assetPath } from '@/lib/assetPath';
import './globals.scss';

const head = Zen_Kaku_Gothic_New({ weight: ['700', '900'], subsets: ['latin'], variable: '--font-head', display: 'swap' });
const body = Noto_Sans_JP({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-body', display: 'swap' });

const ogImage = { url: assetPath('/og-image.jpg'), width: 1200, height: 630, alt: album.title };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: album.title,
  description: album.summary,
  openGraph: { title: album.title, description: album.summary, type: 'website', images: [ogImage] },
  twitter: { card: 'summary_large_image', title: album.title, description: album.summary, images: [ogImage.url] },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  icons: { icon: assetPath('/favicon.ico'), apple: assetPath('/apple-icon.png') },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
