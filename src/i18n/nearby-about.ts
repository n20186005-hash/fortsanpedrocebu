import type { Locale } from './translations';

const copy = {
  en: {
    hoursQuestion: 'When can I visit?',
    admissionQuestion: 'Is admission charged?',
    heading: (name: string) => `About ${name}`,
    visit: 'Planning your visit',
    map: 'Address and directions',
    dropoff: 'What should I enter as my destination?',
    source: 'Where can I find visitor information?',
    sourceAnswer:
      'Use the visitor information link in the basic information section for the venue’s own guidance or its published listing.'
  },
  fil: {
    hoursQuestion: 'Kailan maaaring bumisita?',
    admissionQuestion: 'May bayad ba ang pagpasok?',
    heading: (name: string) => `Tungkol sa ${name}`,
    visit: 'Pagpaplano ng pagbisita',
    map: 'Adres at direksiyon',
    dropoff: 'Anong destinasyon ang ilalagay ko sa mapa?',
    source: 'Saan makikita ang impormasyon para sa bisita?',
    sourceAnswer:
      'Gamitin ang sanggunian sa bahagi ng pangunahing impormasyon para sa gabay ng pasyalan o sa nalathalang talaan nito.'
  },
  ja: {
    hoursQuestion: 'いつ訪問できますか？',
    admissionQuestion: '入場料はかかりますか？',
    heading: (name: string) => `${name}について`,
    visit: '訪問計画',
    map: '所在地と地図',
    dropoff: '地図アプリではどこを目的地に設定しますか？',
    source: '訪問案内はどこで確認できますか？',
    sourceAnswer:
      '基本情報の出典リンクから、施設の案内や掲載情報をご覧ください。'
  },
  zh: {
    hoursQuestion: '什麼時候可以參觀？',
    admissionQuestion: '入場需要付費嗎？',
    heading: (name: string) => `關於${name}`,
    visit: '遊覽建議',
    map: '地址與交通地圖',
    dropoff: '導航時該輸入哪個地點？',
    source: '在哪裡可以查看參觀資訊？',
    sourceAnswer: '可從基本資訊區的來源連結查看場館的訪客指南或公開介紹。'
  }
};

export const aboutCopy = copy;

export const management: Record<
  string,
  { names: Record<Locale, string>; url: string }
> = {
  'heritage-of-cebu-monument': {
    names: {
      en: 'Cebu City Government',
      fil: 'Pamahalaang Lungsod ng Cebu',
      ja: 'セブ市政府',
      zh: '宿霧市政府'
    },
    url: 'https://www.philstar.com/cebu-news/2011/06/06/693237/chac-parian-cant-collect-fees-tourists/'
  },
  'colon-street': {
    names: {
      en: 'Cebu City Government (street traffic and temporary closures)',
      fil: 'Pamahalaang Lungsod ng Cebu (trapiko at pansamantalang pagsasara ng kalye)',
      ja: 'セブ市政府（通りの交通と一時閉鎖を担当）',
      zh: '宿霧市政府（道路交通與臨時封閉管理）'
    },
    url: 'https://www.philstar.com/the-freeman/cebu-news/2025/10/15/2480050/alcover-slams-colon-night-market-operations-anew'
  },
  'anjo-world': {
    names: {
      en: 'Belmont One',
      fil: 'Belmont One',
      ja: 'ベルモント・ワン',
      zh: 'Belmont One'
    },
    url: 'https://www.sunstar.com.ph/amp/story/cebu/lifestyle/utzurrum-anjo-world-a-new-normal-park'
  }
};

export const background: Record<
  string,
  { text: Record<Locale, string>; url: string }
> = {
  'cebu-taoist-temple': {
    text: {
      en: 'The temple community organized on Leon Kilat Street in 1959 and moved to Beverly Hills in 1972. Its present hillside setting shapes how visitors approach the courtyards and halls.',
      fil: 'Nabuo ang pamayanan ng templo sa Leon Kilat Street noong 1959 at lumipat sa Beverly Hills noong 1972. Ang lokasyon sa burol ang humuhubog sa daan patungo sa mga liwasan at bulwagan.',
      ja: '寺院の共同体は1959年にレオン・キラト通りで組織され、1972年にビバリーヒルズへ移りました。現在は丘の斜面に沿って前庭や堂宇へ進みます。',
      zh: '道觀的社群於 1959 年在 Leon Kilat 街成立，1972 年遷至比佛利山。現址位於山坡上，前往庭院與殿宇時會經過不同高度的階梯和平臺。'
    },
    url: 'https://pssc.org.ph/wp-content/uploads/2024/01/The-Philippine-As-Home-FULL-PAPER.pdf#page=108'
  },
  'heritage-of-cebu-monument': {
    text: {
      en: 'Sculptor Eduardo Castrillo began the monument in 1996. The installation places its scenes of Cebu’s past in Pari-an, the old district visitors can continue exploring on foot.',
      fil: 'Sinimulan ng iskultor na si Eduardo Castrillo ang bantayog noong 1996. Nasa lumang distrito ng Pari-an ang mga tagpo ng kasaysayan ng Cebu; maaaring ipagpatuloy dito ang paglalakad.',
      ja: '彫刻家エドゥアルド・カストリージョは1996年に制作に着手しました。セブの歴史を表す像は旧市街のパリアンにあり、周辺も歩いて見て回れます。',
      zh: '雕塑家愛德華多・卡斯特里約於 1996 年開始創作。紀念碑把宿霧的歷史場景帶入巴里安老城，參觀後可以接著步行探索附近街區。'
    },
    url: 'https://www.philstar.com/cebu-news/2011/06/06/693237/chac-parian-cant-collect-fees-tourists/'
  },
  'naga-cebu-boardwalk': {
    text: {
      en: 'In February 2026 the city inaugurated the WaterLight Symphony, a musical seawater fountain at the center of the waterfront complex. It added an evening gathering point to the daytime promenade.',
      fil: 'Noong Pebrero 2026, pinasinayaan ng lungsod ang WaterLight Symphony, isang bukal na may musika at gumagamit ng tubig-dagat sa gitna ng pasyalang baybayin. Nagdagdag ito ng tagpuan sa gabi sa dati nang daanan sa araw.',
      ja: '2026年2月、市は海辺の施設の中心に海水を使う音楽噴水「ウォーターライト・シンフォニー」を開設しました。昼の散策路に夜の立ち寄り先が加わりました。',
      zh: '2026 年 2 月，納加市在海濱園區中央啟用 WaterLight Symphony 海水音樂噴泉，讓白天散步的海岸多了一處夜間聚集點。'
    },
    url: 'https://www.cebu.gov.ph/10275/city-of-naga-unveils-cebus-first-waterlight-symphony-fountain/'
  }
};
