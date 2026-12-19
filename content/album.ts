export type Photo = { file: string; caption?: string; w: number; h: number };
export type Block = { type: 'text'; text: string } | { type: 'photos'; photos: Photo[] };
export type Tab = { name: string; heading: string; blocks: Block[] };

export const album = {
  title: 'ビブリオバトル2026',
  subtitle: '本を語り、AIを語った夜',
  dateLabel: '2026年11月10日',
  place: '田町',
  summary: 'にちどくのビブリオバトル2026の様子です。',
  hero: { file: '1f47f31db73478d8a1aa01d1bd89df09.jpeg', w: 2731, h: 2048 },
};

const p = (file: string, w: number, h: number): Photo => ({ file, w, h });

export const tabs: Tab[] = [
  {
    name: '発表',
    heading: '発表',
    blocks: [
      { type: 'text', text: '参加者がそれぞれ、自分のおすすめの本を持って前に立ちました。' },
      { type: 'photos', photos: [p('068f54bccc8f4850a56c214a9b685f2d.jpeg', 2048, 1536)] },
      {
        type: 'photos',
        photos: [
          p('29f20237782271f8e79ab3e762e7e993.jpeg', 1169, 1559),
          p('53d14eea06a1a4f148aa84d60fb37b43.jpeg', 1169, 1559),
          p('5ee1e6ec8e6f8019f3dc2aff5f0f9bef.jpeg', 1169, 1559),
        ],
      },
      { type: 'text', text: '本を手に、その一冊の魅力を自分の言葉で紹介していきます。' },
      {
        type: 'photos',
        photos: [p('3b0dd2bcec868aa46137cb61de2c7749.jpeg', 2048, 1536), p('2a76565b0b553e31d4dffdc1e20a9004.jpeg', 2048, 1536)],
      },
      {
        type: 'photos',
        photos: [p('25a85e57113fbe6154966f56837be9cb.jpeg', 1170, 878), p('18c7097148ff610104989f9c4d6a308b.jpeg', 1170, 878)],
      },
    ],
  },
  {
    name: '対話',
    heading: '対話',
    blocks: [
      { type: 'text', text: '発表のあとは輪になって座り、これからのAIについても対話をしました。' },
      { type: 'photos', photos: [p('635bfbf7514e15c9f95280ca51495071.jpeg', 2731, 2048)] },
      {
        type: 'photos',
        photos: [
          p('IMG_0552.JPEG', 2364, 1330),
          p('IMG_0556.JPEG', 2364, 1330),
          p('e73ddfe9d2f706e7eeea41a7b42bcc4c.jpeg', 2048, 1536),
        ],
      },
    ],
  },
  {
    name: '集合写真',
    heading: '集合写真',
    blocks: [
      { type: 'text', text: '終わってからの集合写真です。' },
      { type: 'photos', photos: [p('1f47f31db73478d8a1aa01d1bd89df09.jpeg', 2731, 2048)] },
      { type: 'text', text: 'いつも来てくれる人、初参加の人、いろいろな人が集まりました。' },
      { type: 'photos', photos: [p('IMG_0571.JPG', 2048, 1536)] },
    ],
  },
  {
    name: '打ち上げ',
    heading: '打ち上げ',
    blocks: [
      { type: 'text', text: 'バトルが終わってから、みんなで打ち上げへ。' },
      { type: 'photos', photos: [p('707fe26bacb080afdf69b1d43a3828a1.jpeg', 2731, 2048)] },
      { type: 'text', text: 'おいしかった！' },
      {
        type: 'photos',
        photos: [p('fc9d0b2c37154c812188e3c48af3c315.jpeg', 2731, 2048), p('IMG_0558.JPEG', 1330, 2364)],
      },
    ],
  },
];
