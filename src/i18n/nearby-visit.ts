import type { NearbyPlace } from './nearby-types';
import type { Locale } from './translations';

type Localized = readonly [string, string, string, string];
const locales: Record<Locale, 0 | 1 | 2 | 3> = { en: 0, fil: 1, ja: 2, zh: 3 };
const pick = (values: Localized, locale: Locale) => values[locales[locale]];

const visitTypes = {
  civic: [
    'Public square and waterfront heritage',
    'Pampublikong liwasan at pamana sa baybayin',
    '公共広場と港の歴史',
    '公共廣場與港區歷史'
  ],
  museum: [
    'Museum and historic interiors',
    'Museo at mga makasaysayang silid',
    '博物館・歴史的な室内',
    '博物館與歷史室內空間'
  ],
  faith: [
    'Place of worship and religious architecture',
    'Sambahan at arkitekturang panrelihiyon',
    '礼拝の場と宗教建築',
    '宗教建築與禮拜場所'
  ],
  memorial: [
    'Historic monument and outdoor views',
    'Bantayog at tanawin sa labas',
    '歴史記念物と屋外の眺め',
    '歷史紀念物與戶外觀景'
  ],
  street: [
    'Street life and local trade',
    'Buhay-kalye at lokal na kalakalan',
    '街歩きと地元の商い',
    '街區生活與地方商貿'
  ],
  upland: [
    'Hillside views and visitor grounds',
    'Tanawin sa burol at pasyalan',
    '山手の眺めと散策',
    '山坡景觀與園區散策'
  ],
  civicBuilding: [
    'Civic architecture and public services',
    'Arkitekturang sibiko at serbisyong pampubliko',
    '公共建築と市民サービス',
    '公共建築與城市服務'
  ],
  wildlife: [
    'Wildlife observation and learning',
    'Pagmamasid at pag-aaral tungkol sa hayop',
    '野生生物の観察と学習',
    '野生動物觀察與環境教育'
  ],
  waterfront: [
    'Waterfront walks and coastal views',
    'Paglalakad at tanawin sa baybayin',
    '水辺の散策と海の眺め',
    '海岸步行與水岸景觀'
  ],
  port: [
    'Working fish port and shoreline',
    'Aktibong pantalan ng isda at baybayin',
    '現役の漁港と海岸',
    '作業漁港與海岸聚落'
  ],
  rides: [
    'Amusement rides and family outings',
    'Mga sakayan at pasyal ng pamilya',
    '遊園地と家族のお出かけ',
    '遊樂設施與親子出遊'
  ]
} satisfies Record<string, Localized>;
type VisitType = keyof typeof visitTypes;

const slugsByType: Record<VisitType, string[]> = {
  civic: ['plaza-independencia', 'fuente-osmena-circle'],
  museum: [
    'national-museum-cebu',
    'casa-gorordo-museum',
    'yap-sandiego-ancestral-house',
    'jesuit-house-museum',
    'rizal-memorial-library-and-museum'
  ],
  faith: [
    'magellans-cross',
    'basilica-del-santo-nino',
    'cebu-metropolitan-cathedral',
    'cebu-taoist-temple',
    'bradford-memorial-church',
    'st-therese-shrine-lahug',
    'virgen-de-la-regla',
    'st-joseph-shrine-mandaue',
    'santa-teresa-church-talisay',
    'minglanilla-immaculate-heart-shrine'
  ],
  memorial: [
    'heritage-of-cebu-monument',
    'temple-of-leah',
    'mactan-shrine',
    'bantayan-sa-hari',
    'bagacay-point-lighthouse',
    'talisay-landing'
  ],
  street: ['colon-street', 'carbon-market'],
  upland: ['tops-cebu', 'original-sirao-garden'],
  civicBuilding: ['cebu-provincial-capitol'],
  wildlife: [
    'jumalon-butterfly-sanctuary',
    'olango-wildlife-sanctuary',
    'crocolandia'
  ],
  waterfront: [
    'marcelo-fernan-bridge',
    '10000-roses-cordova',
    'naga-cebu-boardwalk'
  ],
  port: ['tulay-fish-port'],
  rides: ['anjo-world']
};
const types = new Map(
  Object.entries(slugsByType).flatMap(([type, slugs]) =>
    slugs.map((slug) => [slug, type as VisitType] as const)
  )
);

const stays = {
  old: [
    'Stay in downtown Cebu near Pari-an or the basilica if the fort and old-town sights are your priority. You can start this stop on foot and return to your room before travelling farther south.',
    'Sa sentro ng Cebu malapit sa Pari-an o basilika magpalipas ng gabi kung pangunahing pakay ang kuta at lumang bayan. Maaari mong lakarin ang pasyalang ito at bumalik muna bago bumiyahe patimog.',
    '要塞と旧市街を中心に回るなら、パリアンやバシリカに近いセブ中心部が便利です。この見学先へ歩き、南へ移動する前に宿へ戻れます。',
    '若主攻堡壘和舊城步行線，可住在巴里安或聖嬰聖殿附近。先步行逛完老城，再回住宿處整理行李往南。'
  ],
  city: [
    'Use Cebu City as your base. Choose Lahug or the IT Park area for a dawn start toward the hills. For trips back to the fort, pick a hotel with a practical pick-up point on a main street.',
    'Gawing base ang Lungsod ng Cebu. Pumili ng Lahug o paligid ng IT Park para sa maagang biyahe sa kabundukan. Para sa pagbabalik sa kuta, pumili ng matutuluyang madaling sunduin sa pangunahing kalsada.',
    'セブ市内を拠点にし、早朝から山手へ向かうならラフグやITパーク周辺へ。要塞にも行く場合は、幹線道路で車を呼びやすい宿が便利です。',
    '以宿霧市作基地。打算早上上山，可以住拉胡格或 IT Park 一帶；要往返聖佩德羅堡，選靠主路、方便叫車的住宿。'
  ],
  metro: [
    'For several stops on the same side of the channel, stay on that side. Mandaue works for stops north of Cebu City; for Lapulapu or Cordova, use a Mactan base and put the fort on a separate day.',
    'Kung magkakasunod ang mga hintuan sa iisang panig ng kipot, doon din tumuloy. Puwede ang Mandaue para sa mga hintuan sa hilaga ng Cebu; sa Mactan naman para sa Lapulapu o Cordova, at sa ibang araw puntahan ang kuta.',
    '海峡の同じ側で数か所回るなら、その側に宿を取ります。セブ市北側はマンダウエ、ラプラプやコルドバはマクタン島を拠点にし、要塞は別の日に回れます。',
    '同一天有多個同岸景點，就住在海峽同側。宿霧市北邊可住曼達維；拉普拉普或科爾多瓦可住麥克坦島，堡壘排到另一天。'
  ],
  island: [
    'For Olango, stay on Mactan near your departure pier if you plan a day trip. If staying on Olango itself, arrange a ride from your lodging to the sanctuary and plan the return boat separately.',
    'Para sa isang araw sa Olango, tumuloy sa Mactan malapit sa pantalan ng alis. Kung sa Olango ka matutulog, mag-ayos ng sakay mula sa tinutuluyan patungo sa santuwaryo at planuhin nang hiwalay ang bangkang pabalik.',
    'オランゴ島を日帰りするなら、出港する桟橋に近いマクタン島の宿へ。島に泊まる場合は保護区までの足を手配し、帰りの船も別に計画します。',
    '奧蘭戈日遊可住在麥克坦島的出發碼頭附近。若住奧蘭戈島上，先安排住宿到保護區的車，再另行規劃回程船。'
  ],
  south: [
    'Base in south Cebu City for a single day trip. For a slower two-day coastal itinerary, look near the main road in Talisay or Minglanilla to simplify onward transport to Naga.',
    'Para sa isang araw sa timog, puwedeng tumuloy sa timog ng Lungsod ng Cebu. Kung dalawang araw sa baybayin, pumili ng malapit sa pangunahing kalsada sa Talisay o Minglanilla para madaling tumuloy sa Naga.',
    '日帰りならセブ市南部を拠点に。海岸線を二日で巡るなら、タリサイやミングラニラの幹線道路近くに泊まるとナガへの移動がしやすくなります。',
    '一日南遊，可住宿霧市南側。若打算用兩天走海岸線，可選塔利賽或明蘭尼拉主路旁的住宿，第二天往納加比較方便。'
  ]
} satisfies Record<string, Localized>;

const notices: Partial<Record<VisitType, Localized>> = {
  faith: [
    'Keep doorways and aisles clear. Step back during services, and follow the photography signs before taking interior pictures.',
    'Huwag harangan ang pinto at pasilyo. Magbigay-daan habang may pagsamba at sundin ang mga karatula bago kumuha ng larawan sa loob.',
    '扉と通路を空け、礼拝中は参列者に道を譲ります。堂内撮影は掲示に従ってください。',
    '保持門口與走道暢通。禮拜期間讓信眾優先，入內拍攝前先看現場標示。'
  ],
  wildlife: [
    'Stay on marked routes and use distance or a zoom lens to observe animals. Do not feed or touch wildlife unless staff are running a supervised programme.',
    'Manatili sa itinakdang daan at gumamit ng lente o tumingin mula sa malayo. Huwag pakainin o hawakan ang mga hayop maliban sa programang pinangangasiwaan ng kawani.',
    '指定された通路を歩き、野生生物は距離を取って観察します。職員が付き添うプログラム以外では餌を与えたり触れたりしないでください。',
    '走指定路線，用距離或長焦觀察動物。除了工作人員帶領的活動，請勿餵食或觸摸。'
  ],
  museum: [
    'Make room at stair landings and leave space for the group in front to move. Ask at the entrance where bags and indoor photography are allowed.',
    'Magbigay-daan sa hagdan at hayaang umusad ang grupo sa harap. Itanong sa pasukan kung saan maaaring magdala ng bag at kumuha ng larawan.',
    '階段の踊り場を空け、前のグループが進んでから移動します。荷物と撮影の扱いは入口で確認できます。',
    '樓梯轉角請留出通行空間，等前一組遊客走開再前進。入館時可詢問包袋和室內拍照規定。'
  ],
  port: [
    'Watch from the public road and leave the loading approach clear. Vehicles, workers and boats use this waterfront throughout the working day.',
    'Magmasid mula sa pampublikong daan at huwag harangan ang babaan ng kargamento. Ginagamit ng sasakyan, manggagawa at bangka ang baybayin habang may trabaho.',
    '公道から見学し、荷さばきの入口を空けます。作業時間中は車や作業員、船が行き交います。',
    '從公用道路觀察，讓出卸貨通道。港區作業時間會有車輛、工作人員與船艇往來。'
  ]
};

const pedestrianNotes: Localized = [
  'Use designated crossings and leave space at the entrance for people passing through. Choose a spot outside the main flow before stopping to read a marker or take photographs.',
  'Gamitin ang mga itinakdang tawiran at mag-iwan ng puwang sa pasukan. Pumuwesto sa gilid bago huminto para magbasa ng pananda o kumuha ng larawan.',
  '指定の横断箇所を利用し、入口では通り抜ける人に道を空けます。標識を読んだり撮影したりするときは、通行の流れから外れた場所へ移動します。',
  '使用指定行人穿越處，在入口留出通道。閱讀紀念標記或拍照前，先站到不妨礙通行的位置。'
];

const extraFacts: Record<
  string,
  { hours?: Localized; admission?: Localized; source: string }
> = {
  'casa-gorordo-museum': {
    hours: [
      'Monday–Saturday 09:00–17:00. Closed Sunday.',
      'Lunes–Sabado, 09:00–17:00. Sarado tuwing Linggo.',
      '月〜土曜 09:00〜17:00。日曜休館。',
      '週一至週六 09:00–17:00，週日休館。'
    ],
    admission: [
      '₱100 general admission.',
      '₱100 ang regular na tiket.',
      '一般入館料 ₱100。',
      '一般票 ₱100。'
    ],
    source: 'https://roavina.com/en/philippines/cebu/casa-gorordo'
  },
  'mactan-shrine': {
    admission: [
      'Free admission to the shrine grounds.',
      'Libre ang pasok sa bakuran ng dambana.',
      '記念広場は入場無料です。',
      '紀念園區免費參觀。'
    ],
    source: 'https://roavina.com/en/philippines/cebu/mactan-shrine'
  },
  'cebu-taoist-temple': {
    hours: [
      'Daily 08:00–17:00.',
      'Araw-araw, 08:00–17:00.',
      '毎日 08:00〜17:00。',
      '每日 08:00–17:00。'
    ],
    admission: [
      'Free admission. Follow the visitor directions posted at the entrance.',
      'Libre ang pasok. Sundin ang mga tagubilin sa pasukan.',
      '入場無料です。入口の案内に従って見学します。',
      '免費參觀，請遵守入口的遊客指引。'
    ],
    source: 'https://roavina.com/en/philippines/cebu/cebu-taoist-temple'
  }
};

const planningHours: Localized = [
  'Start with a daylight visit. Use the linked site information to plan any gated or indoor portion.',
  'Magplano ng pagbisita habang maliwanag. Gamitin ang nakaugnay na impormasyon kung papasok sa gusali o lugar na may tarangkahan.',
  '日中の訪問を基本にし、門内や屋内へ入る場合は案内リンクで公開時間を確認できます。',
  '行程安排在白天。需要進入有門禁的區域或室內，可先查看景點資訊連結。'
];
const planningFees: Localized = [
  'Use the visitor information for tickets and separately priced tours or activities.',
  'Gamitin ang impormasyon ng pasyalan para sa tiket at sa mga paglilibot o gawaing may hiwalay na bayad.',
  'チケットと別料金の案内があるツアーや体験は、施設の訪問情報をご覧ください。',
  '入場券、另行收費的導覽或體驗，請看景點訪客資訊。'
];
const staying = {
  en: {
    explore: 'Explore',
    type: 'Attraction type',
    stay: 'Where to stay',
    notes: 'Before you go',
    discover: 'Details to look for',
    stayQ: 'Where should I base myself for this visit?',
    timingQ: 'How should I plan the opening hours?',
    feeQ: 'How should I plan for admission?',
    ratingCta: 'See current visitor ratings'
  },
  fil: {
    explore: 'Tuklasin',
    type: 'Uri ng pasyalan',
    stay: 'Saan tutuloy',
    notes: 'Bago umalis',
    discover: 'Mga detalyeng pagmasdan',
    stayQ: 'Saan maginhawang tumuloy para sa pagbisitang ito?',
    timingQ: 'Paano ko planuhin ang oras ng pagbisita?',
    feeQ: 'Paano ko paghahandaan ang bayad sa pagpasok?',
    ratingCta: 'Tingnan ang kasalukuyang mga marka ng bisita'
  },
  ja: {
    explore: '見どころの概要',
    type: '施設の種類',
    stay: '宿泊エリア',
    notes: '訪問前の注意',
    discover: '現地で注目したい点',
    stayQ: 'どのエリアに泊まると便利ですか？',
    timingQ: '何時ごろに訪れるとよいですか？',
    feeQ: '入場料はどこで確認できますか？',
    ratingCta: '現在の口コミ評価を見る'
  },
  zh: {
    explore: '探索景點',
    type: '景點類型',
    stay: '住宿區域建議',
    notes: '遊覽須知',
    discover: '現場觀察重點',
    stayQ: '住在哪個區域最方便？',
    timingQ: '該如何安排參觀時間？',
    feeQ: '在哪裡查看門票費用？',
    ratingCta: '查看最新遊客評分'
  }
};
export const visitLabels = staying;

export function visitDetails(place: NearbyPlace, locale: Locale, area: number) {
  const type = types.get(place.slug) ?? 'civic';
  const p = place.translations[locale];
  const extra = extraFacts[place.slug];
  const stay =
    place.slug === 'olango-wildlife-sanctuary'
      ? stays.island
      : ([stays.old, stays.city, stays.metro, stays.south][area] ?? stays.old);
  return {
    type: pick(visitTypes[type], locale),
    stay: pick(stay, locale),
    notes: pick(notices[type] ?? pedestrianNotes, locale),
    hours: extra?.hours ? pick(extra.hours, locale) : p.hours,
    admission: extra?.admission ? pick(extra.admission, locale) : p.admission,
    hoursAdvice: pick(planningHours, locale),
    admissionAdvice: pick(planningFees, locale),
    source: extra?.source ?? place.source
  };
}
