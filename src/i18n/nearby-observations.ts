import type { Locale } from './translations';

const observations: Record<string, [string, string, string, string]> = {
  'plaza-independencia': [
    'Walk from the fort toward the former customs house. The two buildings frame the square and give you an easy way to read the waterfront’s military and commercial history.',
    'Maglakad mula sa kuta patungo sa dating adwana. Nasa magkabilang panig ng liwasan ang dalawang gusaling nagpapakita ng kasaysayang militar at pangkalakalan ng daungan.',
    '要塞から旧税関へ歩くと、広場を挟んだ二つの建物から港の軍事と交易の歴史が見えてきます。',
    '從堡壘走向舊海關，兩座建築分立廣場周邊，正好把港區的防禦與貿易歷史連起來。'
  ],
  'national-museum-cebu': [
    'Before entering, face the building from the plaza and pick out the rhythm of the window bays. Then look back from the entrance to see how close the former customs house stood to the port.',
    'Bago pumasok, tingnan mula sa liwasan ang sunod-sunod na mga bintana. Sa pasukan, lumingon upang makita kung gaano kalapit sa daungan ang dating adwana.',
    '入館前に広場から窓の並びを眺め、入口で振り返って旧税関と港の位置関係を見てみましょう。',
    '進館前先從廣場看窗列的節奏，再從入口回望港區，理解舊海關為何設在這裡。'
  ],
  'magellans-cross': [
    'The pavement outside lets you see the pavilion’s shape. Once inside, look up from the cross to the ceiling paintings and leave the doorway clear for the next group.',
    'Makikita sa labas ang hugis ng buong pavilion. Sa loob, sundan ng tingin ang krus hanggang sa mga pinta sa kisame at huwag harangan ang pintuan.',
    '外から建物の輪郭を見てから、中で十字架の上の天井画に目を向けます。出入口では立ち止まりすぎないようにしましょう。',
    '先在亭外看整體輪廓，入內再把視線從十字架移到天頂畫。觀察時留出門口通道。'
  ],
  'basilica-del-santo-nino': [
    'Take a moment to distinguish the worshippers’ queue from the open route across the forecourt. The stone basilica and the much larger outdoor gathering area show different scales of devotion.',
    'Kilalanin muna ang pila ng mga deboto at ang bukas na daanan sa harapan. Makikita sa batong basilika at mas malaking bukas na liwasan ang magkaibang sukat ng mga pagtitipon.',
    '前庭では参拝者の列と通り抜けの動線を見分けます。石造の聖堂と広い屋外空間を見比べると、礼拝の規模の違いが伝わります。',
    '在前庭先辨認參拜隊伍與一般通道。石造聖殿和更大的露天禮拜空間，呈現不同規模的信仰活動。'
  ],
  'cebu-metropolitan-cathedral': [
    'View the upper outline from the opposite side of the forecourt, then move closer to read the marker without standing in the path to the main doors.',
    'Tingnan ang itaas na balangkas mula sa kabilang panig ng harapan. Lumapit para basahin ang pananda nang hindi humaharang sa pangunahing pintuan.',
    '前庭の反対側で正面上部の輪郭を見てから、扉への通路を空けて歴史標識を読みます。',
    '站到前庭另一端看正立面上緣，再靠近閱讀歷史碑。保留通往正門的路線。'
  ],
  'casa-gorordo-museum': [
    'Follow the transition from the masonry base to the upper domestic rooms. Window openings, flooring and furniture help explain how the household used light and air.',
    'Sundan ang pagbabago mula sa batong ibaba hanggang sa mga silid sa itaas. Makikita sa mga bintana, sahig at kasangkapan kung paano ginamit ng tahanan ang liwanag at hangin.',
    '石造の下階から生活空間の上階へ進み、窓、床、家具を見ながら光と風を取り込む工夫を探します。',
    '從石砌下層走到上層生活空間，留意窗洞、地板和家具如何配合採光與通風。'
  ],
  'yap-sandiego-ancestral-house': [
    'Pause at the change from the lower masonry to upper timber. Treat the historic stairs as part of the house tour and leave room for visitors moving in the opposite direction.',
    'Huminto kung saan nagtatagpo ang batong ibaba at kahoy na itaas. Bahagi ng pagbisita ang lumang hagdan kaya magbigay-daan sa mga kasalubong.',
    '石の下階と木の上階の境目を見ます。古い階段も見どころなので、向かいから来る人に道を譲りながら進みます。',
    '在下層石牆與上層木構交界處停一下。老樓梯也是看點，請讓出空間給上下樓的遊客。'
  ],
  'jesuit-house-museum': [
    'Keep the street number handy. The working warehouse frontage gives little away; the change in ceiling height and materials inside makes the surviving house easier to recognize.',
    'Itabi ang numero ng gusali. Kakaunti ang palatandaan sa harap ng bodega; pagpasok, makikilala ang lumang bahay sa pagbabago ng taas ng kisame at mga materyales.',
    '番地を控えておきましょう。倉庫の外観からは分かりにくく、内側の天井高や素材の変化に古い住居の面影が現れます。',
    '出發前記下門牌。外面仍是倉庫立面，進去後可從天花高度與用材的變化辨認老宅。'
  ],
  'heritage-of-cebu-monument': [
    'Use the ship as a visual reference and compare what is visible from either side. The panels and figures make more sense as overlapping scenes than as a single frontal view.',
    'Gawing palatandaan ang barko at ihambing ang makikita sa magkabilang gilid. Mas malinaw ang magkakapatong na tagpo kung iikutan ang bantayog.',
    '船を目印にして左右から見比べると、正面では重なっていた人物や建物が別々の場面として見えてきます。',
    '以船形為辨識點，分別從兩側看過去。正面重疊的人物和建築會逐漸分成不同場景。'
  ],
  'colon-street': [
    'Use the street marker to orient yourself before entering the busy shop blocks. Look down a side street to see how the historic route fits into the modern commercial grid.',
    'Gamitin ang pananda bago pumasok sa abalang hanay ng mga tindahan. Tumingin sa isang tawirang kalye upang makita ang ugnayan ng lumang ruta at kasalukuyang hanay ng mga negosyo.',
    '標識で方角をつかんでから商店街へ。脇道をのぞくと、古い通りと現在の商業街区のつながりが分かります。',
    '從街道紀念標記確認方向，再走入繁忙店區。留意橫巷如何把老街軸線接進今日的商業街廓。'
  ],
  'carbon-market': [
    'Pick a stall row to walk first, then stop for food after you leave the busiest loading lane. Watch how produce is displayed by the delivery side and at the retail stalls.',
    'Pumili muna ng isang hanay ng mga puwesto. Kumain kapag nakaalis na sa abalang daanan ng kargamento at ihambing ang ayos ng paninda sa magkabilang bahagi.',
    'まず一列を選んで見て回り、荷さばきの多い通路を出てから食事を。搬入側と小売側で商品の並べ方を見比べます。',
    '先選一排攤位逛，離開最忙的卸貨通道再停下吃東西。比較進貨側與零售攤位陳列的方式。'
  ],
  'temple-of-leah': [
    'Compare the steps from below with the terrace view from above. One angle emphasizes the memorial’s symmetry; the other shows why this hillside works as a lookout.',
    'Ihambing ang hagdan mula sa ibaba at ang tanawin mula sa terasa. Makikita sa una ang pagkakapantay ng harapan at sa ikalawa ang lawak ng tanaw mula sa burol.',
    '下から大階段を見上げ、上のテラスから眺めを比べます。正面の対称性と丘の展望、両方がこの記念建築の見どころです。',
    '先在下方看階梯與正面的對稱，再從露臺回望。紀念建築的構圖與山坡上的視野，是兩種不同看點。'
  ],
  'tops-cebu': [
    'Walk the viewing deck before picking a seat. Compare the near slopes with the distant shoreline; railings along the arc make useful reference points when locating landmarks.',
    'Libutin muna ang tanawan bago pumili ng mauupuan. Ihambing ang kalapit na dalisdis at malayong baybayin; gawing gabay ang rehas sa pagtukoy ng mga palatandaan.',
    '席を選ぶ前に展望デッキを歩きます。近くの斜面と遠くの海岸を見比べ、弧を描く手すりを目印に街の位置関係をつかみます。',
    '先走過觀景臺再找座位。比較近處山坡和遠方海岸，可用弧形欄杆作為辨認地標的參照。'
  ],
  'original-sirao-garden': [
    'Make one pass across the upper beds before walking down a terrace. From below, the edges of the beds and routes show how the garden uses the slope.',
    'Daanan muna ang mga taniman sa itaas bago bumaba sa isang terasa. Mula sa ibaba, makikita sa gilid ng taniman at daan kung paano ginamit ang dalisdis.',
    '上の花壇を見てから一段下り、花壇の縁と通路の形を見上げると傾斜を生かした庭のつくりが分かります。',
    '先沿上層花圃走一遍，再下到一層梯臺。從下方看花圃邊緣與通道，就能看出園方如何利用坡地。'
  ],
  'cebu-taoist-temple': [
    'On the climb, compare the roof silhouettes against the sky at different landings. Respect the posted photography instructions and keep worship areas free for devotees.',
    'Sa pag-akyat, ihambing ang balangkas ng bubong mula sa iba’t ibang pahingahan. Sundin ang karatula sa pagkuha ng larawan at bigyang-daan ang mga sumasamba.',
    '上る途中の踊り場ごとに屋根の輪郭を見比べます。撮影の掲示に従い、参拝者の動線を空けておきます。',
    '上行途中可從不同平臺看屋頂輪廓。遵守攝影標示，並為禮拜者留出通道。'
  ],
  'cebu-provincial-capitol': [
    'From the sidewalk look along the street axis toward the central bay, then step to one side to read the depth of the wings. Keep your visit to public areas.',
    'Mula sa bangketa, tanawin ang gitna sa kahabaan ng kalsada. Lumipat sa gilid upang makita ang lalim ng mga pakpak ng gusali. Manatili sa pampublikong bahagi.',
    '歩道から通りの軸線に沿って中央部を眺め、少し横へ移動して両翼の奥行きを確かめます。見学は公開範囲で行います。',
    '在行人道沿街道軸線看中央入口，再從側面辨認兩翼的進深。參觀限於對外開放區域。'
  ],
  'rizal-memorial-library-and-museum': [
    'Look at the façade before choosing which public room to visit. Inside, ask for the exhibition entrance so you can avoid walking through the reading area unnecessarily.',
    'Tingnan ang harapan bago pumili ng silid na bibisitahin. Sa loob, itanong ang pasukan ng eksibit upang hindi na dumaan sa lugar ng pagbabasa.',
    '正面を見てから訪ねる公開室を選びます。展示入口を受付で確認すると、閲覧室を通らずに見学できます。',
    '先看建築正面，再決定參觀哪個開放房間。到服務臺詢問展區入口，可避免穿過閱覽區。'
  ],
  'fuente-osmena-circle': [
    'Approach by a designated crossing and start by the fountain. Look outward one street at a time to see why the circle still acts as a downtown reference point.',
    'Gamitin ang itinakdang tawiran at magsimula sa bukal. Tanawin ang bawat kalye upang makita kung bakit mahalagang palatandaan pa rin ang bilog na liwasan.',
    '指定の横断箇所から入り、噴水を起点に各通りの方向を見ます。街の目印になっている理由がよく分かります。',
    '從指定行人穿越處進入，先看噴水池，再辨認從圓環伸出的各條街道，理解它為何仍是市區的定位點。'
  ],
  'jumalon-butterfly-sanctuary': [
    'Give your eyes time to settle at a flowering patch before moving. Later, compare the patterns on living butterflies with the carefully placed fragments in the gallery.',
    'Tumigil muna sa namumulaklak na bahagi bago lumipat. Sa galeriya, ihambing ang mga disenyo ng buhay na paru-paro at ang maingat na inayos na mga piraso.',
    '花のそばでしばらく待ってから次へ進みます。展示室では生きたチョウの模様と、細かな羽を組んだ作品を見比べます。',
    '在一處開花植物旁先安靜觀察，再移往下一區。到展室可比較活體翅紋與藝術品裡經過拼排的翅片。'
  ],
  'bradford-memorial-church': [
    'Compare the upper window spacing with the entrance level from across the frontage. Read the historical marker before asking about any interior visit.',
    'Ihambing mula sa harapan ang pagitan ng mga bintana sa itaas at sa antas ng pasukan. Basahin ang panandang pangkasaysayan bago magtanong kung maaaring pumasok.',
    '正面から上階と入口階の窓の間隔を比べ、歴史標識を読んでから内部見学について尋ねます。',
    '從正面比較上層與入口層窗洞的間距。先讀歷史標記，再詢問是否能入內。'
  ],
  'st-therese-shrine-lahug': [
    'Start on the forecourt to see how the approach leads into the nave. When the shrine is open, take a seat at the side before looking back toward the entrance.',
    'Magsimula sa harapan upang makita kung paano humahantong ang daan sa pangunahing bulwagan. Kung bukas, umupo sa gilid bago lumingon sa pasukan.',
    '前庭で中央通路への導線を見ます。堂内が開いているときは脇の席から振り返り、入口側の見え方も確かめます。',
    '先從前庭看通向中殿的動線。開放時可在側邊坐一會兒，再回望正門的構圖。'
  ],
  'mactan-shrine': [
    'Read the marker at each monument separately. The older obelisk and Lapulapu’s figure commemorate the same encounter from different eras and viewpoints.',
    'Basahin nang hiwalay ang pananda ng bawat bantayog. Ginugunita ng mas lumang obelisko at rebulto ni Lapulapu ang iisang pangyayari mula sa magkaibang panahon at pananaw.',
    'それぞれの記念物の標識を読みます。古いオベリスクとラプラプ像は、同じ歴史を異なる時代と視点から記念しています。',
    '分別讀兩座紀念物的標示。舊方尖碑與拉普拉普像，反映不同時代如何紀念同一場歷史事件。'
  ],
  'virgen-de-la-regla': [
    'Notice how the entrance and main aisle guide the line of worshippers. If the devotional area is busy, give it space and spend more time on the façade and forecourt.',
    'Pansinin kung paano inaakay ng pasukan at gitnang daanan ang daloy ng mga deboto. Kapag matao, magbigay-daan at maglaan ng oras sa harapan.',
    '入口と中央通路が参拝の流れをどうつくるかを見ます。混雑しているときは堂外の正面や前庭をゆっくり見学します。',
    '留意入口與中軸走道如何引導信眾。朝拜空間擁擠時，讓出通道，先看正立面和前庭。'
  ],
  'olango-wildlife-sanctuary': [
    'Start by scanning the edge between exposed flats and water. A few minutes in one viewing spot makes distant birds easier to distinguish than moving from point to point.',
    'Unahin ang hangganan ng putikan at tubig. Mas madaling makita ang malalayong ibon kung mananatili nang ilang minuto sa isang tanawan.',
    '干潟と水の境目から探します。次々に場所を変えるより、一つの観察地点で数分待つと遠くの鳥が見分けやすくなります。',
    '從裸露灘地與水面的交界開始找。固定在一個觀察點等幾分鐘，比頻繁換位置更容易辨認遠處的鳥。'
  ],
  'marcelo-fernan-bridge': [
    'View the span from an open shore-side vantage. The spacing of the towers and the clearance over the channel are easier to read beside the water.',
    'Tanawin ang tulay mula sa bukas na bahagi ng baybayin. Mas madaling makita ang pagitan ng mga tore at taas ng tulay mula sa gilid ng tubig.',
    '海沿いの開けた場所から橋を眺めます。水辺では主塔の間隔と航路上の高さが分かりやすくなります。',
    '從岸邊開闊處看橋跨。站在水邊較能辨認橋塔之間的距離，以及橋面與航道之間的空間。'
  ],
  '10000-roses-cordova': [
    'Make a daylight pass before settling for the evening view. From the deck, position a short row of roses in the foreground so the sea and bridge remain visible.',
    'Dumaan habang maliwanag pa. Mula sa terasa, ilagay ang maikling hanay ng rosas sa unahan ng larawan upang makita pa rin ang dagat at tulay.',
    '明るいうちに一度回ります。デッキから、手前に短いバラの列を置き、海と橋が見える構図を探します。',
    '趁天亮先走一圈。從露臺把短短一排白玫瑰放在前景，留出能看見海面與橋梁的空間。'
  ],
  'st-joseph-shrine-mandaue': [
    'Stand back to compare the central doorway with the wider front wall. Inside, use a side position so the aisle remains open for people approaching the altar.',
    'Umatras upang ihambing ang gitnang pintuan at malapad na harapan. Sa loob, manatili sa gilid upang maluwag ang daanan patungo sa altar.',
    '少し離れて中央の扉と広い正面壁を見比べます。堂内では脇に寄り、祭壇へ向かう通路を空けます。',
    '先退到能同時看見中央門洞和寬立面的地方。入內後靠側邊觀察，讓祭壇前的中央走道保持暢通。'
  ],
  'bantayan-sa-hari': [
    'View the tower from a public position rather than circling through working property. Read the openings in relation to the present-day road and waterfront.',
    'Tingnan ang bantayan mula sa pampublikong bahagi. Pagmasdan ang mga bukasan kaugnay ng kasalukuyang kalsada at baybayin.',
    '一般通行できる側から見学し、塔の開口部と現在の道路や水辺の位置を見比べます。',
    '從可公開通行的一側看塔身。以現今道路和海岸作參照，觀察塔壁開口的方向。'
  ],
  'bagacay-point-lighthouse': [
    'From an open part of the approach, compare the solid shaft with the narrow upper gallery. Keep some horizon in view to show how the tower sits on the headland.',
    'Mula sa bukas na daanan, ihambing ang katawan ng parola at makitid na galeriya sa itaas. Isama ang guhit ng dagat upang makita ang puwesto nito sa tangway.',
    '見通しのよい場所から塔身と上部の細い回廊を見比べ、岬の上に立つ位置が分かるよう水平線も視野に入れます。',
    '從開闊的來路看塔身與上方狹窄環廊。保留一段海平線，就能看清燈塔和岬角的關係。'
  ],
  'santa-teresa-church-talisay': [
    'Walk across the forecourt before moving closer to the entrance. The change in roofline between the church and adjoining convent is easier to see from an oblique angle.',
    'Tumawid muna sa harapan bago lumapit sa pintuan. Mas malinaw sa pahilis na tanaw ang pagbabago ng linya ng bubong sa pagitan ng simbahan at kumbento.',
    '前庭を横切ってから入口へ。斜めの位置では教会と隣の修道院で屋根の高さや輪郭がどう変わるかが分かります。',
    '先橫過前庭再走近入口。用斜角看教堂和相鄰的修院，更容易辨認屋頂高度與輪廓的變化。'
  ],
  'talisay-landing': [
    'Read the marker before walking to the waterside. Then look from the shoreline back toward the figures to connect the memorial with the direction of the landing.',
    'Basahin ang pananda bago pumunta sa tabing-dagat. Mula sa baybayin, lumingon sa mga rebulto upang maiugnay ang bantayog sa direksiyon ng pagdaong.',
    'まず標識を読み、水辺に出てから像を振り返ります。海岸との位置関係から上陸の方向がイメージしやすくなります。',
    '先讀紀念標記，再走到岸邊回看雕像。把雕像與海岸的位置放在一起，就更容易理解當時的登陸方向。'
  ],
  crocolandia: [
    'At the enclosure, compare the shade and dry ground with the shallow water. Stop at the sign first so children know what to look for before everyone crowds the rail.',
    'Sa kulungan, ihambing ang lilim, tuyong lupa at mababaw na tubig. Basahin muna ang karatula upang malaman ng mga bata kung ano ang hahanapin bago lumapit sa harang.',
    '飼育場で日陰、乾いた地面、浅い水辺を見比べます。柵に近づく前に案内を読むと、子どもも観察する場所を選べます。',
    '在展示區比較陰影、乾地與淺水的位置。先讀解說再靠近欄杆，孩子會更清楚該往哪裡找。'
  ],
  'anjo-world': [
    'Use the Ferris wheel to orient yourself between ride areas. A quick pass by the ground-level entrances tells you more about queues and height rules than a distant view of the rides.',
    'Gamitin ang malaking gulong bilang palatandaan sa pagitan ng mga sakayan. Sa bawat pasukan mas madaling makita ang pila at patakaran sa taas.',
    '観覧車を目印に園内の方向をつかみます。乗り物の入口まで行けば列の長さと身長制限を確認できます。',
    '在不同遊樂區之間用摩天輪辨認方向。走到設施入口，才能直接看清排隊長度與身高規定。'
  ],
  'minglanilla-immaculate-heart-shrine': [
    'From the forecourt look at the tower pair together, then move to one side to see the depth of the central doorway. Keep the approach clear when families arrive for Mass.',
    'Tingnan nang magkasama ang dalawang tore mula sa harapan. Lumipat sa gilid upang makita ang lalim ng gitnang pasukan at magbigay-daan sa mga nagsisimba.',
    '前庭で二つの塔を一緒に眺め、脇へ移動して中央入口の奥行きを見ます。ミサに来る人の通路は空けておきます。',
    '從前庭先把雙塔一起看，再側移觀察中央門廊的進深。家庭前來參加彌撒時，記得讓出入口動線。'
  ],
  'tulay-fish-port': [
    'Use the port sign and road approach to orient yourself. The photograph records an earlier waterfront, so compare the sign and layout from public ground without entering loading areas.',
    'Gamitin ang karatula at kalsada bilang palatandaan. Mas lumang anyo ng pantalan ang nasa larawan; ihambing ito mula sa pampublikong daan at huwag pumasok sa babaan ng kargamento.',
    '港の看板と道路の位置を目印にします。写真は以前の海辺の記録なので、荷さばき場に入らず一般通行側から見比べます。',
    '以漁港招牌與陸側道路確認方向。照片記錄的是較早的港區樣貌，可在公開通行的一側比較，避開裝卸區。'
  ],
  'naga-cebu-boardwalk': [
    'Look back toward East Poblacion before leaving the outer walkway. The contrast between the broad paved promenade and the narrower edge over the water gives the walk its changing views.',
    'Lumingon sa East Poblacion bago umalis sa dulong daanan. Magkaiba ang tanaw sa malapad na liwasang sementado at sa mas makitid na daan sa ibabaw ng tubig.',
    '沖側の歩道から戻る前にイースト・ポブラシオンを振り返ります。広い舗装広場と海上の細い通路で、眺めが変わります。',
    '離開外側步道前先回看東波夫拉西翁。從寬闊的鋪面廣場到水面上較窄的步道，觀看海岸的角度一路在變。'
  ]
};

const index: Record<Locale, 0 | 1 | 2 | 3> = { en: 0, fil: 1, ja: 2, zh: 3 };

export function observation(slug: string, locale: Locale) {
  return observations[slug]?.[index[locale]];
}
