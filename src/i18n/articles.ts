import type { Locale } from './translations';

export interface ArticleSection {
  heading: string;
  paragraphs?: string[];
  items?: { name: string; text: string }[];
  steps?: readonly string[];
}

export interface ArticleTranslation {
  /** URL segment for this locale, e.g. /guides/fort-san-pedro-entrance-fee-guide/ */
  slug: string;
  /** <title> — kept under ~60 characters */
  title: string;
  /** meta description — kept under ~160 characters */
  description: string;
  h1: string;
  intro: string;
  sections: ArticleSection[];
  faq: { q: string; a: string }[];
  relatedLabel: string;
  updatedLabel: string;
  backToGuideLabel: string;
}

export interface Article {
  id: string;
  image: string;
  /** Key into `translations[locale].images` so the alt text is localized. */
  imageAltKey: 'courtyardAlt' | 'entranceAlt' | 'cannonAlt';
  datePublished: string;
  dateModified: string;
  translations: Record<Locale, ArticleTranslation>;
}

/**
 * Editorial guides. Each entry is one topic with a fully localized version per
 * locale; `slug` is localized so every language gets its own keyword-bearing URL.
 */
export const articles: Article[] = [
  {
    id: 'things-to-do-near-fort-san-pedro',
    image: '/images/fort-san-pedro-courtyard.jpg',
    imageAltKey: 'courtyardAlt',
    datePublished: '2026-09-19',
    dateModified: '2026-10-15',
    translations: {
      en: {
        slug: 'things-to-do-near-fort-san-pedro',
        title: 'Top 10 Things to Do in Cebu City Near Fort San Pedro',
        description:
          'A walkable half-day route through downtown Cebu: 10 stops starting at Fort San Pedro, from Magellan’s Cross and the Basilica to museums, markets and the seafront.',
        h1: 'Top 10 things to do in Cebu City near Fort San Pedro',
        intro:
          'Fort San Pedro is not an isolated stop — it sits inside the compact heritage core of downtown Cebu. Almost everything visitors want to see in the old city is within a short walk of the fort gate, which makes it the most efficient place to start a half-day route.',
        sections: [
          {
            heading: 'The 10 stops',
            items: [
              { name: '1. Fort San Pedro', text: 'The triangular coral-stone fort itself. Give it 45–90 minutes for the courtyard, the wall walk, the vintage cannons and the small museum.' },
              { name: '2. Plaza Independencia', text: 'Immediately outside the gate. A shaded green space that works as a rest stop and the natural starting line for the walking route.' },
              { name: '3. Magellan’s Cross', text: 'One of the most recognizable landmarks in Cebu, a few minutes on foot from the fort. The painted ceiling inside the kiosk is the detail most people miss.' },
              { name: '4. Basilica Minore del Santo Niño', text: 'The religious heart of old Cebu and the oldest church in the Philippines. Expect queues on Sundays and feast days.' },
              { name: '5. Cebu Metropolitan Cathedral', text: 'A short detour from the Basilica; its austere interior is a sharp contrast to the ornate basilica next door.' },
              { name: '6. National Museum of the Philippines – Cebu', text: 'On A. Pigafetta Street, the same street as the fort. Free-flowing context on Cebu’s pre-colonial and colonial past.' },
              { name: '7. Casa Gorordo Museum', text: 'A heritage house in the Parián district that shows how a wealthy Cebuano family lived in the 19th century.' },
              { name: '8. Parián district and Colon Street', text: 'The oldest street in the Philippines. Busy, hot and unglamorous, but it is the commercial spine that explains why the fort was built where it was.' },
              { name: '9. Downtown eateries and carinderias', text: 'Around the market and side streets you will find grilled seafood, Filipino barbecue, noodle dishes and cheap home-style rice meals.' },
              { name: '10. The seafront and Pier 1 area', text: 'The fort was built to watch this coastline. Walking the edge of the port district at the end of the route closes the loop historically and geographically.' }
            ]
          },
          {
            heading: 'How long does the route take?',
            paragraphs: [
              'Three to four hours covers the fort plus the heritage core at a relaxed pace. If you only have a morning, do Fort San Pedro, Plaza Independencia, Magellan’s Cross and the Basilica — that cluster alone takes about two hours.',
              'Adding the National Museum and Casa Gorordo turns it into a half day. Do not try to schedule exact transfer times between stops: downtown Cebu is dense, and crossings, queues and the heat will decide the pace.'
            ]
          },
          {
            heading: 'A suggested walking order',
            paragraphs: [
              'The stops above are listed by theme, but geography has its own logic. This order keeps every leg short and avoids doubling back:',
              '1. Fort San Pedro (45–90 min, start at opening time) → 2. Plaza Independencia (10 min, right outside the gate) → 3. Magellan’s Cross (5 min walk) → 4. Basilica Minore del Santo Niño (15–30 min) → 5. Cebu Metropolitan Cathedral (5 min detour from the Basilica) → 6. National Museum of the Philippines – Cebu (5 min, on A. Pigafetta Street) → 7. Casa Gorordo Museum (15 min into the Parián district) → 8. Parián and Colon Street (20–30 min, the historic spine) → 9. Downtown eateries and carinderias (lunch or a snack break) → 10. The seafront and Pier 1 area (15–20 min, closing the loop at the coastline the fort was built to watch).',
              'If you reverse the route, the museum and Casa Gorordo still work first thing — the seafront is simply the most natural place to end, because you can pick up a taxi or Grab there for the ride back to your hotel.'
            ]
          },
          {
            heading: 'Practical tips for the walk',
            paragraphs: [
              'Start early. The heritage core has limited shade and the midday heat is the main reason people cut the route short.',
              'Bring cash in small denominations. Entrance fees, offerings and market food are cash-first, and small bills are easier than cards at this end of town.',
              'Dress for churches. Shoulders and knees covered for the Basilica and the Cathedral; a light shirt or scarf solves the problem.',
              'Use a ride-hailing app for the first and last leg rather than walking from your hotel — arriving fresh matters more than the modest fare.'
            ]
          },
          {
            heading: 'Is there a UNESCO World Heritage Site near Cebu City?',
            paragraphs: [
              'No. Cebu City has no UNESCO World Heritage Site, and there is none in the surrounding province either. Travellers who search for one are usually looking for the Spanish-era heritage core described above.',
              'What Cebu does have is a dense cluster of nationally and locally protected structures — Fort San Pedro, Magellan’s Cross and the Basilica Minore del Santo Niño among them — protected under Philippine heritage law rather than UNESCO inscription.'
            ]
          }
        ],
        faq: [
          { q: 'Is Fort San Pedro worth visiting if I only have one day in Cebu City?', a: 'Yes, because of its location rather than its size. The fort itself takes under 90 minutes, but it puts you inside walking distance of Magellan’s Cross, the Basilica, the Cathedral and two museums.' },
          { q: 'Do I need a guide for this route?', a: 'No. The stops are close together and signposted, and the fort has interpretive panels. A guide adds historical depth but is not required to follow the route.' },
          { q: 'Is the downtown heritage area walkable and safe?', a: 'It is walkable and busiest during the day, which is when you should do it. Standard city precautions apply: keep valuables out of sight and be aware of traffic at crossings.' },
          { q: 'What should I wear when visiting the churches?', a: 'Cover shoulders and knees inside the Basilica Minore del Santo Niño and the Cebu Metropolitan Cathedral. Lightweight, breathable clothing works better than heavy fabrics in the Cebu heat.' }
        ],
        relatedLabel: 'More guides',
        updatedLabel: 'Updated',
        backToGuideLabel: 'Back to the Fort San Pedro guide'
      },
      fil: {
        slug: 'mga-pwedeng-gawin-malapit-sa-fort-san-pedro',
        title: 'Top 10 na Pwedeng Gawin sa Lungsod ng Cebu Malapit sa Fort San Pedro',
        description:
          'Isang kalahating araw na walking route sa downtown Cebu: 10 hinto mula sa Fort San Pedro — Magellan’s Cross, Basilica, mga museo, palengke at baywalk.',
        h1: 'Top 10 na pwedeng gawin sa Lungsod ng Cebu malapit sa Fort San Pedro',
        intro:
          'Hindi isolated na hinto ang Fort San Pedro — nasa loob ito ng compact na heritage core ng downtown Cebu. Halos lahat ng gustong makita ng mga bisita sa lumang lungsod ay nasa maikling lakad mula sa tarangkahan ng kuta, kaya ito ang pinaka-epektibong simula ng isang kalahating araw na ruta.',
        sections: [
          {
            heading: 'Ang 10 hinto',
            items: [
              { name: '1. Fort San Pedro', text: 'Ang mismong tatsulok na kuta na gawa sa batong-koral. Maglaan ng 45–90 minuto para sa courtyard, wall walk, mga lumang kanyon at maliit na museo.' },
              { name: '2. Plaza Independencia', text: 'Nasa labas mismo ng tarangkahan. May lilim na green space na mainam na pahingahan at natural na panimulang linya ng walking route.' },
              { name: '3. Magellan’s Cross', text: 'Isa sa mga pinakakilalang landmark sa Cebu, ilang minuto lamang mula sa kuta. Ang pinturang kisame sa loob ng kiosk ang madalas na hindi napapansin.' },
              { name: '4. Basilica Minore del Santo Niño', text: 'Ang relihiyosong puso ng lumang Cebu at pinakamatandang simbahan sa Pilipinas. Asahan ang pila tuwing Linggo at kapistahan.' },
              { name: '5. Cebu Metropolitan Cathedral', text: 'Maiksing detour mula sa Basilica; ang payak na interior nito ay malinaw na kaibahan sa ornate na basilica sa tabi nito.' },
              { name: '6. National Museum of the Philippines – Cebu', text: 'Nasa A. Pigafetta Street, kaparehong kalsada ng kuta. Nagbibigay ng malinaw na konteksto sa pre-kolonyal at kolonyal na nakaraan ng Cebu.' },
              { name: '7. Casa Gorordo Museum', text: 'Isang heritage house sa distrito ng Parián na nagpapakita ng pamumuhay ng isang mayamang pamilyang Cebuano noong ika-19 siglo.' },
              { name: '8. Distrito ng Parián at Colon Street', text: 'Ang pinakamatandang kalsada sa Pilipinas. Maingay, mainit at hindi kaakit-akit, ngunit ito ang komersyal na gulugod na nagpapaliwanag kung bakit doon itinayo ang kuta.' },
              { name: '9. Mga kainan at carinderia sa downtown', text: 'Sa paligid ng palengke at mga side street ay makikita ang inihaw na seafood, Filipino barbecue, pansit at murang lutong-bahay na rice meals.' },
              { name: '10. Baywalk at lugar ng Pier 1', text: 'Itinayo ang kuta upang bantayan ang baybaying ito. Ang paglakad sa gilid ng port district sa dulo ng ruta ay nagsasara ng loop sa aspetong historikal at heograpikal.' }
            ]
          },
          {
            heading: 'Gaano katagal ang ruta?',
            paragraphs: [
              'Tatlo hanggang apat na oras ay sapat para sa kuta at heritage core sa relaxed na bilis. Kung umaga lang ang oras mo, gawin ang Fort San Pedro, Plaza Independencia, Magellan’s Cross at Basilica — ang cluster na ito pa lang ay mga dalawang oras.',
              'Ang pagdagdag ng National Museum at Casa Gorordo ay gagawin itong kalahating araw. Huwag magtakda ng eksaktong oras sa pagitan ng mga hinto: siksik ang downtown Cebu, at ang mga tawiran, pila at init ang magdidikta ng bilis.'
            ]
          },
          {
            heading: 'Iminumungkahing pagkakasunod-sunod ng paglakad',
            paragraphs: [
              'Ang mga hinto sa itaas ay nakalista ayon sa tema, ngunit ang heograpiya ay may sariling lohika. Ang pagkakasunod na ito ay panatilihing maikli ang bawat segment at umiiwas sa pagbalik-balik:',
              '1. Fort San Pedro (45–90 min, simula sa opening time) → 2. Plaza Independencia (10 min, sa labas mismo ng tarangkahan) → 3. Magellan’s Cross (5 min na lakad) → 4. Basilica Minore del Santo Niño (15–30 min) → 5. Cebu Metropolitan Cathedral (5 min na detour mula sa Basilica) → 6. National Museum of the Philippines – Cebu (5 min, nasa A. Pigafetta Street) → 7. Casa Gorordo Museum (15 min papuntang distrito ng Parián) → 8. Parián at Colon Street (20–30 min, ang makasaysayang gulugod) → 9. Mga kainan at carinderia sa downtown (tanghalian o meryenda) → 10. Baywalk at lugar ng Pier 1 (15–20 min, pagtatapos sa baybaying bantayan ng kuta).',
              'Kung baliktarin ang ruta, gumagana pa rin ang museo at Casa Gorordo bilang unang hinto — ang seafront ay lamang ang pinaka-natural na pagtatapos, dahil doon makakakuha ng taxi o Grab pauwi sa hotel.'
            ]
          },
          {
            heading: 'Mga praktikal na tip sa paglakad',
            paragraphs: [
              'Simulan nang maaga. Limitado ang lilim sa heritage core at ang init sa tanghali ang pangunahing dahilan kung bakit pinapaikli ng mga tao ang ruta.',
              'Magdala ng cash sa maliliit na denominasyon. Ang entrance fee, mga offering at pagkain sa palengke ay cash-first, at mas madali ang maliliit na bill kaysa card sa bahaging ito ng lungsod.',
              'Magsuot nang angkop sa simbahan. Takpan ang balikat at tuhod sa Basilica at Cathedral; malulutas ng magaan na shirt o scarf ang problema.',
              'Gamitin ang ride-hailing app para sa unang at huling bahagi ng biyahe sa halip na maglakad mula sa hotel — mas mahalaga ang dumating nang hindi pagod kaysa sa maliit na pamasahe.'
            ]
          },
          {
            heading: 'May UNESCO World Heritage Site ba malapit sa Lungsod ng Cebu?',
            paragraphs: [
              'Wala. Ang Lungsod ng Cebu ay walang UNESCO World Heritage Site, at wala ring ganito sa karatig na probinsya. Ang mga naghahanap nito ay karaniwang ang heritage core mula sa panahon ng Espanyol na inilarawan sa itaas ang hinahanap.',
              'Ang mayroon ang Cebu ay isang siksik na cluster ng mga estrukturang protektado sa antas na national at local — kabilang ang Fort San Pedro, Magellan’s Cross at Basilica Minore del Santo Niño — na protektado sa ilalim ng batas sa pamana ng Pilipinas, hindi ng UNESCO inscription.'
            ]
          }
        ],
        faq: [
          { q: 'Sulit bang bisitahin ang Fort San Pedro kung isang araw lang sa Lungsod ng Cebu?', a: 'Oo, dahil sa lokasyon nito kaysa sa laki nito. Ang kuta mismo ay wala pang 90 minuto, ngunit inilalagay ka nito sa walking distance mula sa Magellan’s Cross, Basilica, Cathedral at dalawang museo.' },
          { q: 'Kailangan ba ng guide sa rutang ito?', a: 'Hindi. Magkakalapit ang mga hinto at may mga karatula, at may interpretive panel ang kuta. Ang guide ay nagdadagdag ng lalim sa kasaysayan ngunit hindi kailangan upang sundan ang ruta.' },
          { q: 'Ligtas ba at kayang lakarin ang downtown heritage area?', a: 'Kayang lakarin at pinaka-abala tuwing umaga, kaya ito ang pinakamainam na oras. Sundin ang karaniwang pag-iingat sa lungsod: ilayo ang mga mahahalagang gamit sa paningin at maging alerto sa trapiko sa mga tawiran.' },
          { q: 'Ano ang dapat isuot kapag bumibisita sa mga simbahan?', a: 'Takpan ang balikat at tuhod sa loob ng Basilica Minore del Santo Niño at Cebu Metropolitan Cathedral. Mas mainam ang magaan at preskong damit kaysa sa makakapal na tela sa init ng Cebu.' }
        ],
        relatedLabel: 'Higit pang gabay',
        updatedLabel: 'Na-update',
        backToGuideLabel: 'Bumalik sa gabay ng Fort San Pedro'
      },
      ja: {
        slug: 'sanpedoro-yousai-shuhen-kankou',
        title: 'サンペドロ要塞周辺のおすすめ観光スポット10選｜セブ市',
        description:
          'セブ市ダウンタウンを半日で歩くルート。サンペドロ要塞を起点に、マゼランクロス、サント・ニーニョ教会、博物館、市場、港まで徒歩で巡る10か所を紹介します。',
        h1: 'サンペドロ要塞周辺のおすすめ観光スポット10選',
        intro:
          'サンペドロ要塞は孤立した見どころではありません。セブ市ダウンタウンのコンパクトなヘリテージ地区のど真ん中にあります。旧市街で見たい場所のほとんどが要塞の門から徒歩圏内にあるため、半日のルートを始めるのに最も効率的な地点です。',
        sections: [
          {
            heading: '10か所のモデルルート',
            items: [
              { name: '1. サンペドロ要塞', text: 'サンゴ石で築かれた三角形の要塞そのもの。中庭、城壁の遊歩道、古い大砲、小さな博物館を見て回るなら45〜90分をみてください。' },
              { name: '2. プラザ・インデペンデンシア', text: '門のすぐ外にあります。日陰のある緑地で、休憩地点としても、ウォーキングルートの自然な出発点としても機能します。' },
              { name: '3. マゼランクロス', text: '要塞から徒歩数分、セブを代表するランドマークのひとつ。キオスク内部の天井画は、多くの人が見落とす見どころです。' },
              { name: '4. サント・ニーニョ・バシリカ', text: '旧市街セブの宗教的な中心であり、フィリピン最古の教会です。日曜日と祝祭日は行列を覚悟してください。' },
              { name: '5. セブ・メトロポリタン大聖堂', text: 'バシリカから少し寄り道した場所にあります。質素な内部は、隣の装飾的なバシリカとの鮮明な対照を見せます。' },
              { name: '6. フィリピン国立博物館 セブ館', text: '要塞と同じ A. Pigafetta Street にあります。セブの先コロニアル期と植民地時代の歴史への理解が深まります。' },
              { name: '7. カサ・ゴロルド博物館', text: 'パリアン地区にあるヘリテージハウスで、19世紀の裕福なセブの家族の暮らしを伝えています。' },
              { name: '8. パリアン地区とコロン・ストリート', text: 'フィリピン最古のストリート。騒がしく、暑く、華やかさはありませんが、なぜ要塞がこの場所に築かれたのかを説明する商業の背骨です。' },
              { name: '9. ダウンタウンの食堂とカリンデリア', text: '市場や路地の周辺には、焼き魚などのシーフード、フィリピンバーベキュー、麺料理、手頃な家庭的なご飯ものがあります。' },
              { name: '10. 海岸沿いとピエール1周辺', text: '要塞はこの海岸線を監視するために築かれました。ルートの最後に港地区の端を歩けば、歴史的にも地理的にもループが閉じます。' }
            ]
          },
          {
            heading: 'ルートにはどのくらいかかる？',
            paragraphs: [
              '要塞とヘリテージ地区をゆったり回るなら3〜4時間が目安です。午前中しかない場合は、サンペドロ要塞、プラザ・インデペンデンシア、マゼランクロス、バシリカに絞ってください。このまとまりだけで約2時間です。',
              '国立博物館とカサ・ゴロルドを足すと半日になります。各スポット間の正確な移動時間は見込まないでください。ダウンタウン・セブは密度が高く、横断、行列、暑さがペースを決めます。'
            ]
          },
          {
            heading: 'おすすめの徒歩ルート順',
            paragraphs: [
              '上のスポット一覧はテーマ順に並べていますが、地理には別の論理があります。この順序なら各区間が短く、引き返しも避けられます。',
              '1. サンペドロ要塞（45〜90分、開園直後がねらい目）→ 2. プラザ・インデペンデンシア（10分、門のすぐ外）→ 3. マゼランクロス（徒歩5分）→ 4. サント・ニーニョ・バシリカ（15〜30分）→ 5. セブ・メトロポリタン大聖堂（バシリカから徒歩5分の寄り道）→ 6. フィリピン国立博物館 セブ館（徒歩5分、A. Pigafetta Street）→ 7. カサ・ゴロルド博物館（パリアン地区へ徒歩15分）→ 8. パリアン地区とコロン・ストリート（20〜30分、歴史の背骨）→ 9. ダウンタウンの食堂とカリンデリア（昼食または軽食）→ 10. 海岸沿いとピエール1周辺（15〜20分、要塞が見守った海岸でループを締める）。',
              '逆順にしても、最初に博物館とカサ・ゴロルドを回る構成は成立します。最後に海側が最も自然な終点です——ホテルへのタクシーやGrabもそこで拾いやすいからです。'
            ]
          },
          {
            heading: '歩くときの実用ポイント',
            paragraphs: [
              '早めに出発しましょう。ヘリテージ地区は日陰が限られており、日中の暑さが旅程を短く切る主な理由になります。',
              '小額の現金を持参してください。入場料、献金、市場の食事は現金が基本で、この地域ではカードよりも小額紙幣がスムーズです。',
              '教会に合わせた服装を。バシリカと大聖堂では肩とひざを覆います。薄手のシャツやスカーフがあれば解決します。',
              'ホテルからの最初と最後の移動は徒歩ではなく配車アプリを使いましょう。わずかな運賃より、疲れていない状態で到着することの方が大切です。'
            ]
          },
          {
            heading: 'セブ市周辺にユネスコ世界遺産はありますか？',
            paragraphs: [
              'ありません。セブ市にはユネスコ世界遺産がなく、周辺の州にも存在しません。この条件で検索する旅行者の多くは、実際には上記のスペイン統治時代のヘリテージ地区を探しています。',
              'セブにあるのは、ユネスコの登録ではなくフィリピンの文化遺産法の下で保護される、国・地方レベルの保護建造物の密集したまとまりです。サンペドロ要塞、マゼランクロス、サント・ニーニョ・バシリカなどがこれにあたります。'
            ]
          }
        ],
        faq: [
          { q: 'セブ市に1日しかない場合、サンペドロ要塞は見る価値がありますか？', a: 'はい。規模ではなく立地が理由です。要塞そのものは90分以内で回れますが、マゼランクロス、バシリカ、大聖堂、2つの博物館へ徒歩圏内に身を置けます。' },
          { q: 'このルートにガイドは必要ですか？', a: '不要です。見どころは近接しており案内表示もあり、要塞には解説パネルがあります。ガイドは歴史的な深みを足してくれますが、ルートをたどるために必須ではありません。' },
          { q: 'ダウンタウンのヘリテージ地区は歩けますか？安全ですか？', a: '徒歩で回れ、日中が最も人通りが多いのでその時間帯に歩くのが最適です。一般的な都市での注意は必要です。貴重品は見えないようにし、横断時の交通に気をつけてください。' },
          { q: '教会を訪れる際の服装は？', a: 'サント・ニーニョ・バシリカとセブ・メトロポリタン大聖堂では、肩とひざを覆ってください。セブの暑さでは厚手よりも軽く通気性の良い服が適しています。' }
        ],
        relatedLabel: '他のガイド',
        updatedLabel: '更新日',
        backToGuideLabel: 'サンペドロ要塞のガイドに戻る'
      },
      zh: {
        slug: 'shengpeideluobao-zhoubian-jingdian',
        title: '宿霧聖佩德羅堡周邊必去景點 Top 10｜市區步行路線',
        description:
          '用半天走完宿霧老城區：以聖佩德羅堡為起點的 10 個景點，從麥哲倫十字架、聖嬰聖殿到博物館、市場與港邊，附所需時間與動線建議。',
        h1: '宿霧聖佩德羅堡周邊必去景點 Top 10',
        intro:
          '聖佩德羅堡不是一個孤立的景點，它位於宿霧市區緊湊的古蹟核心正中央。老城區裡旅客想看的東西，幾乎都在堡壘城門的步行範圍內，這也讓它成為半天行程最有效率的起點。',
        sections: [
          {
            heading: '10 個站點',
            items: [
              { name: '1. 聖佩德羅堡', text: '以珊瑚石築成的三角形堡壘本體。中庭、城牆步道、古砲與小型博物館走完約需 45–90 分鐘。' },
              { name: '2. 獨立廣場', text: '就在城門外。有遮蔭的綠地，既是休息點，也是步行路線最自然的起點。' },
              { name: '3. 麥哲倫十字架', text: '距堡壘步行數分鐘，是宿霧最具代表性的地標之一。亭內天花板上的彩繪，是大多數人會錯過的細節。' },
              { name: '4. 聖嬰聖殿', text: '老宿霧的宗教中心，也是菲律賓最古老的教堂。假日與慶典期間請預期人潮排隊。' },
              { name: '5. 宿霧主教座堂', text: '從聖殿稍微繞過去就到。簡樸的內部與隔壁華麗的聖殿形成鮮明對比。' },
              { name: '6. 菲律賓國家博物館宿霧分館', text: '位於 A. Pigafetta Street，與堡壘同一條街。可以更完整理解宿霧在前殖民與殖民時期的歷史。' },
              { name: '7. 哥羅多故居博物館', text: '位於 Parián 區的古宅博物館，展示 19 世紀富裕宿霧家族的生活方式。' },
              { name: '8. Parián 區與 Colon Street', text: '菲律賓最古老的街道。吵雜、炎熱也不怎麼好看，但它正是解釋堡壘為何蓋在這裡的商業動脈。' },
              { name: '9. 市中心餐館與 carinderia', text: '市場與巷弄周邊可以找到炭烤海鮮、菲律賓烤肉、麵食，以及便宜的家常飯菜。' },
              { name: '10. 海岸線與第一碼頭一帶', text: '堡壘當年就是為了監視這段海岸而建。在路線末端沿著港區邊緣走，能同時在歷史與地理上把這趟路線收尾。' }
            ]
          },
          {
            heading: '這條路線要多久？',
            paragraphs: [
              '以輕鬆的步調走完堡壘與古蹟核心，約需 3–4 小時。如果只有一個上午，就走聖佩德羅堡、獨立廣場、麥哲倫十字架與聖嬰聖殿——光是這一區就大約兩小時。',
              '再加上國家博物館與哥羅多故居，就會變成半天行程。不要預估各站之間的精確移動時間：市區密度很高，過馬路、排隊與炎熱會決定你的速度。'
            ]
          },
          {
            heading: '建議步行順序',
            paragraphs: [
              '上面的景點清單依主題排列，但地理有它自己的邏輯。依照這個順序，每一段路都短，也不用重複走回頭路：',
              '1. 聖佩德羅堡（45–90 分鐘，建議開園時抵達）→ 2. 獨立廣場（10 分鐘，就在城門外）→ 3. 麥哲倫十字架（步行 5 分鐘）→ 4. 聖嬰聖殿（15–30 分鐘）→ 5. 宿霧主教座堂（從聖殿步行 5 分鐘的繞路）→ 6. 菲律賓國家博物館宿霧分館（步行 5 分鐘，位於 A. Pigafetta Street）→ 7. 哥羅多故居博物館（前往 Parián 區步行 15 分鐘）→ 8. Parián 區與 Colon Street（20–30 分鐘，老城的商業動脈）→ 9. 市中心餐館與 carinderia（午餐或點心時間）→ 10. 海岸線與第一碼頭一帶（15–20 分鐘，在堡壘當年守望的海岸收尾）。',
              '若把順序反過來，先走博物館與哥羅多故居也一樣成立——海邊只是最自然的終點：從那裡搭計程車或 Grab 回飯店都方便。'
            ]
          },
          {
            heading: '步行實用建議',
            paragraphs: [
              '早點出發。古蹟核心遮蔭有限，正午的炎熱是多數人把行程縮短的主因。',
              '準備小額現金。門票、奉獻與市場小吃都以現金為主，在這一帶小鈔比刷卡方便。',
              '配合教堂穿著。進入聖嬰聖殿與主教座堂時請遮住肩膀與膝蓋，一件薄上衣或圍巾就能解決。',
              '頭尾兩段交通建議用叫車 App，不要從飯店走過來——省下那一點車費，不如讓自己不帶疲態抵達。'
            ]
          },
          {
            heading: '宿霧市附近有世界遺產嗎？',
            paragraphs: [
              '沒有。宿霧市沒有聯合國教科文組織世界遺產，周邊省份也沒有。會這樣搜尋的旅客，通常其實是在找上面所描述的西班牙時期古蹟核心。',
              '宿霧有的是一批受菲律賓國家與地方文化資產法保護的密集歷史建築——包括聖佩德羅堡、麥哲倫十字架與聖嬰聖殿——屬於菲律賓國內法規的保護，而非聯合國教科文組織的登錄。'
            ]
          }
        ],
        faq: [
          { q: '如果只在宿霧市停留一天，聖佩德羅堡值得去嗎？', a: '值得，原因在於位置而非規模。堡壘本身 90 分鐘內可以走完，但它讓你處於麥哲倫十字架、聖嬰聖殿、主教座堂與兩座博物館的步行範圍內。' },
          { q: '這條路線需要導遊嗎？', a: '不需要。各站距離很近且有指標，堡壘內也有解說牌。導遊能補充歷史深度，但不是走完路線的必要條件。' },
          { q: '市區古蹟一帶適合步行嗎？安全嗎？', a: '適合步行，日間人潮最多，也是建議行走的時段。請保持一般都市警覺：貴重物品不要外露，過馬路時留意車流。' },
          { q: '參觀教堂該怎麼穿？', a: '進入聖嬰聖殿與宿霧主教座堂時請遮住肩膀與膝蓋。在宿霧的炎熱氣候下，輕薄透氣的衣物比厚重的布料更合適。' }
        ],
        relatedLabel: '更多指南',
        updatedLabel: '更新日期',
        backToGuideLabel: '回到聖佩德羅堡指南'
      }
    }
  },
  {
    id: 'entrance-fee-visitor-guide',
    image: '/images/fort-san-pedro-entrance.jpg',
    imageAltKey: 'entranceAlt',
    datePublished: '2026-09-19',
    dateModified: '2026-10-15',
    translations: {
      en: {
        slug: 'fort-san-pedro-entrance-fee-guide',
        title: 'Fort San Pedro Entrance Fee, Hours & Visitor Guide',
        description:
          'Current Fort San Pedro entrance fee (₱50 regular, ₱40 student/senior), 8:00 AM–5:00 PM opening hours, how to get there from the airport or Pier 1, and how long to spend inside.',
        h1: 'Fort San Pedro: entrance fee, opening hours and visitor guide',
        intro:
          'This is the practical page: what the fort costs, when it is open, how to get there and how much time to allow. Fees and hours are listed as currently published, but they do change — confirm at the gate on the day of your visit.',
        sections: [
          {
            heading: 'Entrance fee',
            paragraphs: [
              'The regular entrance fee currently reported is ₱50. Students and senior citizens pay ₱40, and you will need a valid ID to claim the discounted rate.',
              'The ticket covers the courtyard, the wall walk, the vintage cannons and the small museum inside the fort. There is no separate museum charge reported. Bring cash in small bills — this is a cash-first ticket window.'
            ]
          },
          {
            heading: 'Where these prices and hours come from',
            paragraphs: [
              'The ₱50 regular and ₱40 student/senior figures are the currently reported values, drawn from local news coverage of the fort’s admission rates; the 8:00 AM–5:00 PM daily schedule follows the current listing. Both were last checked in October 2026.',
              'Fort San Pedro is a city-managed heritage site rather than a nationally ticketed attraction, so there is no single official online ticketing page. Treat the figures on this page as the working default and confirm at the gate before you pay.',
              'Discount eligibility: students and senior citizens pay the reduced rate with a valid ID. Other categories (for example children or group rates) are not published here — ask at the entrance on the day of your visit.'
            ]
          },
          {
            heading: 'Opening hours and the best time to visit',
            paragraphs: [
              'The current listing is 8:00 AM to 5:00 PM, daily. Holidays, special events and maintenance work can change this, so treat the hours as a default rather than a guarantee.',
              'Early morning is the most comfortable slot: cooler air, softer light on the coral-stone walls, and a quieter courtyard. Late afternoon works too, but you will share the ramparts with more people.'
            ]
          },
          {
            heading: 'How to get to Fort San Pedro',
            items: [
              { name: 'From Mactan-Cebu International Airport', text: 'Taxi or Grab straight to Fort San Pedro / Plaza Independencia is simplest. On a budget, take the MyBus to SM City Cebu, then a jeepney or ride-hail for the downtown leg.' },
              { name: 'Jeepney', text: 'Look for routes passing Plaza Independencia or the pier area; the 12I route is known to link SM City Cebu with the fort corridor. Confirm with the driver before boarding.' },
              { name: 'Taxi or Grab', text: 'Set the destination to “Fort San Pedro, A. Pigafetta Street”. For pickup, the edge of Plaza Independencia is often easier than the gate when it is crowded.' },
              { name: 'From Cebu Pier 1', text: 'The fort is next to the port district — a short walk or a quick ride, depending on your luggage and the heat.' }
            ]
          },
          {
            heading: 'How long to spend, and what to see',
            paragraphs: [
              'Most visitors spend 45 to 90 minutes. That is enough for the garden courtyard, the rampart walk, the cannons and the museum displays; add time if you like history or photography.',
              'The three bastions — La Concepción, Ignacio de Loyola and San Miguel — are the structural detail worth noticing, along with the coral-stone walls quarried from nearby waters.'
            ]
          },
          {
            heading: 'Practical tips before you go',
            paragraphs: [
              'Bring cash in small denominations and a valid ID if you are claiming a student or senior rate.',
              'There is no shade on much of the rampart walk, so water, a hat and sunscreen matter more here than at most city attractions.',
              'The lower courtyard is reasonably accessible, but some stairs and rampart sections have uneven stone. Take your time and ask for help if needed.',
              'Parking around Plaza Independencia is limited and fills quickly. Arriving early or using a ride-hailing app avoids the search.'
            ]
          }
        ],
        faq: [
          { q: 'How much is the entrance fee at Fort San Pedro?', a: '₱50 for regular admission, ₱40 for students and senior citizens with a valid ID. Fees can change — confirm at the entrance on the day.' },
          { q: 'What are the opening hours?', a: 'The current listing is 8:00 AM–5:00 PM daily, subject to change on holidays, during events, or for maintenance.' },
          { q: 'Is the museum included in the entrance fee?', a: 'Yes. No separate museum charge is reported; the ticket covers the courtyard, ramparts, cannons and the small museum inside the fort.' },
          { q: 'Are there restrooms inside the fort?', a: 'Yes. Public restrooms are available inside the fort complex.' },
          { q: 'Can I take photos inside?', a: 'Photography is generally allowed in the courtyard and museum areas, though some exhibits may restrict flash. Follow posted signs and staff instructions.' }
        ],
        relatedLabel: 'More guides',
        updatedLabel: 'Updated',
        backToGuideLabel: 'Back to the Fort San Pedro guide'
      },
      fil: {
        slug: 'fort-san-pedro-bayad-at-gabay',
        title: 'Fort San Pedro: Bayad, Oras at Gabay sa Pagbisita',
        description:
          'Kasalukuyang bayad sa Fort San Pedro (₱50 regular, ₱40 estudyante/senior), oras na 8:00 AM–5:00 PM, papunta mula airport o Pier 1, at kung gaano katagal manatili sa loob.',
        h1: 'Fort San Pedro: bayad, oras at gabay sa pagbisita',
        intro:
          'Ito ang praktikal na pahina: magkano ang kuta, kung kailan bukas, paano pumunta, at gaano katagal dapat manatili. Ang mga bayad at oras ay nakalista ayon sa kasalukuyang naipalathala, ngunit maaari itong magbago — kumpirmahin sa tarangkahan sa araw ng iyong pagbisita.',
        sections: [
          {
            heading: 'Bayad sa pagpasok',
            paragraphs: [
              'Ang kasalukuyang regular na entrance fee na iniulat ay ₱50. Ang mga estudyante at senior citizen ay nagbabayad ng ₱40, at kailangan ng valid ID para makuha ang may diskwentong halaga.',
              'Kasama na sa tiket ang courtyard, wall walk, mga lumang kanyon at ang maliit na museo sa loob ng kuta. Walang hiwalay na bayad sa museo na naiulat. Magdala ng cash sa maliliit na bill — cash-first ang ticket window dito.'
            ]
          },
          {
            heading: 'Saan galing ang mga halaga at oras na ito',
            paragraphs: [
              'Ang ₱50 regular at ₱40 estudyante/senior ay ang kasalukuyang iniuulat na halaga, mula sa lokal na balita tungkol sa bayad sa pagpasok ng kuta; ang 8:00 AM–5:00 PM araw-araw ay ayon sa kasalukuyang listahan. Huling na-check noong Oktubre 2026.',
              'Ang Fort San Pedro ay isang city-managed na heritage site, hindi isang nationally ticketed na atraksyon, kaya walang iisang opisyal na online ticketing page. Ituring ang mga numerong ito bilang default at kumpirmahin sa tarangkahan bago magbayad.',
              'Para sa diskwento: ang mga estudyante at senior citizen ay may mababang halaga kung may valid ID. Ang ibang kategorya (halimbawa, bata o grupo) ay hindi nailathala dito — magtanong sa pasukan sa araw ng iyong pagbisita.'
            ]
          },
          {
            heading: 'Oras ng pagbubukas at pinakamagandang oras ng pagbisita',
            paragraphs: [
              'Ang kasalukuyang listahan ay 8:00 AM hanggang 5:00 PM, araw-araw. Maaaring magbago ito dahil sa mga holiday, espesyal na event at maintenance, kaya ituring ang mga oras na ito bilang default, hindi garantiya.',
              'Ang maagang umaga ang pinakakomportableng oras: mas malamig na hangin, mas malambot na liwanag sa mga pader na batong-koral, at mas tahimik na courtyard. Pwede rin ang huling bahagi ng hapon, ngunit mas marami kang kasama sa ramparts.'
            ]
          },
          {
            heading: 'Paano pumunta sa Fort San Pedro',
            items: [
              { name: 'Mula sa Mactan-Cebu International Airport', text: 'Pinakasimple ang taxi o Grab nang diretso sa Fort San Pedro / Plaza Independencia. Kung tipid, sumakay ng MyBus papuntang SM City Cebu, pagkatapos ay jeepney o ride-hail papuntang downtown.' },
              { name: 'Jeepney', text: 'Maghanap ng mga rutang dumadaan sa Plaza Independencia o pier area; kilala ang rutang 12I na nag-uugnay sa SM City Cebu at fort corridor. Kumpirmahin sa drayber bago sumakay.' },
              { name: 'Taxi o Grab', text: 'Itakda ang destinasyon sa “Fort San Pedro, A. Pigafetta Street”. Para sa pickup, madalas na mas madali ang gilid ng Plaza Independencia kaysa sa tarangkahan kapag maraming tao.' },
              { name: 'Mula sa Cebu Pier 1', text: 'Ang kuta ay katabi ng port district — maikling lakad o mabilis na biyahe, depende sa iyong bagahe at sa init.' }
            ]
          },
          {
            heading: 'Gaano katagal manatili, at ano ang makikita',
            paragraphs: [
              'Karamihan ay gumugugol ng 45 hanggang 90 minuto. Sapat na ito para sa garden courtyard, rampart walk, mga kanyon at mga display ng museo; dagdagan ang oras kung mahilig ka sa kasaysayan o potograpiya.',
              'Ang tatlong balwarte — La Concepción, Ignacio de Loyola at San Miguel — ang detalyeng pang-estruktura na dapat pansinin, kasama ang mga pader na batong-koral na mina sa malapit na tubig.'
            ]
          },
          {
            heading: 'Mga praktikal na tip bago pumunta',
            paragraphs: [
              'Magdala ng cash sa maliliit na denominasyon at ng valid ID kung kukuha ka ng student o senior rate.',
              'Walang lilim sa malaking bahagi ng rampart walk, kaya mas mahalaga dito ang tubig, sombrero at sunscreen kaysa sa karamihan ng mga atraksyon sa lungsod.',
              'Ang mababang courtyard ay medyo accessible, ngunit ang ilang hagdan at bahagi ng ramparts ay may hindi pantay na bato. Maglaan ng oras at humingi ng tulong kung kinakailangan.',
              'Limitado ang paradahan sa paligid ng Plaza Independencia at mabilis mapuno. Ang pagdating nang maaga o paggamit ng ride-hailing app ay makakaiwas sa paghahanap ng slot.'
            ]
          }
        ],
        faq: [
          { q: 'Magkano ang entrance fee sa Fort San Pedro?', a: '₱50 para sa regular na pagpasok, ₱40 para sa mga estudyante at senior citizen na may valid ID. Maaaring magbago ang bayad — kumpirmahin sa pasukan sa mismong araw.' },
          { q: 'Ano ang oras ng pagbubukas?', a: 'Ang kasalukuyang listahan ay 8:00 AM–5:00 PM araw-araw, ngunit maaaring magbago tuwing holiday, kapag may event, o para sa maintenance.' },
          { q: 'Kasama ba sa entrance fee ang museo?', a: 'Oo. Walang hiwalay na bayad sa museo na naiulat; kasama na sa tiket ang courtyard, ramparts, mga kanyon at ang maliit na museo sa loob ng kuta.' },
          { q: 'May banyo ba sa loob ng kuta?', a: 'Oo. May pampublikong palikuran sa loob ng fort complex.' },
          { q: 'Pwede bang kumuha ng litrato sa loob?', a: 'Karaniwang pinapayagan ang pagkuha ng litrato sa courtyard at mga museo, bagaman maaaring bawalan ang flash sa ilang exhibit. Sundin ang mga nakapaskil na paunawa at tagubilin ng mga kawani.' }
        ],
        relatedLabel: 'Higit pang gabay',
        updatedLabel: 'Na-update',
        backToGuideLabel: 'Bumalik sa gabay ng Fort San Pedro'
      },
      ja: {
        slug: 'sanpedoro-yousai-nyujoryou-guide',
        title: 'サンペドロ要塞の入場料・営業時間・行き方｜セブ島',
        description:
          'サンペドロ要塞の最新入場料（一般₱50、学生・シニア₱40）、営業時間8:00〜17:00、空港・ピエール1からの行き方、滞在時間の目安をまとめました。',
        h1: 'サンペドロ要塞：入場料、営業時間、行き方',
        intro:
          'このページは実用情報に特化しています。料金、営業時間、行き方、滞在時間の目安をまとめました。料金と時間は現在報じられている内容ですが、変更される場合があります。訪問当日に入口でご確認ください。',
        sections: [
          {
            heading: '入場料',
            paragraphs: [
              '現在報じられている一般入場料は₱50です。学生とシニアは₱40で、割引を受けるには身分証明書が必要です。',
              'チケットには中庭、城壁の遊歩道、古い大砲、そして要塞内の小さな博物館が含まれます。博物館の別料金は報じられていません。小額紙幣の現金をご用意ください。この窓口は現金が基本です。'
            ]
          },
          {
            heading: 'これらの料金と営業時間の出典',
            paragraphs: [
              '一般₱50、学生・シニア₱40という数値は、地元報道で報じられている現在の入場料に基づきます。毎日8:00〜17:00という営業時間は現在の掲載情報に基づくもので、いずれも2026年10月に確認しました。',
              'サンペドロ要塞は国の統一格票体系ではなく市が管理するヘリテージサイトです。そのため公式のオンライン券売ページはなく、このページの数値は参考値として扱い、支払い前に入口でご確認ください。',
              '割引の対象：学生とシニアは有効な身分証明書があれば割引料金が適用されます。子ども料金や団体料金などの詳細はここでは案内していません。訪問当日に入口でお尋ねください。'
            ]
          },
          {
            heading: '営業時間とおすすめの時間帯',
            paragraphs: [
              '現在の案内は毎日8:00〜17:00です。祝日、特別イベント、メンテナンスで変更される場合があるため、この時間は既定値として扱い、確実なものとは考えないでください。',
              '早朝が最も快適です。空気が涼しく、珊瑚石の壁に当たる光が柔らかく、中庭も静かです。夕方も悪くありませんが、城壁は人出が増えます。'
            ]
          },
          {
            heading: 'サンペドロ要塞への行き方',
            items: [
              { name: 'マクタン・セブ国際空港から', text: 'タクシーまたはGrabでサンペドロ要塞／プラザ・インデペンデンシアへ直行するのが最も簡単です。節約するなら、MyBusでSM City Cebuへ行き、そこからジープニーまたは配車でダウンタウンへ。' },
              { name: 'ジープニー', text: 'プラザ・インデペンデンシアまたはピエール地区を通る路線を探してください。12I系統はSM City Cebuと要塞周辺を結ぶことで知られています。乗車前に運転手へご確認ください。' },
              { name: 'タクシーまたはGrab', text: '目的地は「Fort San Pedro, A. Pigafetta Street」に設定してください。乗車時は、混雑している場合、門の前よりもプラザ・インデペンデンシアの端の方が簡単なことが多いです。' },
              { name: 'セブ・ピエール1から', text: '要塞は港地区の隣にあります。荷物と暑さ次第で、短い徒歩または短時間の乗車で移動できます。' }
            ]
          },
          {
            heading: '滞在時間の目安と見どころ',
            paragraphs: [
              '多くの訪問者は45〜90分を過ごします。庭の中庭、城壁の遊歩道、大砲、博物館の展示を回るには十分で、歴史や写真が好きな方はさらに時間をみてください。',
              'ラ・コンセプシオン、イグナシオ・デ・ロヨラ、サン・ミゲルの三つの稜堡は、近海で採れた珊瑚石の壁とともに、ぜひ注目したい構造上の見どころです。'
            ]
          },
          {
            heading: '出発前の実用ポイント',
            paragraphs: [
              '小額の現金と、学生・シニア料金を利用する場合は身分証明書をご持参ください。',
              '城壁の遊歩道には日陰がほとんどありません。市内の他の観光地よりも、水、帽子、日焼け止めが重要になります。',
              '下の中庭は比較的アクセスしやすいですが、階段や城壁の一部は石面が凹凸しています。時間に余裕を持ち、必要に応じて助けを求めてください。',
              'プラザ・インデペンデンシア周辺の駐車場は限られており、すぐに埋まります。早めに到着するか、配車アプリを使えば探す手間が省けます。'
            ]
          }
        ],
        faq: [
          { q: 'サンペドロ要塞の入場料はいくらですか？', a: '一般が₱50、身分証明書を提示できる学生とシニアが₱40です。料金は変更される可能性があるため、当日に入口でご確認ください。' },
          { q: '営業時間は何時から何時までですか？', a: '現在の案内は毎日8:00〜17:00です。祝日、イベント、メンテナンスにより変更される場合があります。' },
          { q: '入場料に博物館は含まれますか？', a: 'はい。博物館の別料金は報じられていません。チケットで中庭、城壁、大砲、そして要塞内の小さな博物館を見学できます。' },
          { q: '要塞内にトイレはありますか？', a: 'はい。要塞敷地内に公衆トイレがあります。' },
          { q: '内部で写真を撮ってもいいですか？', a: '中庭と博物館エリアでの撮影は一般的に許可されていますが、一部の展示ではフラッシュが制限される場合があります。掲示とスタッフの指示に従ってください。' }
        ],
        relatedLabel: '他のガイド',
        updatedLabel: '更新日',
        backToGuideLabel: 'サンペドロ要塞のガイドに戻る'
      },
      zh: {
        slug: 'shengpeideluobao-menpiao-gonglue',
        title: '宿霧聖佩德羅堡門票、營業時間與參觀攻略',
        description:
          '聖佩德羅堡最新門票（全票 ₱50、學生與長者 ₱40）、8:00–17:00 開放時間、從機場與第一碼頭出發的交通方式，以及建議停留時間。',
        h1: '聖佩德羅堡：門票、營業時間與參觀攻略',
        intro:
          '這一頁專注於實用資訊：門票多少、幾點開放、怎麼去、建議停留多久。票價與時間依目前公告整理，但仍可能變動——請在參觀當天於入口再次確認。',
        sections: [
          {
            heading: '門票價格',
            paragraphs: [
              '目前公告的全票為 ₱50。學生與長者為 ₱40，享優惠票需出示有效證件。',
              '門票已包含中庭、城牆步道、古砲與堡壘內的小型博物館，目前沒有公告額外的博物館費用。請準備小額現金——這個售票窗口以現金為主。'
            ]
          },
          {
            heading: '這些票價與開放時間的依據',
            paragraphs: [
              '全票 ₱50、學生與長者 ₱40 的數字來自當地新聞報導的現行門票價格；每日 8:00–17:00 的開放時間依目前公告資訊整理。兩者皆於 2026 年 10 月核對。',
              '聖佩德羅堡是由市政府管理的古蹟園區，並非全國統一售票的景點，因此沒有單一官方線上售票頁面。本頁數字請視為參考值，付款前務必在入口確認。',
              '優惠資格：學生與長者出示有效證件可享優惠票。其他類別（例如兒童或團體票價）此處未公告——請於參觀當天在入口詢問。'
            ]
          },
          {
            heading: '開放時間與最佳參觀時段',
            paragraphs: [
              '目前公告為每日 8:00–17:00。假日、特別活動與維護工程可能調整，請把這個時間視為預設值而非保證。',
              '清晨最舒適：空氣較涼、光照在珊瑚石牆上更柔和，中庭也較安靜。傍晚也可以，但城牆上的人會比較多。'
            ]
          },
          {
            heading: '怎麼到聖佩德羅堡',
            items: [
              { name: '從馬克坦－宿霧國際機場', text: '搭計程車或 Grab 直達聖佩德羅堡／獨立廣場最省事。想省錢可搭 MyBus 到 SM City Cebu，再轉吉普車或叫車前往市區。' },
              { name: '吉普車', text: '尋找行經獨立廣場或碼頭區的路線；12I 路線已知可連接 SM City Cebu 與堡壘一帶。上車前請向司機確認。' },
              { name: '計程車或 Grab', text: '目的地請設定「Fort San Pedro, A. Pigafetta Street」。人潮多時，在獨立廣場邊緣上車通常比在門口更容易。' },
              { name: '從宿霧第一碼頭', text: '堡壘緊鄰港區，視行李與天氣狀況，短程步行或搭車前往都很務實。' }
            ]
          },
          {
            heading: '建議停留時間與看點',
            paragraphs: [
              '多數旅客停留 45 到 90 分鐘。足以走完庭園中庭、城牆步道、古砲與博物館展覽；喜歡歷史或攝影的話可以再加時間。',
              '三座棱堡——La Concepción、Ignacio de Loyola 與 San Miguel——以及就近海域開採的珊瑚石牆面，是最值得留意的建築細節。'
            ]
          },
          {
            heading: '出發前的實用提醒',
            paragraphs: [
              '請準備小額現金；若要享學生或長者票價，請攜帶有效證件。',
              '城牆步道大多沒有遮蔭，水、帽子與防曬乳在這裡比多數市區景點更重要。',
              '下層中庭動線相對友善，但部分階梯與城牆段的石板高低不平。請放慢腳步，必要時請求協助。',
              '獨立廣場周邊車位有限且很快客滿。提早抵達或使用叫車 App 可以省下找車位的時間。'
            ]
          }
        ],
        faq: [
          { q: '聖佩德羅堡的門票多少錢？', a: '全票 ₱50，出示有效證件的學生與長者為 ₱40。票價可能調整，請於參觀當天在入口再次確認。' },
          { q: '開放時間是幾點？', a: '目前公告為每日 8:00–17:00，但假日、活動或維護期間可能變動。' },
          { q: '門票有包含博物館嗎？', a: '有。目前沒有公告額外的博物館費用，門票即可參觀中庭、城牆、古砲與堡壘內的小型博物館。' },
          { q: '堡壘內有洗手間嗎？', a: '有，堡壘園區內設有公共洗手間。' },
          { q: '裡面可以拍照嗎？', a: '中庭與博物館區域一般可以拍照，但部分展覽可能限制使用閃光燈。請遵守現場告示與工作人員指示。' }
        ],
        relatedLabel: '更多指南',
        updatedLabel: '更新日期',
        backToGuideLabel: '回到聖佩德羅堡指南'
      }
    }
  },
  {
    id: 'fort-san-pedro-history',
    image: '/images/fort-san-pedro-cannon.jpg',
    imageAltKey: 'cannonAlt',
    datePublished: '2026-10-15',
    dateModified: '2026-10-15',
    translations: {
      en: {
        slug: 'fort-san-pedro-history',
        title: 'Fort San Pedro History: From 1565 to Today | Cebu',
        description:
          'The documented history of Fort San Pedro in Cebu City: the 1565 wooden fort, the 18th-century coral-stone fortress with three bastions, Spanish and American colonial eras, World War II and modern conservation.',
        h1: 'The History of Fort San Pedro in Cebu City',
        intro:
          'Fort San Pedro is the oldest surviving Spanish-era structure in Cebu City and one of the oldest in the Philippines. This page walks through what is documented — the 1565 wooden fort, the 18th-century stone fortress, three centuries of colonial service, World War II and the modern restoration — and separates that record from the stories that have grown around the walls.',
        sections: [
          {
            heading: '1565: the first fort on this site',
            paragraphs: [
              'When Miguel López de Legazpi’s expedition arrived in Cebu in 1565 and founded the first permanent Spanish settlement in the Philippines, the new colony needed a defensible core. A simple wooden palisade fort was raised on the site that the stone fort occupies today.',
              'That first structure no longer survives, but its position mattered: it guarded the anchorage and the young settlement that would grow into Cebu City, at the edge of what is now Plaza Independencia.'
            ]
          },
          {
            heading: 'The 18th-century stone fortress',
            paragraphs: [
              'The wooden defenses were eventually replaced by a fortress in coral stone. The present stone fort is generally dated to 1738, making it one of the oldest surviving Spanish colonial military structures in the country.',
              'Its defining feature is the triangular plan, with a bastion at each corner: La Concepción, Ignacio de Loyola and San Miguel. The shape is a textbook example of trace italienne-era defensive design — angled walls that let defenders cover every face of the wall with fire, with no dead corners.',
              'The walls were built from coral stone quarried from nearby waters and set in lime mortar, giving the fort its pale, textured surface. The materials tie the building directly to Cebu’s own coastline.'
            ]
          },
          {
            heading: 'Spanish garrison to American barracks',
            paragraphs: [
              'For most of the Spanish period the fort served as a garrison, watching over the port district that made Cebu the administrative and commercial hub of the region.',
              'During the Philippine Revolution the fort was taken from its Spanish garrison in 1898, near the end of more than three centuries of colonial rule. When the Americans took over Cebu, the fort was absorbed into the Warwick Barracks complex and continued in military use into the first half of the 20th century.'
            ]
          },
          {
            heading: 'World War II and the zoo years',
            paragraphs: [
              'The fort saw garrison duty again during the Second World War, as Cebu City was occupied and then fought over. Wartime damage left the structure in poor condition.',
              'After the war, the courtyard was repurposed in a very different way: for a time it housed a small city zoo. Older Cebuano residents still remember that period, and the zoo-era layout explains some of the paths and planting beds visitors see today.'
            ]
          },
          {
            heading: 'From ruin to landmark: modern restoration',
            paragraphs: [
              'In the decades after the zoo years the fort was progressively restored and opened to the public as a garden courtyard, a small museum with Spanish-era artifacts, paintings and memorabilia, and a viewpoint on the old town.',
              'Today the fort is cared for as a public heritage site rather than a working military one. It is protected under Philippine heritage law alongside structures such as Magellan’s Cross and the Basilica Minore del Santo Niño — a national and local protection, not a UNESCO World Heritage inscription.'
            ]
          },
          {
            heading: 'Legend versus documented history',
            paragraphs: [
              'Local lore says a secret tunnel once ran from the fort toward the Santo Niño church area. No confirmed passage has ever been found, and historians treat it as folklore rather than fact — but the story endures as one of Cebu’s favorite what-ifs.',
              'Other commonly repeated claims — exact construction crews, hidden treasure, ghost sightings — sit in the same category. This guide sticks to what can be checked: settlement records, the fort’s physical fabric, and the documented sequence of colonial, wartime and civic uses described above.'
            ]
          },
          {
            heading: 'Sources for this history',
            items: [
              { name: 'Philippines Department of Tourism', text: 'beta.tourism.gov.ph — official tourism portal with background on Cebu’s Spanish-era sites.' },
              { name: 'Cebu City Government', text: 'cebucity.gov.ph — municipal information on downtown heritage structures.' },
              { name: 'National Museum of the Philippines', text: 'nationalmuseum.gov.ph — national context on Spanish-colonial era structures and artifacts.' },
              { name: 'Fort San Pedro Google Maps listing', text: 'maps.app.goo.gl/6fjF8nk4AbeGTdsB6 — current visitor information, photos and reviews.' }
            ]
          }
        ],
        faq: [
          { q: 'When was Fort San Pedro built?', a: 'The first wooden fort dates to 1565, when the first permanent Spanish settlement in the Philippines was founded in Cebu. The present stone fortress is generally dated to 1738.' },
          { q: 'Why is Fort San Pedro triangular?', a: 'The triangular plan with a bastion at each corner is a defensive design: it lets defenders cover every face of the walls with fire and eliminates dead corners. The three bastions are named La Concepción, Ignacio de Loyola and San Miguel.' },
          { q: 'What material was used to build the fort?', a: 'Coral stone quarried from nearby waters, set in lime mortar. The pale, textured walls still show those materials today.' },
          { q: 'Was Fort San Pedro used during World War II?', a: 'Yes. It saw garrison duty during the war, and wartime damage left the structure in poor condition. After the war the courtyard briefly housed a small city zoo before the fort was restored as a garden and museum.' },
          { q: 'Is it true there is a secret tunnel under Fort San Pedro?', a: 'No confirmed tunnel has ever been found. The story is local folklore, not documented history, though it remains one of Cebu’s favorite tales.' },
          { q: 'Is Fort San Pedro a UNESCO World Heritage Site?', a: 'No. The fort is protected under Philippine heritage law as a nationally and locally significant structure, but it has no UNESCO World Heritage inscription.' }
        ],
        relatedLabel: 'More guides',
        updatedLabel: 'Updated',
        backToGuideLabel: 'Back to the Fort San Pedro guide'
      },
      fil: {
        slug: 'kasaysayan-ng-fort-san-pedro',
        title: 'Kasaysayan ng Fort San Pedro: Mula 1565 Hanggang Ngayon',
        description:
          'Ang nakatalang kasaysayan ng Fort San Pedro sa Lungsod ng Cebu: ang 1565 na kutang kahoy, ang ika-18 siglong kuta ng batong-koral na may tatlong balwarte, panahon ng Espanya at Amerika, Ikalawang Digmaang Pandaigdig at modernong pagpapanatili.',
        h1: 'Ang Kasaysayan ng Fort San Pedro sa Lungsod ng Cebu',
        intro:
          'Ang Fort San Pedro ang pinakamatandang natirang istrukturang Spanish-era sa Lungsod ng Cebu at isa sa pinakamatanda sa Pilipinas. Nililista ng pahinang ito ang nakatala—ang 1565 na kutang kahoy, ang ika-18 siglong kutang bato, tatlong siglo ng kolonyal na paggamit, Ikalawang Digmaang Pandaigdig at modernong pagpapanumbalik—at hinihiwalay ang tala mula sa mga kuwentong umikot sa mga pader.',
        sections: [
          {
            heading: '1565: ang unang kuta sa lugar na ito',
            paragraphs: [
              'Nang dumating ang ekspedisyon ni Miguel López de Legazpi sa Cebu noong 1565 at itinatag ang unang permanenteng Spanish settlement sa Pilipinas, nangangailangan ang bagong kolonya ng depensiblong sentro. Isang simpleng palisadeng kutang kahoy ang itinayo sa lugar na tinutukulan ngayon ng kutang bato.',
              'Hindi na natirang istrukturang iyon, ngunit mahalaga ang pagkakalagay nito: binabantayan nito ang daungan at ang batang pamayanan na lalong lumaki bilang Lungsod ng Cebu, sa gilid ng tinatawag ngayong Plaza Independencia.'
            ]
          },
          {
            heading: 'Ang ika-18 siglong kutang bato',
            paragraphs: [
              'Ang mga depensang kahoy ay unti-unting pinalitan ng kutang yari sa batong-koral. Ang kasalukuyang kutang bato ay karaniwang itinuturing mula 1738, isa sa mga pinakamatandang natirang istrukturang militar ng panahon ng Espanya sa bansa.',
              'Ang tampok na katangian nito ay ang tatsulok na disenyo, na may balwarte sa bawat sulok: La Concepción, Ignacio de Loyola at San Miguel. Ang hugis ay klasikong halimbawa ng depensibong disenyo ng panahon ng trace italienne—mga anggulong pader na nagbibigay-daan sa mga depensor na masakop ang bawat mukha ng pader, walang patay na sulok.',
              'Ang mga pader ay gawa sa batong-koral na mina sa malapit na tubig at inilapat sa lime mortar, na nagbibigay sa kuta ng maputla at teksturadong ibabaw. Ang mga materyal ay direktang nag-uugnay sa dalampasigan ng Cebu.'
            ]
          },
          {
            heading: 'Mula sa garison ng Espanya sa barracks ng Amerika',
            paragraphs: [
              'Sa halos lahat ng panahon ng Espanya, nagsilbi ang kuta bilang garison, binabantayan ang port district na gumawa sa Cebu bilang administratibo at komersyal na sentro ng rehiyon.',
              'Sa panahon ng Rebolusyong Pilipino, kinuha ng mga rebolusyonaryong pwersa ang kuta mula sa garison ng mga Espanyol noong 1898, sa pagtatapos ng mahigit tatlong siglo ng kolonyal na pamamahala. Nang dumating ang mga Amerikano, isinama ang kuta sa kompleks ng Warwick Barracks at nagpatuloy sa paggamit na militar sa unang kalahati ng ika-20 siglo.'
            ]
          },
          {
            heading: 'Ikalawang Digmaang Pandaigdig at panahon ng zoo',
            paragraphs: [
              'Muling nagamit ang kuta bilang garison noong Ikalawang Digmaang Pandaigdig, habang inokupada at ipinaglaban ang Lungsod ng Cebu. Ang pinsala ng digmaan ay nag-iwan sa istrukturang nasirang kondisyon.',
              'Pagkatapos ng digmaan, ibang paraan ng paggamit ang ginawa sa courtyard: sa loob ng panahon ay naglalaman ito ng maliit na zoo ng lungsod. Natatandaan pa ng mga nakatatandang Cebuano ang panahong iyon, at ang layout noong panahon ng zoo ang nagpapaliwanag sa ilang landas at hardin na nakikita ngayon ng mga bisita.'
            ]
          },
          {
            heading: 'Mula sa guho sa landmark: modernong pagpapanumbalik',
            paragraphs: [
              'Sa mga dekada pagkatapos ng panahon ng zoo, unti-unting naipasa at binuksan ang kuta sa publiko bilang garden courtyard, maliit na museo na may mga artifact, pintura at memorabilia ng panahon ng Espanya, at tanawin sa lumang bayan.',
              'Ngayon, inaalagaan ang kuta bilang pampublikong heritage site at hindi na bilang aktibong istrukturang militar. Protektado ito sa ilalim ng batas sa pamana ng Pilipinas kasama ng mga istrukturang tulad ng Magellan’s Cross at Basilica Minore del Santo Niño—proteksyong national at lokal, hindi inscription ng UNESCO.'
            ]
          },
          {
            heading: 'Alamat kumpara sa nakatalang kasaysayan',
            paragraphs: [
              'Ayon sa alamat, dating may secret tunnel na mula sa kuta patungo sa lugar ng Santo Niño church. Walang kumpirmadong daanang natagpuan, at itinuturing ng mga historyador ito bilang alamat kaysa katotohanan—ngunit nananatili ang kuwento bilang isa sa paboritong “paano kung” ng Cebu.',
              'Ang ibang madadalas na ulit-ulit na mga claim—eksaktong mga manggagawa sa konstruksiyon, nakatagong kayamanan, mga multo—ay nasa parehong kategorya. Ang gabay na ito ay nananatili sa napapatunayan: mga tala ng pamayanan, pisikal na anyo ng kuta, at ang nakatalang pagkakasunod-sunod ng kolonyal, pandigma at sibikang paggamit na inilarawan sa itaas.'
            ]
          },
          {
            heading: 'Mga pinagmulan ng kasaysayang ito',
            items: [
              { name: 'Philippines Department of Tourism', text: 'beta.tourism.gov.ph — opisyal na tourism portal na may background sa mga Spanish-era na lugar sa Cebu.' },
              { name: 'Cebu City Government', text: 'cebucity.gov.ph — impormasyon ng munisipyo tungkol sa mga heritage structure sa downtown.' },
              { name: 'National Museum of the Philippines', text: 'nationalmuseum.gov.ph — pambansang konteksto sa mga istrukturang panahon ng kolonyal na Espanya.' },
              { name: 'Fort San Pedro sa Google Maps', text: 'maps.app.goo.gl/6fjF8nk4AbeGTdsB6 — kasalukuyang impormasyon sa pagbisita, larawan at review.' }
            ]
          }
        ],
        faq: [
          { q: 'Kailan itinayo ang Fort San Pedro?', a: 'Ang unang kutang kahoy ay mula 1565, nang itinatag ang unang permanenteng Spanish settlement sa Pilipinas sa Cebu. Ang kasalukuyang kutang bato ay karaniwang itinuturing mula 1738.' },
          { q: 'Bakit tatsulok ang Fort San Pedro?', a: 'Ang tatsulok na disenyo na may balwarte sa bawat sulok ay depensibong disenyo: nagbibigay-daan sa mga depensor na masakop ang bawat mukha ng pader at inaalis ang mga patay na sulok. Ang tatlong balwarte ay La Concepción, Ignacio de Loyola at San Miguel.' },
          { q: 'Anong materyal ang ginamit sa pagtatayo ng kuta?', a: 'Batong-koral na mina sa malapit na tubig, inilapat sa lime mortar. Makikita pa rin ngayon ang maputla at teksturadong pader na mula sa mga materyal na ito.' },
          { q: 'Nagamit ba ang Fort San Pedro noong Ikalawang Digmaang Pandaigdig?', a: 'Oo. Muling nagamit bilang garison noong digmaan, at ang pinsala ng digmaan ay nag-iwan sa istrukturang nasirang kondisyon. Pagkatapos ng digmaan, pansamantalang naging maliit na zoo ng lungsod ang courtyard bago ito naipasa bilang hardin at museo.' },
          { q: 'Totoo ba ang tunnel sa ilalim ng Fort San Pedro?', a: 'Walang kumpirmadong tunnel na natagpuan. Ang kuwento ay alamat, hindi nakatalang kasaysayan, bagama\'t nananatili itong isa sa paboritong kuwento ng Cebu.' },
          { q: 'UNESCO World Heritage Site ba ang Fort San Pedro?', a: 'Hindi. Protektado ang kuta sa ilalim ng batas sa pamana ng Pilipinas bilang makabuluhang istrukturang national at lokal, ngunit walang inscription sa UNESCO World Heritage.' }
        ],
        relatedLabel: 'Higit pang gabay',
        updatedLabel: 'Na-update',
        backToGuideLabel: 'Bumalik sa gabay ng Fort San Pedro'
      },
      ja: {
        slug: 'sanpedoro-yousai-rekishi',
        title: 'サンペドロ要塞の歴史｜1565年から現在まで',
        description:
          'セブ市サンペドロ要塞の歴史を史料でたどる：1565年の木造防御施設、三つの稜堡を持つ18世紀のサンゴ石の要塞、スペイン・米領時代、第二次世界大戦、そして現代の保存まで。',
        h1: 'セブ市サンペドロ要塞の歴史',
        intro:
          'サンペドロ要塞はセブ市に現存する最古のスペイン統治時代の建造物であり、フィリピン全体でも最古級です。このページでは史料で確認できる事柄——1565年の木造の要塞、18世紀の石造りの要塞、3世紀にわたる植民地時代の軍事的利用、第二次世界大戦、現代の修復——をたどり、壁にまつわる伝説と区別して紹介します。',
        sections: [
          {
            heading: '1565年：この地に築かれた最初の要塞',
            paragraphs: [
              '1565年にミゲル・ロペス・デ・レガスピの遠征隊がセブに到着し、フィリピン最初の恒久的なスペイン入植地を築いたとき、新しい入植地には防衛可能な中心が必要でした。現在の石造りの要塞がある場所に、簡素な木柵の要塞が築かれました。',
              'その最初の構造物は現存していませんが、その立地は重要でした。現在のプラザ・インデペンデンシアの縁にあったその地は、やがてセブ市へと発展する入植地とその锚泊地を見守る場所でした。'
            ]
          },
          {
            heading: '18世紀の石造りの要塞',
            paragraphs: [
              '木造の防衛施設は、やがてサンゴ石の要塞に置き換えられました。現在の石造りの要塞は一般に1738年のものとされ、国内に現存するスペイン植民地時代の軍事建造物として最古級です。',
              '最大の特徴は、三つの角に稜堡を持つ三角形状の平面です。稜堡の名はラ・コンセプシオン、イグナシオ・デ・ロヨラ、サン・ミゲル。この形状は、防御側が壁のすべての面を射撃でカバーでき、死角を作らない、いわゆるイタリア式城郭の要塞に典型的な防御設計です。',
              '壁は近くの海域で採れたサンゴ石と石灰モルタルで築かれ、要塞に淡く凹凸のある表情を与えています。建材そのものがセブの海岸線と結びついています。'
            ]
          },
          {
            heading: 'スペインの駐屯地から米軍の兵営へ',
            paragraphs: [
              'スペイン統治時代の大部分において、要塞は駐屯地として機能し、セブを地域の行政・商業の中心とした港地区を見守りました。',
              'フィリピン革命のさなか、1898年にスペイン駐屯軍から革命軍がこの要塞を奪取し、3世紀を超える植民地支配は終わりに向かいました。アメリカがセブを接管すると、要塞はウォリック・バラックス（Warwick Barracks）施設群に組み込まれ、20世紀前半まで軍用に使われ続けました。'
            ]
          },
          {
            heading: '第二次世界大戦と動物園の時代',
            paragraphs: [
              'セブ市が占領と争奪のただ中にあった第二次世界大戦でも、要塞は再び駐屯地として使われ、戦争による損傷で建造物は傷みました。',
              '戦後、中庭はまったく別の用途に転用されました。一時期、市営の小さな動物園が置かれていたのです。年配のセブ住民はその時代を覚えており、当時の配置が現在訪れる人が見る通路や花壇の名残を説明しています。'
            ]
          },
          {
            heading: '廃墟からランドマークへ：現代の修復',
            paragraphs: [
              '動物園の時代以降、要塞は段階的に修復され、庭の中庭、スペイン統治時代の遺物・絵画・記念品を展示する小さな博物館、そして旧市街を見渡せる場所として一般公開されてきました。',
              '現在、要塞は現役の軍事施設ではなく公共のヘリテージサイトとして保全されています。マゼランクロスやサント・ニーニョ・バシリカと同様、フィリピンの文化遺産法の下で保護される建造物であり、ユネスコ世界遺産の登録ではありません。'
            ]
          },
          {
            heading: '伝説と史料の区別',
            paragraphs: [
              '地元の言い伝えでは、かつて要塞からサント・ニーニョ教会方面へ秘密の隧道が伸びていたとされます。確認された通路は見つかっておらず、歴史家はこれを事実ではなく伝説として扱います。それでもセブで最も愛される「もしも」のひとつとして語り継がれています。',
              '建設者の詳細、埋められた財宝、幽霊の目撃など、よく繰り返される主張も同じ範疇です。当ガイドは確認できる事柄——入植の記録、要塞の実物の構造、そして上述の植民地・戦時・市民的利用の記録された経緯——に限定しています。'
            ]
          },
          {
            heading: 'この歴史の出典',
            items: [
              { name: 'フィリピン観光省', text: 'beta.tourism.gov.ph — セブのスペイン統治時代の史跡に関する公式観光ポータル。' },
              { name: 'セブ市政府', text: 'cebucity.gov.ph — ダウンタウンのヘリテージ建造物に関する市政情報。' },
              { name: 'フィリピン国立博物館', text: 'nationalmuseum.gov.ph — スペイン植民地時代の建造物と遺物に関する国家的な文脈。' },
              { name: 'Googleマップのサンペドロ要塞', text: 'maps.app.goo.gl/6fjF8nk4AbeGTdsB6 — 現在の訪問者情報、写真、レビュー。' }
            ]
          }
        ],
        faq: [
          { q: 'サンペドロ要塞はいつ建てられましたか？', a: '最初の木造の要塞は1565年、フィリピン最初の恒久的なスペイン入植地がセブに築かれた年に遡ります。現在の石造りの要塞は一般に1738年のものとされています。' },
          { q: 'なぜサンペドロ要塞は三角形なのですか？', a: '角ごとに稜堡を持つ三角形状は防御設計です。防御側が壁のすべての面を射撃でカバーでき、死角が生まれません。三つの稜堡はラ・コンセプシオン、イグナシオ・デ・ロヨラ、サン・ミゲルと名付けられています。' },
          { q: '要塞は何で造られましたか？', a: '近くの海域で採れたサンゴ石を石灰モルタルで固めて造られました。現在の淡く凹凸のある壁面にその素材が表れています。' },
          { q: '第二次世界大戦でサンペドロ要塞は使われましたか？', a: 'はい。戦中は再び駐屯地として使われ、戦争による損傷で建造物は傷みました。戦後、中庭は一時的に市営の小さな動物園となり、その後、庭園と博物館として修復されました。' },
          { q: 'サンペドロ要塞の地下に秘密の隧道があるという話は本当ですか？', a: '確認された隧道は見つかっていません。この話は史料ではなく地元の伝説です。それでもセブで語り継がれる「もしも」のひとつです。' },
          { q: 'サンペドロ要塞はユネスコ世界遺産ですか？', a: 'いいえ。要塞はフィリピンの文化遺産法の下で国・地方レベルで重要な建造物として保護されていますが、ユネスコ世界遺産の登録はありません。' }
        ],
        relatedLabel: '他のガイド',
        updatedLabel: '更新日',
        backToGuideLabel: 'サンペドロ要塞のガイドに戻る'
      },
      zh: {
        slug: 'shengpeideluobao-lishi',
        title: '聖佩德羅堡的歷史：從 1565 年至今',
        description:
          '以史料走讀宿霧市聖佩德羅堡：1565 年的木造防禦工事、擁有三座稜堡的 18 世紀珊瑚石要塞、西班牙與美國殖民時期、第二次世界大戰，以至當代修復與保護。',
        h1: '宿霧市聖佩德羅堡的歷史',
        intro:
          '聖佩德羅堡是宿霧市現存最古老的西班牙時期建築，也是全菲律賓最古老的建築之一。本頁依史料梳理可考的部分——1565 年的木造堡壘、18 世紀的石造要塞、三百年殖民時期的軍事用途、第二次世界大戰與當代修復——並把有據可查的紀錄與圍繞城牆生長的傳說區分開來。',
        sections: [
          {
            heading: '1565 年：此地上最早的堡壘',
            paragraphs: [
              '1565 年，米格爾·洛佩斯·德·黎牙實比的遠征隊抵達宿霧，建立菲律賓第一個永久西班牙聚落。新聚落需要一個可防禦的核心，於是在今日石堡所在的位置築起簡易的木柵堡壘。',
              '最初的木造結構已不復存在，但它的選址至關重要：它守護著後來發展為宿霧市的年輕聚落與船隻停泊處，位置就在今日獨立廣場的邊緣。'
            ]
          },
          {
            heading: '18 世紀的石造要塞',
            paragraphs: [
              '木造防線最終被珊瑚石堡壘取代。現存石堡一般推定建於 1738 年，是菲律賓現存最古老的西班牙殖民時期軍事建築之一。',
              '它最具辨識度的特徵是三角平面，三個角落各有一座稜堡：La Concepción、Ignacio de Loyola 與 San Miguel。這種形制是義大利式城郭（trace italienne）時代防禦設計的典型——斜牆讓防禦方能以火力覆蓋每一面牆體，不留死角。',
              '牆體以就近海域開採的珊瑚石拌石灰砂漿砌成，造就堡壘淡色而帶紋理的表面。建材本身就把這座建築與宿霧的海岸線連在一起。'
            ]
          },
          {
            heading: '從西班牙駐軍到美軍兵營',
            paragraphs: [
              '在西班牙統治的大部分時間裡，堡壘作為駐軍地使用，守望著使宿霧成為區域行政與商業樞紐的港區。',
              '菲律賓革命期間，1898 年革命軍從西班牙駐軍手中奪下堡壘，三百多年的殖民統治接近尾聲。美國接管宿霧後，堡壘被納入 Warwick Barracks 營區，軍務用途一路延續到 20 世紀上半葉。'
            ]
          },
          {
            heading: '第二次世界大戰與動物園歲月',
            paragraphs: [
              '第二次世界大戰期間，宿霧市歷經佔領與爭奪，堡壘再度承擔駐軍任務；戰火造成的損傷使建築年久失修。',
              '戰後，中庭被賦予截然不同的用途：一度作為宿霧市的小型動物園。較年長的宿霧人仍記得那段歲月，而當年的配置也解釋了今日園區中部分步道與花床的由來。'
            ]
          },
          {
            heading: '從荒廢到地標：當代修復',
            paragraphs: [
              '動物園時代結束後的數十年間，堡壘逐步修復，並以庭園中庭、展示西班牙時期文物、畫作與紀念物的小型博物館，以及俯瞰舊城區的觀景點之姿對外開放。',
              '今天，堡壘以公共文化資產的身分受到維護，而非運作中的軍事設施。它與麥哲倫十字架、聖嬰聖殿等同受菲律賓文化遺產法保護——屬於國家與地方層級的保護，而非聯合國教科文組織的世界遺產登錄。'
            ]
          },
          {
            heading: '傳說與史料的分界',
            paragraphs: [
              '在地相傳，過去有一條秘密隧道從堡壘通往聖嬰教堂一帶。至今未曾發現任何已確認的通道，歷史學者將其視為傳說而非史實——但它依然是宿霧最受歡迎的「如果當初」之一。',
              '其他常被轉述的說法——確切的施工隊伍、埋藏的寶藏、靈異目擊——也屬於同一範疇。本指南只採用可查證的內容：聚落紀錄、堡壘實體構造，以及上述殖民、戰時與市民使用的可考沿革。'
            ]
          },
          {
            heading: '本頁歷史的出處',
            items: [
              { name: '菲律賓觀光部', text: 'beta.tourism.gov.ph — 官方觀光入口，提供宿霧西班牙時期史跡背景。' },
              { name: '宿霧市政府', text: 'cebucity.gov.ph — 市府資訊，涵蓋市中心古蹟建築。' },
              { name: '菲律賓國家博物館', text: 'nationalmuseum.gov.ph — 西班牙殖民時期建築與文物的國家級脈絡。' },
              { name: 'Google 地圖上的聖佩德羅堡', text: 'maps.app.goo.gl/6fjF8nk4AbeGTdsB6 — 最新參觀資訊、照片與評論。' }
            ]
          }
        ],
        faq: [
          { q: '聖佩德羅堡是什麼時候建的？', a: '最早的木造堡壘可追溯到 1565 年，即菲律賓第一個永久西班牙聚落於宿霧建立的年份；現存石堡一般推定建於 1738 年。' },
          { q: '聖佩德羅堡為什麼是三角形？', a: '三角平面搭配三座稜堡是防禦設計：防守方可以火力覆蓋每一面牆，消除死角。三座稜堡名為 La Concepción、Ignacio de Loyola 與 San Miguel。' },
          { q: '堡壘是用什麼材料蓋的？', a: '以就近海域開採的珊瑚石拌石灰砂漿砌成。今日淡色帶紋理的牆面仍可見這些材料。' },
          { q: '第二次世界大戰期間聖佩德羅堡有被使用嗎？', a: '有。戰時再度作為駐軍使用，戰火損傷使建築失修。戰後中庭一度作為宿霧市小型動物園，之後才修復為花園與博物館。' },
          { q: '聖佩德羅堡地下真的有秘密隧道嗎？', a: '至今未曾發現已確認的隧道。這個故事屬於在地傳說而非史料，儘管它仍是宿霧最受歡迎的鄉野傳說之一。' },
          { q: '聖佩德羅堡是世界遺產嗎？', a: '不是。堡壘依菲律賓文化遺產法作為國家與地方重要建築受到保護，但沒有聯合國教科文組織世界遺產登錄。' }
        ],
        relatedLabel: '更多指南',
        updatedLabel: '更新日期',
        backToGuideLabel: '回到聖佩德羅堡指南'
      }
    }
  }
];

const translationsBasePath = (locale: Locale): string => (locale === 'en' ? '/' : `/${locale}/`);

/** Site-relative path for an article in a given locale, e.g. /ja/guides/<slug>/ */
export const articlePath = (locale: Locale, article: Article): string =>
  `${translationsBasePath(locale)}guides/${article.translations[locale].slug}/`;

export const findArticleBySlug = (locale: Locale, slug: string): Article | undefined =>
  articles.find((article) => article.translations[locale].slug === slug);
