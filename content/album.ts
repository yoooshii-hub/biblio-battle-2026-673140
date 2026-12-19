export type Photo = { file: string; caption?: string; w: number; h: number };
export type Block = { type: 'text'; text: string } | { type: 'photos'; photos: Photo[] };
export type Tab = { name: string; heading: string; blocks: Block[] };

export const album = {
  title: "ビブリオバトル2026",
  subtitle: "本と人がつながる、田町の一日",
  dateLabel: '2026年11月10日',
  place: "田町",
  summary: "にちどくのビブリオバトル2026の様子です。",
  hero: { file: '1f47f31db73478d8a1aa01d1bd89df09.jpeg', w: 2731, h: 2048 },
};

export const tabs: Tab[] = [
  {
    name: "発表",
    heading: "発表",
    blocks: [
      { type: 'text', text: "会場では、発表者が一人ずつ前に立ち、自分のおすすめの本を紹介しました。手に本を持って見せながら話す姿が多く、スクリーンには本の表紙や紹介のスライドが映し出されています。" },
      { type: 'photos', photos: [{ file: "18c7097148ff610104989f9c4d6a308b.jpeg", caption: "本を手に、熱く語る発表者", w: 1170, h: 878 }, { file: "2a76565b0b553e31d4dffdc1e20a9004.jpeg", caption: "本を手に、熱く語る発表者！", w: 2048, h: 1536 }] },
      { type: 'text', text: "ある発表者は、2006年に出版された本の表紙をスクリーンに映し、手にした本を見せながら笑顔で語りかけていました。別の発表者は、スライドに書かれた言葉を手がかりに、本の内容や自分の思いを伝えていました。" },
      { type: 'photos', photos: [{ file: "068f54bccc8f4850a56c214a9b685f2d.jpeg", caption: "本を手に、想いを込めて紹介中！", w: 2048, h: 1536 }] },
      { type: 'photos', photos: [{ file: "5ee1e6ec8e6f8019f3dc2aff5f0f9bef.jpeg", caption: "おすすめの一冊を手に、熱く語ります！", w: 1169, h: 1559 }, { file: "53d14eea06a1a4f148aa84d60fb37b43.jpeg", caption: "「人を変えようとして疲れていませんか」発表中", w: 1169, h: 1559 }] },
      { type: 'text', text: "黄色い表紙の本を高く掲げて紹介する人や、「テクノロジカル・リパブリック」と題したスライドを背に、本を胸の前で持って話す人もいました。机の上にはノートパソコンが置かれ、木目調の壁に囲まれた落ち着いた会場で、それぞれの個性が光る発表が続きました。" },
      { type: 'photos', photos: [{ file: "25a85e57113fbe6154966f56837be9cb.jpeg", caption: "本を掲げて熱くおすすめ紹介！", w: 1170, h: 878 }, { file: "3b0dd2bcec868aa46137cb61de2c7749.jpeg", caption: "本の魅力を熱く語ります！", w: 2048, h: 1536 }, { file: "29f20237782271f8e79ab3e762e7e993.jpeg", caption: "本を手に、熱く語る発表者", w: 1169, h: 1559 }] },
    ],
  },
  {
    name: "対話",
    heading: "対話",
    blocks: [
      { type: 'text', text: "会場では、参加者のみなさんが椅子を丸く並べて座り、輪になって話し合いました。テーブルや椅子が置かれた明るい室内で、木目調の壁や床が落ち着いた雰囲気をつくっています。" },
      { type: 'photos', photos: [{ file: "635bfbf7514e15c9f95280ca51495071.jpeg", caption: "輪になって語り合うAI談義", w: 2731, h: 2048 }] },
      { type: 'text', text: "話題はこれからのAIについてです。手を挙げて話す人、うなずきながら耳を傾ける人、資料を手に持って聞く人など、それぞれの姿が見られます。" },
      { type: 'photos', photos: [{ file: "IMG_0552.JPEG", caption: "AIの未来を語り合う時間", w: 2364, h: 1330 }, { file: "e73ddfe9d2f706e7eeea41a7b42bcc4c.jpeg", caption: "AIについて、みんなで語り合いました", w: 2048, h: 1536 }] },
      { type: 'text', text: "ある場面では、前方のスクリーンに資料が映し出され、発表者が説明をしていました。部屋の中央にはプロジェクターも置かれています。" },
      { type: 'photos', photos: [{ file: "IMG_0556.JPEG", caption: "AIの未来を、みんなで語り合いました", w: 2364, h: 1330 }] },
      { type: 'text', text: "発表で終わらず、感じたことや考えたことを言葉にして交わす、対話の時間になりました。" },
    ],
  },
  {
    name: "集合写真",
    heading: "集合写真",
    blocks: [
      { type: 'text', text: "発表が終わったあと、みんなで集まって記念撮影をしました。前列では6人がしゃがみ、後列では7人が立って、全部で13人がカメラに向かって並んでいます。" },
      { type: 'photos', photos: [{ file: "1f47f31db73478d8a1aa01d1bd89df09.jpeg", caption: "みんな笑顔で、はいポーズ！", w: 2731, h: 2048 }] },
      { type: 'text', text: "親指を立てている人やピースサインをしている人もいて、笑顔のあふれる和やかな雰囲気です。後列の中には、手に小さなカードのようなものを持っている人もいました。" },
      { type: 'text', text: "シャツやジャケット姿の人、黒を基調にしたカジュアルな服装の人など、装いはさまざまです。木の床とガラス張りの壁が印象的な明るい空間で、いつも来てくれる人も初参加の人も、同じ一枚に収まっています。" },
      { type: 'photos', photos: [{ file: "IMG_0571.JPG", caption: "みんなで笑顔のパシャリ！", w: 2048, h: 1536 }] },
    ],
  },
  {
    name: "打ち上げ",
    heading: "打ち上げ",
    blocks: [
      { type: 'text', text: "バトルが終わったあとは、みんなで居酒屋に移動して打ち上げをしました。木の質感を生かした店内には、カラフルなランタンやタイのビールの看板、ポスターなどが飾られていて、にぎやかで気取らない雰囲気です。" },
      { type: 'photos', photos: [{ file: "707fe26bacb080afdf69b1d43a3828a1.jpeg", caption: "乾杯！笑顔あふれる打ち上げ", w: 2731, h: 2048 }] },
      { type: 'text', text: "テーブルにはグラスやジョッキのドリンク、お皿に盛られた料理が並んでいました。青い模様の小皿や箸も置かれ、みんなで料理をつまみながら楽しんでいる様子が伝わってきます。" },
      { type: 'photos', photos: [{ file: "IMG_0558.JPEG", caption: "料理を囲んで乾杯、笑顔いっぱい！", w: 1330, h: 2364 }] },
      { type: 'text', text: "カメラに向かってピースをしたり、手を振ったり、親指を立てたりと、写真の中は笑顔でいっぱいです。スーツ姿の人もカジュアルな服装の人もいて、それぞれ打ち解けた表情で席を囲んでいました。" },
      { type: 'photos', photos: [{ file: "fc9d0b2c37154c812188e3c48af3c315.jpeg", caption: "みんな笑顔で乾杯！楽しい打ち上げ", w: 2731, h: 2048 }] },
      { type: 'text', text: "発表の緊張がほぐれて、ゆっくりおしゃべりできた打ち上げの時間でした。" },
    ],
  },
];
