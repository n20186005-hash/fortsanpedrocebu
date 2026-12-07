import type { NearbyPlace, PlaceTranslation } from './nearby-types';

type Questions = readonly [
  readonly [string, string],
  readonly [string, string]
];

function withQuestions(
  details: Omit<PlaceTranslation, 'faq'>,
  questions: Questions
): PlaceTranslation {
  return { ...details, faq: questions.map(([q, a]) => ({ q, a })) };
}

export const south: NearbyPlace[] = [
  {
    slug: 'crocolandia',
    mapQuery: 'Crocolandia Foundation Burgos Street Biasong Talisay City Cebu',
    source: 'https://crocolandia.areafish.com/price/',
    image: {
      src: '/images/nearby/crocolandia.jpg',
      credit: 'cebuanoexplorer · 2015',
      url: 'https://www.flickr.com/photos/131575318@N07/16687969264/'
    },
    translations: {
      en: withQuestions(
        {
          name: 'Crocolandia Wildlife Park',
          intro:
            'In Biasong, Talisay, Crocolandia’s shaded paths link animal enclosures and make an easy family stop on the way south from Cebu City.',
          highlights:
            'Start with the signs beside the crocodile enclosure. Compare a crocodile at rest near the waterline with one on dry ground, then see how the bird exhibits use perches and shade.',
          address: 'Burgos Street, Zone 5, Biasong, Talisay City, Cebu',
          manager: 'Crocolandia Foundation, Inc.',
          hours: 'Daily 08:00–17:00.',
          admission:
            'Paid admission. Check the park’s posted rates at the entrance.',
          transport:
            'Set your taxi or ride-hailing destination to Crocolandia in Biasong. If you are on a southbound vehicle from Cebu City, ask for a drop-off serving Biasong and take a local ride to the Burgos Street gate.',
          route: [
            'Start at the ticket gate on Burgos Street.',
            'Walk to the crocodile viewing area and read the enclosure signs.',
            'Finish with the bird exhibits and return to the same gate.'
          ],
          photoTip:
            'Shoot the signed gate from its pedestrian approach. Inside, keep the camera on your side of the barrier and turn off the flash.',
          advice:
            'Use marked paths and allow children time to read the signs. For a coastal follow-up, continue separately to the Talisay Landing memorial.'
        },
        [
          [
            'Where is the visitor entrance?',
            'Use the signed Crocolandia gate on Burgos Street in Biasong.'
          ],
          [
            'Can I feed the animals?',
            'Follow staff instructions. Never offer food from outside the enclosures.'
          ]
        ]
      ),
      fil: withQuestions(
        {
          name: 'Crocolandia',
          intro:
            'Sa Biasong, Talisay, nagdurugtong ang malilim na daanan ng Crocolandia sa mga kulungan ng hayop. Maginhawa itong hintuan ng pamilya sa biyahe patimog mula sa Lungsod ng Cebu.',
          highlights:
            'Basahin muna ang mga karatula sa tabi ng kulungan ng buwaya. Paghambingin ang buwayang nasa gilid ng tubig at ang nasa tuyong bahagi. Sa mga ibon, pansinin kung saan nakalagay ang mga dapuan at lilim.',
          address: 'Burgos Street, Zone 5, Biasong, Lungsod ng Talisay, Cebu',
          manager: 'Crocolandia Foundation, Inc.',
          hours: 'Araw-araw, 08:00–17:00.',
          admission:
            'May bayad ang pagpasok. Tingnan ang nakapaskil na halaga sa tarangkahan.',
          transport:
            'Itakda ang destinasyon ng taksi o inarkilang sasakyan sa Crocolandia sa Biasong. Kung sasakay patimog mula sa Cebu, magpababa sa sakayang papuntang Biasong at sumakay ulit patungo sa tarangkahan sa Burgos Street.',
          route: [
            'Magsimula sa bilihan ng tiket sa Burgos Street.',
            'Pumunta sa tanawan ng buwaya at basahin ang mga karatula.',
            'Tingnan ang mga ibon bago bumalik sa parehong tarangkahan.'
          ],
          photoTip:
            'Kunan ang tarangkahang may karatula mula sa daanan ng tao. Sa loob, manatili sa likod ng harang at patayin ang ilaw ng kamera.',
          advice:
            'Sundin ang mga itinakdang daanan at bigyan ng oras ang mga bata na magbasa. Para sa kasunod na hintuan sa baybayin, dumaan sa bantayog ng Talisay Landing.'
        },
        [
          [
            'Saan ang pasukan ng bisita?',
            'Dumaan sa may karatulang tarangkahan sa Burgos Street sa Biasong.'
          ],
          [
            'Puwede bang pakainin ang mga hayop?',
            'Sundin ang kawani. Huwag mag-abot ng pagkain sa mga hayop.'
          ]
        ]
      ),
      ja: withQuestions(
        {
          name: 'クロコランディア野生動物公園',
          intro:
            'タリサイ市ビアソンにあるクロコランディアでは、木陰の小道で動物の展示を巡れます。セブ市街から南へ向かう途中、家族で立ち寄りやすい場所です。',
          highlights:
            'まずワニの展示柵にある案内を読みましょう。水際と陸上にいるときの姿を見比べ、鳥の展示では止まり木と日陰の配置に注目します。',
          address: 'セブ州タリサイ市ビアソン、ゾーン5、ブルゴス通り',
          manager: 'クロコランディア財団',
          hours: '毎日 08:00〜17:00。',
          admission: '有料。料金は入口の掲示をご覧ください。',
          transport:
            'タクシーや配車アプリでは、ビアソンのクロコランディアを指定します。セブ市街から南行きの公共交通機関を使う場合は、ビアソンへの乗り継ぎに便利な場所で降り、ブルゴス通りの入口まで移動します。',
          route: [
            'ブルゴス通りのチケット窓口から入る。',
            'ワニの観察エリアへ進み、展示の案内を読む。',
            '鳥の展示を見て、同じ入口へ戻る。'
          ],
          photoTip:
            '入口の看板は歩行者用のアプローチから撮影します。園内では柵の手前に立ち、フラッシュを切ってください。',
          advice:
            '案内された園路を歩き、子どもが案内を読む時間を取りましょう。海岸へ足を延ばすなら、タリサイ上陸記念碑を次の目的地にします。'
        },
        [
          [
            '一般の入口はどこですか？',
            'ビアソンのブルゴス通りにある、看板付きの入口です。'
          ],
          [
            '動物に餌を与えられますか？',
            '係員の指示に従い、持参した食べ物を動物に与えないでください。'
          ]
        ]
      ),
      zh: withQuestions(
        {
          name: '克羅科蘭迪亞野生動物園',
          intro:
            '園區位於塔利賽市比亞松，樹蔭下的步道串起各個動物展示區，適合從宿霧市南下時帶孩子停留。',
          highlights:
            '先讀鱷魚圍欄旁的解說，比較鱷魚停在水邊和乾地時的姿態。走到鳥類展示區，再留意棲木和遮蔭如何配置。',
          address: '宿霧省塔利賽市比亞松第 5 區 Burgos 街',
          manager: '克羅科蘭迪亞基金會',
          hours: '每日 08:00–17:00。',
          admission: '入園收費，票價見入口公告。',
          transport:
            '搭計程車或叫車時，指定比亞松的 Crocolandia。從宿霧市搭南行大眾運輸，可請司機提醒前往比亞松的轉乘點，再轉車到 Burgos 街的入口。',
          route: [
            '從 Burgos 街的售票入口進園。',
            '到鱷魚觀察區，先讀圍欄旁的解說。',
            '看完鳥類展示後，循原入口離開。'
          ],
          photoTip: '從人行通道拍下園區招牌。園內在圍欄外拍攝，並關閉閃光燈。',
          advice:
            '走園方劃設的步道，留時間讓孩子閱讀解說。接著想看海岸，可另往塔利賽登陸紀念地。'
        },
        [
          [
            '遊客入口在哪裡？',
            '在比亞松 Burgos 街，找有 Crocolandia 招牌的大門。'
          ],
          ['可以自行餵動物嗎？', '請遵從工作人員指示，勿自行投餵。']
        ]
      )
    }
  },
  {
    slug: 'anjo-world',
    mapQuery:
      'Anjo World Theme Park Belmont One Upper Calajoan Minglanilla Cebu',
    source: 'https://anjoworld.com/location/',
    image: {
      src: '/images/nearby/anjo-world.jpg',
      credit: 'Martin Michlmayr · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Anjo_World_2022_009.jpg'
    },
    translations: {
      en: withQuestions(
        {
          name: 'Anjo World Theme Park',
          intro:
            'Anjo World is a family amusement park at Belmont One in Upper Calajoan. Its Ferris wheel and compact ride areas make it a distinct stop inland from the fish port.',
          highlights:
            'Start with the park map by the gate. Read the height rules before choosing rides, and decide which ones matter most so you can spend less time crossing the park.',
          address:
            'Belmont One, Cebu South Road, Upper Calajoan, Minglanilla, Cebu',
          transport:
            'Use the Anjo World entrance at Belmont One as your drop-off. On a southbound bus or jeepney, ask for Belmont One in Calajoan.',
          hours: 'Thursday–Sunday 12:00–20:00 on the published schedule.',
          admission:
            'Paid admission. Compare current packages on the park’s website.',
          route: [
            'Enter from the Belmont One side.',
            'Use the gate map and ride signs to plan your first stops.',
            'Finish near the Ferris wheel and head back to the entrance.'
          ],
          photoTip:
            'Frame the Ferris wheel from the public path where the full circle clears nearby structures.',
          advice:
            'Read ride notices before queuing. Leave time for the return trip on Cebu South Road.'
        },
        [
          [
            'Where should the driver drop me off?',
            'At the Anjo World entrance inside Belmont One in Upper Calajoan.'
          ],
          [
            'Does one ticket cover everything?',
            'Check the official package inclusions before buying, especially for separately listed experiences.'
          ]
        ]
      ),
      fil: withQuestions(
        {
          name: 'Anjo World Theme Park',
          intro:
            'Ang Anjo World ay parke ng mga sakayan sa Belmont One sa Upper Calajoan. Ang malaking gulong at mga magkakalapit na sakayan ang pangunahing makikita rito, papasok mula sa baybayin.',
          highlights:
            'Tingnan ang mapa ng parke sa may tarangkahan. Basahin muna ang mga patakaran sa taas ng pasahero at piliin ang mga sakayang gusto ninyong unahin para hindi pabalik-balik.',
          address:
            'Belmont One, Cebu South Road, Upper Calajoan, Minglanilla, Cebu',
          transport:
            'Magpababa sa pasukan ng Anjo World sa Belmont One. Sa bus o dyip na biyaheng patimog, sabihin sa drayber na bababa ka sa Belmont One sa Calajoan.',
          hours: 'Huwebes–Linggo, 12:00–20:00, ayon sa iskedyul ng parke.',
          admission:
            'May bayad ang pagpasok. Ihambing ang kasalukuyang mga alok sa pahina ng parke.',
          route: [
            'Pumasok sa panig ng Belmont One.',
            'Gamitin ang mapa at mga karatula para pumili ng unang mga sakayan.',
            'Magtapos malapit sa malaking gulong at bumalik sa pasukan.'
          ],
          photoTip:
            'Kunan ang buong malaking gulong mula sa pampublikong daanan kung saan walang gusaling nakaharang.',
          advice:
            'Basahin ang mga abiso sa sakayan bago pumila. Maglaan ng oras sa pagbalik sa Cebu South Road.'
        },
        [
          [
            'Saan dapat magpababa?',
            'Sa pasukan ng Anjo World sa loob ng Belmont One sa Upper Calajoan.'
          ],
          [
            'Kasama ba ang lahat sa isang tiket?',
            'Basahin ang mga kasama sa napiling tiket, lalo na para sa mga pasyalang may sariling talaan.'
          ]
        ]
      ),
      ja: withQuestions(
        {
          name: 'アンジョ・ワールド遊園地',
          intro:
            'アンジョ・ワールドは、ミングラニラのアッパー・カラホアンにあるベルモント・ワンの遊園地です。観覧車とまとまった乗り物エリアがあり、漁港とは別に立ち寄れます。',
          highlights:
            '入口で園内マップを見ましょう。身長制限の案内を確認し、乗りたいものから順に回ると園内を何度も横断せずに済みます。',
          address:
            'セブ州ミングラニラ、アッパー・カラホアン、セブ南道路、ベルモント・ワン',
          transport:
            'ベルモント・ワンのアンジョ・ワールド入口で下車します。南行きのバスやジプニーでは、カラホアンのベルモント・ワンと伝えます。',
          hours: '公式案内では木〜日曜 12:00〜20:00。',
          admission: '有料。最新のチケット内容は公式サイトをご覧ください。',
          route: [
            'ベルモント・ワン側から入る。',
            '入口のマップと各乗り物の案内を見て回る順番を決める。',
            '観覧車の近くまで巡り、入口へ戻る。'
          ],
          photoTip:
            '一般通路から、建物に隠れない位置で観覧車の全体を撮影します。',
          advice:
            '列に並ぶ前に利用条件を確認します。帰路のセブ南道路の移動時間も見込んでおきましょう。'
        },
        [
          [
            '車はどこで降りますか？',
            'アッパー・カラホアンのベルモント・ワン内にあるアンジョ・ワールド入口です。'
          ],
          [
            '1枚のチケットですべて利用できますか？',
            '個別に案内されている施設も含め、購入前にチケットの対象を確認します。'
          ]
        ]
      ),
      zh: withQuestions(
        {
          name: '安喬世界主題樂園',
          intro:
            '安喬世界位於明蘭尼拉上卡拉霍安的 Belmont One。摩天輪和相對集中的遊樂設施，適合與海邊行程分開安排。',
          highlights:
            '從入口的園區圖開始。先看各設施的身高限制，再按想玩的項目排順序，少走回頭路。',
          address: '宿霧省明蘭尼拉上卡拉霍安 Cebu South Road，Belmont One',
          transport:
            '叫車時指定 Belmont One 園區內的 Anjo World 入口。搭南行巴士或吉普尼，可請司機在卡拉霍安的 Belmont One 提醒下車。',
          hours: '園方公告為週四至週日 12:00–20:00。',
          admission: '入園收費，各票種包含的項目見樂園網站。',
          route: [
            '從 Belmont One 一側入園。',
            '對照入口地圖與各設施說明，安排遊玩順序。',
            '逛到摩天輪附近後，循標示回到入口。'
          ],
          photoTip:
            '在一般通道選一處建物遮擋較少的位置，將整個摩天輪收進畫面。',
          advice:
            '排隊前先讀當日的乘坐公告，返程也要預留 Cebu South Road 的交通時間。'
        },
        [
          [
            '要在哪裡下車？',
            '在上卡拉霍安 Belmont One 園區的 Anjo World 入口下車。'
          ],
          [
            '買一張票就能玩全部設施嗎？',
            '購票前先看官方票種包含哪些設施，另列的體驗要個別確認。'
          ]
        ]
      )
    }
  },
  {
    slug: 'minglanilla-immaculate-heart-shrine',
    mapQuery:
      'Archdiocesan Shrine of the Immaculate Heart of Mary 18 De Julio Poblacion Ward III Minglanilla Cebu',
    source:
      'https://thearchdioceseofcebu.com/parish/archdiocesan-shrine-of-the-immaculate-heart-of-mary/',
    image: {
      src: '/images/nearby/minglanilla-immaculate-heart-shrine.jpg',
      credit: 'Mike Gonzalez (TheCoffee) · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:Minglanilla_church2.jpg'
    },
    translations: {
      en: withQuestions(
        {
          name: 'Immaculate Heart of Mary Shrine, Minglanilla',
          intro:
            'Minglanilla’s parish shrine in Poblacion Ward III adds a heritage stop between the coast and the busy south road.',
          highlights:
            'Look for the two towers framing the central entrance and the detailing around the openings. The parish is closely associated with Minglanilla’s Sugat, the Easter encounter that draws worshippers and visitors.',
          address: '18 de Julio Street, Poblacion Ward III, Minglanilla, Cebu',
          manager: 'The parish under the Roman Catholic Archdiocese of Cebu',
          hours:
            'Consult the parish’s current service schedule before planning an interior visit.',
          transport:
            'From Talisay, use a southbound bus or jeepney and ask for Minglanilla town proper. From there, follow the map to the shrine entrance on 18 de Julio Street.',
          route: [
            'Approach from 18 de Julio Street.',
            'Stop on the church forecourt for the façade and twin towers.',
            'Enter quietly if the church is open and leave by the same forecourt.'
          ],
          photoTip:
            'Frame both towers from the forecourt and keep the doorway clear.',
          advice:
            'Dress for an active place of worship. If a service is underway, spend your time on the exterior.'
        },
        [
          [
            'Is this the church in the town center?',
            'Yes. Use the shrine name and Poblacion Ward III to pick the right destination.'
          ],
          [
            'When does the town celebrate Sugat?',
            'It is an Easter Sunday tradition. Check the parish and town program for that year’s venues and times.'
          ]
        ]
      ),
      fil: withQuestions(
        {
          name: 'Dambana ng Kalinis-linisang Puso ni Maria sa Minglanilla',
          intro:
            'Nasa Poblacion Ward III ang dambana ng parokya ng Minglanilla, isang hintuang pangkasaysayan sa pagitan ng baybayin at abalang pangunahing kalsada patimog.',
          highlights:
            'Pansinin ang dalawang tore sa magkabilang gilid ng pangunahing pasukan at ang mga palamuti sa paligid ng mga bukasan. Kaugnay ng parokya ang Sugat ng Minglanilla, ang pagtatagpo tuwing Pasko ng Pagkabuhay na dinadaluhan ng mga deboto at bisita.',
          address: '18 de Julio Street, Poblacion Ward III, Minglanilla, Cebu',
          manager: 'Parokya sa ilalim ng Arkidiyosesis ng Cebu',
          hours:
            'Tingnan ang kasalukuyang iskedyul ng parokya bago magplanong pumasok sa simbahan.',
          transport:
            'Mula sa Talisay, sumakay ng bus o dyip patimog at magpababa sa sentro ng Minglanilla. Sundan ang mapa patungo sa pasukan sa 18 de Julio Street.',
          route: [
            'Dumaan sa 18 de Julio Street.',
            'Huminto sa harapan ng simbahan upang tingnan ang dalawang tore.',
            'Pumasok nang tahimik kung bukas at lumabas sa parehong harapan.'
          ],
          photoTip:
            'Kunan ang dalawang tore mula sa harapan at panatilihing maluwag ang pintuan.',
          advice:
            'Magsuot ng angkop sa simbahan. Kapag may misa, sa labas muna magmasid.'
        },
        [
          [
            'Ito ba ang simbahan sa sentro ng bayan?',
            'Oo. Gamitin ang pangalan ng dambana at Poblacion Ward III sa mapa.'
          ],
          [
            'Kailan ipinagdiriwang ang Sugat?',
            'Tradisyon ito tuwing Linggo ng Pagkabuhay. Tingnan ang programa ng parokya at bayan para sa lugar at oras sa taong iyon.'
          ]
        ]
      ),
      ja: withQuestions(
        {
          name: 'ミングラニラの聖母の汚れなき御心教会',
          intro:
            'ミングラニラの中心部、ポブラシオン第3区に立つカトリック教会です。海岸と南行きの幹線道路の間で、町の宗教文化に触れられます。',
          highlights:
            '正面入口の左右に立つ二つの塔と、窓や開口部の周りの意匠を見比べます。教会は、復活祭の日曜日に行われる「スガット」の伝統と深く結びついています。',
          address: 'セブ州ミングラニラ、ポブラシオン第3区、18デ・フリオ通り',
          manager: 'ローマ・カトリック教会セブ大司教区の小教区',
          hours: '堂内を訪れる前に小教区の最新の礼拝予定をご覧ください。',
          transport:
            'タリサイから南行きのバスやジプニーでミングラニラ中心部へ。地図に沿って18デ・フリオ通りの入口まで歩きます。',
          route: [
            '18デ・フリオ通りから教会へ向かう。',
            '前庭から正面と二つの塔を見る。',
            '堂内が開いていれば静かに入り、前庭から帰る。'
          ],
          photoTip: '入口をふさがず、前庭から二つの塔を一枚に収めます。',
          advice:
            '礼拝の場に合った服装で訪れましょう。ミサ中は外観を見学します。'
        },
        [
          [
            '町の中心にある教会ですか？',
            'はい。教会名とポブラシオン第3区を地図の目的地に指定します。'
          ],
          [
            'スガットはいつ行われますか？',
            '復活祭の日曜日の行事です。その年の会場と時刻は、小教区と町の案内をご覧ください。'
          ]
        ]
      ),
      zh: withQuestions(
        {
          name: '明蘭尼拉聖母無玷聖心朝聖教堂',
          intro:
            '教堂位於明蘭尼拉市中心的 Poblacion 第三區，適合在海岸與南行幹道之間安排一站，看看當地的宗教建築。',
          highlights:
            '先看中央入口兩側的雙塔，再比對門窗周圍的裝飾。教堂也與明蘭尼拉復活節的 Sugat 傳統密切相關。',
          address: '宿霧省明蘭尼拉 Poblacion 第三區 18 de Julio 街',
          manager: '天主教宿霧總教區所屬堂區',
          hours: '安排入內前，可查看堂區最新禮拜時間。',
          transport:
            '從塔利賽搭南行巴士或吉普尼到明蘭尼拉市中心，再依地圖步行至 18 de Julio 街入口。',
          route: [
            '從 18 de Julio 街走向教堂。',
            '在前庭看正立面與雙塔。',
            '開放時安靜入內，再從同一前庭離開。'
          ],
          photoTip: '從前庭把雙塔一起構圖，並留出入口通道。',
          advice: '穿著適合禮拜場所的服裝。遇上彌撒，可先欣賞外觀。'
        },
        [
          [
            '這是市中心那座教堂嗎？',
            '是。導航時可用教堂全名和 Poblacion 第三區定位。'
          ],
          [
            'Sugat 在什麼時候？',
            '是復活節星期日的傳統。當年的活動時間、場地請看堂區與市鎮公告。'
          ]
        ]
      )
    }
  },
  {
    slug: 'tulay-fish-port',
    mapQuery: 'Tulay Fish Port Barangay Tulay Minglanilla Cebu',
    source:
      'https://www.bfar.da.gov.ph/wp-content/uploads/2022/04/2016-2020.pdf#page=136',
    image: {
      src: '/images/nearby/tulay-fish-port.jpg',
      credit: 'My Cebu Photo Blog · 2008',
      url: 'https://mycebuphotoblog.com/2008/07/21/uniquely-minglanilla/'
    },
    translations: {
      en: withQuestions(
        {
          name: 'Tulay Municipal Fish Port',
          intro:
            'The road into Barangay Tulay leads to Minglanilla’s working municipal fish port. The land-side approach gives this route a coastal stop centered on fishing and trade.',
          highlights:
            'From the public approach, notice how the road reaches the landing area. The village, shore and working port sit close together. The site also hosted Minglanilla’s Sugat Kabanhawan celebration in 2024.',
          address: 'Barangay Tulay, Minglanilla, Cebu',
          manager: 'Municipality of Minglanilla · municipal fish port',
          transport:
            'From Minglanilla town proper, arrange a local ride to Tulay Fish Port. Set the map to Barangay Tulay and use the road entrance on the land side.',
          route: [
            'Arrive at the road approach in Barangay Tulay.',
            'Observe the shore from the public side of the entrance.',
            'Return to the same road without crossing loading or boat areas.'
          ],
          photoTip:
            'Take a wide waterfront photo from the public approach. Leave room for people and vehicles working at the port.',
          advice:
            'Plan an exterior stop and respect any access signs. The accompanying photograph is an archival view from 2008.'
        },
        [
          [
            'Where should I ask to be dropped off?',
            'At the road approach to Tulay Fish Port in Barangay Tulay, Minglanilla.'
          ],
          [
            'May I walk onto the pier?',
            'Stay on the public approach unless port staff grant access. Loading areas are for port operations.'
          ]
        ]
      ),
      fil: withQuestions(
        {
          name: 'Pantalan ng Isda sa Tulay',
          intro:
            'Ang daan papasok sa Barangay Tulay ay patungo sa aktibong pantalan ng isda ng Minglanilla. Mula sa kalsada makikita ang bahaging baybayin na nakaugnay sa pangingisda at kalakalan.',
          highlights:
            'Mula sa pampublikong daanan, tingnan kung paano nagtatagpo ang kalsada at ang babaan ng isda. Magkakalapit ang pamayanan, baybayin at pantalan. Dito rin ginanap ang Sugat Kabanhawan ng Minglanilla noong 2024.',
          address: 'Barangay Tulay, Minglanilla, Cebu',
          manager: 'Bayan ng Minglanilla · pantalan ng isda ng munisipyo',
          transport:
            'Mula sa sentro ng Minglanilla, sumakay ng lokal na sasakyan patungong pantalan ng isda sa Tulay. Gamitin ang Barangay Tulay sa mapa at bumaba sa pasukang mula sa kalsada.',
          route: [
            'Dumating sa daan papunta sa pantalan sa Barangay Tulay.',
            'Tingnan ang baybayin mula sa pampublikong bahagi ng pasukan.',
            'Bumalik sa parehong kalsada nang hindi dumaraan sa babaan ng kargamento o bangka.'
          ],
          photoTip:
            'Kunan ang baybayin mula sa pampublikong daanan. Magbigay ng espasyo sa mga taong nagtatrabaho at mga sasakyang dumaraan.',
          advice:
            'Sa labas lamang magmasid at sundin ang mga karatula sa pasukan. Makasaysayang larawan mula 2008 ang nakalakip dito.'
        },
        [
          [
            'Saan ako magpapababa?',
            'Sa kalsadang papasok sa pantalan ng isda sa Barangay Tulay, Minglanilla.'
          ],
          [
            'Puwede bang pumasok sa mismong pantalan?',
            'Manatili sa pampublikong daanan maliban kung payagan ng kawani. Para sa trabaho ang mga lugar ng pagbababa ng kargamento.'
          ]
        ]
      ),
      ja: withQuestions(
        {
          name: 'トゥライ町営漁港',
          intro:
            'バランガイ・トゥライの海岸へ向かう道の先に、ミングラニラの町営漁港があります。陸側から、漁業と流通が身近にある海辺の風景を見られます。',
          highlights:
            '一般通行できる道路から、陸路と水揚げ場の位置関係を見ます。集落、海岸、漁港の距離が近く、この場所では2024年に町のスガット・カバンハワンも開かれました。',
          address: 'セブ州ミングラニラ、バランガイ・トゥライ',
          manager: 'ミングラニラ町の町営漁港',
          transport:
            'ミングラニラ中心部から地元の車両でトゥライ漁港へ。地図ではバランガイ・トゥライを確認し、陸側の道路から向かいます。',
          route: [
            'バランガイ・トゥライの港へ向かう道路に着く。',
            '入口の一般通行側から海岸を見る。',
            '荷さばき場や船の作業区域を通らず、来た道路へ戻る。'
          ],
          photoTip:
            '一般通行できる道から海岸を広く撮ります。作業中の人と車の通行を妨げない位置を選びましょう。',
          advice:
            '外からの見学を予定し、入口の案内に従ってください。掲載写真は2008年の記録です。'
        },
        [
          [
            '車でどこを指定しますか？',
            'ミングラニラのバランガイ・トゥライにある漁港の陸側道路です。'
          ],
          [
            '桟橋を歩けますか？',
            '港の職員による許可がない限り一般通行側にとどまります。荷さばき場は作業用です。'
          ]
        ]
      ),
      zh: withQuestions(
        {
          name: '圖萊市立漁港',
          intro:
            '通往圖萊村海岸的道路盡頭，是明蘭尼拉仍在作業的市立漁港。從陸側道路可看看漁業與交易如何貼近海岸聚落。',
          highlights:
            '站在可通行的道路一側，觀察道路如何接到卸貨區，村落、海岸與漁港都在附近。這裡也曾是 2024 年明蘭尼拉 Sugat Kabanhawan 活動的場地。',
          address: '宿霧省明蘭尼拉圖萊村（Barangay Tulay）',
          manager: '明蘭尼拉市鎮政府・市立漁港',
          transport:
            '從明蘭尼拉市中心轉搭當地交通工具到 Tulay Fish Port，確認地圖顯示 Barangay Tulay，從陸側道路抵達。',
          route: [
            '抵達圖萊村通往漁港的道路。',
            '從入口可通行的一側看海岸。',
            '沿原路返回，避開卸貨區與船舶作業區。'
          ],
          photoTip: '從可通行的道路一側拍海岸全景，給港區人員及車輛留出通道。',
          advice:
            '按外部參觀規劃，遵從現場出入口告示。頁面圖片是 2008 年的歷史實景。'
        },
        [
          [
            '叫車要指定哪裡？',
            '指定明蘭尼拉圖萊村的 Tulay Fish Port，從陸側道路下車。'
          ],
          [
            '可以走上碼頭嗎？',
            '請留在可通行的道路側，港方人員允許才進入。裝卸區為作業用途。'
          ]
        ]
      )
    }
  },
  {
    slug: 'naga-cebu-boardwalk',
    mapQuery: 'Naga City Boardwalk East Poblacion City of Naga Cebu',
    source:
      'https://cityofnagacebu.gov.ph/city-of-naga-baywalk-and-boardwalk-complex/',
    image: {
      src: '/images/nearby/naga-cebu-boardwalk.jpg',
      credit: 'Patrickroque01 · Wikimedia Commons · 2024',
      url: 'https://commons.wikimedia.org/wiki/File:Naga_Cebu_Boardwalk_%28East_Poblacion%2C_Naga%2C_Cebu%3B_01-18-2024%29.jpg'
    },
    translations: {
      en: withQuestions(
        {
          name: 'Naga Boardwalk, Cebu',
          intro:
            'Finish the south-coast trip in East Poblacion, where Naga’s boardwalk reaches out over the water and gives you a place to pause after the drive from Minglanilla.',
          highlights:
            'Notice how the view changes between the land-side promenade and the outer walkway. The breakwater and offshore vessels give the open water a recognizable scale.',
          address: 'East Poblacion, City of Naga, Cebu',
          manager: 'City Government of Naga, Cebu',
          transport:
            'Take a southbound bus or jeepney from Minglanilla to Naga town proper, then walk or take a local ride to the East Poblacion waterfront. Set the drop-off to Naga Boardwalk, Cebu.',
          route: [
            'Enter from the waterfront promenade in East Poblacion.',
            'Follow the marked public walkway toward the outer railings.',
            'Turn back along the shore and leave by the land-side entrance.'
          ],
          photoTip:
            'At dusk, use the railing as a leading line and leave room in the frame for the shoreline.',
          advice:
            'Plan the walk for late afternoon. Keep to the open public walkway and check the city’s announcements for special event access.'
        },
        [
          [
            'Which Naga should I select on the map?',
            'Choose the City of Naga in Cebu province and verify that the pin is in East Poblacion.'
          ],
          [
            'Can I combine it with Minglanilla?',
            'Yes. Treat the towns as separate stops and take a southbound ride between them.'
          ]
        ]
      ),
      fil: withQuestions(
        {
          name: 'Pasyalang Baybayin ng Naga, Cebu',
          intro:
            'Sa East Poblacion, umaabot sa ibabaw ng tubig ang daanan ng Naga. Magandang pagtapusan ito ng biyahe sa timog na baybayin pagkatapos manggaling sa Minglanilla.',
          highlights:
            'Pagmasdan ang pagbabago ng tanawin mula sa daanan sa lupa hanggang sa bahaging nakausli sa tubig. Ang harang sa alon at mga sasakyang pandagat ay nagbibigay ng sukatan sa lawak ng dagat.',
          address: 'East Poblacion, Lungsod ng Naga, Cebu',
          manager: 'Pamahalaang Lungsod ng Naga, Cebu',
          transport:
            'Mula sa Minglanilla, sumakay ng bus o dyip patimog hanggang sentro ng Naga. Maglakad o sumakay ng lokal na sasakyan patungo sa baybayin ng East Poblacion. Itakda ang babaan sa Naga Boardwalk, Cebu.',
          route: [
            'Pumasok mula sa daanan sa baybayin ng East Poblacion.',
            'Sundan ang bukas na daanan patungo sa panlabas na rehas.',
            'Bumalik sa tabi ng baybayin at lumabas sa pasukang nasa lupa.'
          ],
          photoTip:
            'Sa dapithapon, gamitin ang rehas upang igiya ang tingin sa larawan at isama ang baybayin sa likuran.',
          advice:
            'Maglakad sa huling bahagi ng hapon. Gamitin ang bukas na daanan at tingnan ang abiso ng lungsod kapag may pagdiriwang.'
        },
        [
          [
            'Aling Naga ang pipiliin sa mapa?',
            'Piliin ang Lungsod ng Naga sa lalawigan ng Cebu at tiyaking nasa East Poblacion ang marka.'
          ],
          [
            'Puwede bang isabay sa Minglanilla?',
            'Oo. Gawing magkahiwalay na hintuan ang dalawang bayan at sumakay patimog sa pagitan ng mga ito.'
          ]
        ]
      ),
      ja: withQuestions(
        {
          name: 'セブ州ナガの海辺の遊歩道',
          intro:
            'イースト・ポブラシオンの海辺から沖へ延びる遊歩道です。ミングラニラから南へ向かったあと、海を眺めて休憩できます。',
          highlights:
            '陸側の散策路から沖へ進むにつれ、見える海岸線が変わります。防波堤や沖の船を目印に、水辺の広がりを眺めましょう。',
          address: 'セブ州ナガ市イースト・ポブラシオン',
          manager: 'セブ州ナガ市政府',
          transport:
            'ミングラニラから南行きのバスやジプニーでナガ中心部へ。徒歩か地元の車両でイースト・ポブラシオンの海辺に向かいます。降車地にはセブ州のナガ・ボードウォークを指定します。',
          route: [
            'イースト・ポブラシオンの海岸側から入る。',
            '通行可能な遊歩道を沖側の手すりまで歩く。',
            '岸沿いに戻り、陸側の入口から出る。'
          ],
          photoTip:
            '夕暮れは手すりを画面の奥へ続く線として使い、海岸線も構図に入れます。',
          advice:
            '夕方の散策がおすすめです。開放されている歩道を通り、行事がある日は市の案内をご覧ください。'
        },
        [
          [
            '地図ではどのナガを選びますか？',
            'セブ州ナガ市のイースト・ポブラシオンにある遊歩道です。'
          ],
          [
            'ミングラニラと一緒に回れますか？',
            'はい。二つの町は別の立ち寄り先として扱い、南行きの交通機関で移動します。'
          ]
        ]
      ),
      zh: withQuestions(
        {
          name: '宿霧納加海濱步道',
          intro:
            '從明蘭尼拉繼續南下，在納加市東波夫拉西翁走上伸向海面的步道。這裡適合留作海岸行程的最後一站。',
          highlights:
            '由陸側步道走向外側欄杆，回望海岸線的角度會跟著改變。遠處的船和近處的防波堤，讓海面的遠近更容易辨認。',
          address: '宿霧省納加市 East Poblacion',
          manager: '宿霧省納加市政府',
          transport:
            '從明蘭尼拉搭南行巴士或吉普尼到納加市中心，再步行或轉搭當地車輛前往東波夫拉西翁海邊。下車點指定宿霧的 Naga Boardwalk。',
          route: [
            '從東波夫拉西翁的海岸步道入口進入。',
            '沿開放的人行道走到外側欄杆。',
            '循岸邊步道折返，從陸側入口離開。'
          ],
          photoTip: '傍晚可用欄杆把視線帶向遠方，構圖時也留一些空間給海岸線。',
          advice:
            '把散步排在傍晚，走開放的人行路段。遇活動日，可先看市政府公告的通行安排。'
        },
        [
          [
            '地圖上要選哪一個納加？',
            '選宿霧省納加市，確認圖釘落在 East Poblacion 的海邊。'
          ],
          [
            '可以和明蘭尼拉排在同一天嗎？',
            '可以。兩處分開停留，中間搭南行車輛銜接。'
          ]
        ]
      )
    }
  }
];
