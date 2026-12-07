import type { NearbyPlace } from './nearby-types';

const photo = (slug: string, file: string, credit: string) => ({
  src: `/images/nearby/${slug}.jpg`,
  url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(' ', '_'))}`,
  credit
});

export const region: NearbyPlace[] = [
  {
    slug: 'mactan-shrine',
    mapQuery:
      'Mactan Shrine Liberty Shrine Punta Engaño Road Lapu-Lapu City Cebu',
    source:
      'https://philhistoricsites.nhcp.gov.ph/registry_database/site-of-the-battle-of-mactan-liberty-shrine/',
    image: photo(
      'mactan-shrine',
      'Mactan Shrine, Aug 2026.jpg',
      'A.C.T. Alejandre / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Mactan Shrine',
        intro:
          'This coastal memorial in Lapu-Lapu City marks the Battle of Mactan of 27 April 1521. Compare the monument to Lapulapu with the 1866 obelisk to Ferdinand Magellan to see how one site came to carry two very different commemorative traditions.',
        highlights:
          'Read the plaques before circling the monuments. The tall stone obelisk and the bronze figure face the same public grounds, and the coastal edge helps you picture the setting of the battle.',
        address: 'Punta Engaño Road, Barangay Mactan, Lapu-Lapu City, Cebu',
        manager:
          'Lapu-Lapu City for visitor access and events; National Historical Commission of the Philippines for monument conservation.',
        transport:
          'From Fort San Pedro, take a taxi or ride-hailing car across to Lapu-Lapu City and set the destination to the shrine entrance on Punta Engaño Road.',
        route: [
          'Enter from Punta Engaño Road and read the historic markers.',
          'Compare the Lapulapu figure and the Magellan obelisk across the grounds.',
          'Finish with a view toward the water from the public path.'
        ],
        photoTip:
          'Step back along the paved plaza to fit the bronze figure and the obelisk into one wide shot.',
        advice:
          'Visit in the morning for more comfortable temperatures. Ask the city about access if your visit falls near the late-April commemoration.',
        faq: [
          {
            q: 'Are the Lapulapu monument and Magellan obelisk at the same stop?',
            a: 'Yes. Both stand in the Liberty Shrine grounds.'
          },
          {
            q: 'Is this the same stop as Magellan’s Cross?',
            a: 'The cross pavilion is in downtown Cebu City. This shrine is across the channel on Mactan Island.'
          }
        ]
      },
      fil: {
        name: 'Dambana ng Mactan',
        intro:
          'Ginugunita sa dambanang ito sa baybayin ng Lungsod ng Lapu-Lapu ang Labanan sa Mactan noong Abril 27, 1521. Paghambingin ang bantayog ni Lapulapu at ang obelisko para kay Ferdinand Magellan na itinayo noong 1866 upang makita ang dalawang magkaibang paraan ng paggunita sa iisang lugar.',
        highlights:
          'Basahin muna ang mga plaka bago umikot sa mga bantayog. Nasa iisang liwasan ang mataas na obeliskong bato at ang tansong rebulto. Mula sa may dalampasigan, mas madaling mailarawan ang tagpuan ng labanan.',
        address:
          'Punta Engaño Road, Barangay Mactan, Lungsod ng Lapu-Lapu, Cebu',
        manager:
          'Pamahalaang Lungsod ng Lapu-Lapu para sa pagbisita at mga kaganapan; Pambansang Komisyong Pangkasaysayan ng Pilipinas para sa pangangalaga sa mga bantayog.',
        transport:
          'Mula sa Fort San Pedro, sumakay ng taksi o mag-book ng kotse patungong Lapu-Lapu. Itakda ang babaan sa pasukan sa Punta Engaño Road.',
        route: [
          'Pumasok mula sa Punta Engaño Road at basahin ang mga panandang pangkasaysayan.',
          'Paghambingin ang rebulto ni Lapulapu at ang obelisko ni Magellan.',
          'Magtapos sa tanawing dagat mula sa daanang pampubliko.'
        ],
        photoTip:
          'Umatras sa sementadong liwasan para maisama sa iisang malapad na kuha ang rebulto at obelisko.',
        advice:
          'Mas presko ang pagbisita sa umaga. Magtanong sa lungsod tungkol sa pagpasok kung malapit sa paggunita sa huling bahagi ng Abril ang iyong lakad.',
        faq: [
          {
            q: 'Magkasama ba ang bantayog ni Lapulapu at ang obelisko ni Magellan?',
            a: 'Oo. Parehong nasa loob ng Dambana ng Kalayaan ang mga ito.'
          },
          {
            q: 'Dito rin ba matatagpuan ang Krus ni Magellan?',
            a: 'Nasa sentro ng Lungsod ng Cebu ang pabilyon ng krus. Nasa kabilang panig ng kipot sa Isla ng Mactan ang dambana.'
          }
        ]
      },
      ja: {
        name: 'マクタン・シュライン',
        intro:
          'ラプラプ市の海辺にあるこの史跡は、1521年4月27日のマクタンの戦いを記念しています。ラプラプの像と、1866年に建てられたフェルディナンド・マゼランのオベリスクを見比べると、一つの史跡に異なる二つの記憶が刻まれていることが分かります。',
        highlights:
          '記念碑を回る前に、それぞれの説明板を読みましょう。広場に立つ高い石のオベリスクと銅像を見比べ、海辺では戦いが起きた環境を思い描けます。',
        address: 'セブ州ラプラプ市マクタン地区、プンタ・エンガニョ通り',
        manager:
          '見学と行事はラプラプ市、記念碑の保存はフィリピン国家歴史委員会が担当。',
        transport:
          'サン・ペドロ要塞からタクシーか配車でラプラプ市へ渡り、プンタ・エンガニョ通りの史跡入口で降ります。',
        route: [
          'プンタ・エンガニョ通りから入り、史跡の説明板を読みます。',
          '広場でラプラプ像とマゼランのオベリスクを見比べます。',
          '見学用の通路から海を眺めて締めくくります。'
        ],
        photoTip:
          '舗装広場で少し後ろへ下がり、銅像とオベリスクを広角で一枚に収めましょう。',
        advice:
          '暑さを避けるなら午前中がおすすめです。4月下旬の記念行事の時期はラプラプ市に見学可否を確認してください。',
        faq: [
          {
            q: 'ラプラプ像とマゼランのオベリスクは同じ場所にありますか？',
            a: 'はい。両方ともリバティ・シュラインの敷地内にあります。'
          },
          {
            q: 'マゼランの十字架もここにありますか？',
            a: '十字架の八角堂はセブ市中心部にあります。この史跡は海峡を渡ったマクタン島です。'
          }
        ]
      },
      zh: {
        name: '麥克坦紀念公園',
        intro:
          '拉普拉普市這座海濱紀念地紀念 1521 年 4 月 27 日的麥克坦之戰。把拉普拉普銅像與 1866 年落成的麥哲倫方尖碑放在一起看，能理解同一處戰役遺址如何承載兩種不同的紀念傳統。',
        highlights:
          '繞行之前先讀各處銘牌，再比較同一廣場上的高聳石碑與銅像。沿公共步道走到海側，可以想像這場戰役所處的海岸環境。',
        address: '宿霧省拉普拉普市麥克坦區 Punta Engaño Road',
        manager:
          '拉普拉普市政府負責訪客通行與活動，菲律賓國家歷史委員會負責紀念碑維護。',
        transport:
          '從聖佩德羅堡搭計程車或叫車跨海前往拉普拉普市，將下車點設為 Punta Engaño Road 上的公園入口。',
        route: [
          '從 Punta Engaño Road 入園，先讀歷史告示。',
          '繞到廣場另一側比較拉普拉普銅像和麥哲倫方尖碑。',
          '最後沿公共步道到海側看海。'
        ],
        photoTip: '在鋪面廣場上退後幾步，用廣角把銅像和方尖碑收進同一個畫面。',
        advice:
          '早上到訪較涼爽。若行程接近四月下旬的紀念活動，出發前向市政府查詢開放安排。',
        faq: [
          {
            q: '拉普拉普銅像和麥哲倫方尖碑能一起參觀嗎？',
            a: '可以。兩座紀念物都在麥克坦紀念公園內。'
          },
          {
            q: '麥哲倫十字架也在這裡嗎？',
            a: '十字架亭在宿霧市中心。這座公園位於海峽對面的麥克坦島。'
          }
        ]
      }
    }
  },
  {
    slug: 'virgen-de-la-regla',
    mapQuery:
      'Virgen de la Regla Parish National Shrine Dimataga Street Poblacion Lapu-Lapu City Cebu',
    source:
      'https://thearchdioceseofcebu.com/jubilee/designated-jubilee-churches-in-cebu/',
    image: photo(
      'virgen-de-la-regla',
      'Virgen de la Regla church.JPG',
      'Tribu akru / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Virgen de la Regla National Shrine',
        intro:
          'In central Lapu-Lapu, the Virgen de la Regla parish is a pilgrimage church built around devotion to Our Lady of the Rule. It makes a useful contrast with the outdoor monuments of Mactan Shrine, offering a look at religious life in the old town of Opon.',
        highlights:
          'Pause outside to see the church frontage before entering. Inside, the dark image of Our Lady of the Rule is the focus of devotion; follow the movement of worshippers and any parish directions.',
        address: 'Dimataga Street, Poblacion, Lapu-Lapu City, Cebu',
        manager:
          'Parish of Nuestra Señora Virgen de la Regla, Archdiocese of Cebu.',
        transport:
          'From Fort San Pedro, take a taxi or booked car to Dimataga Street in central Lapu-Lapu. Give the church name as well as Poblacion when arranging the drop-off.',
        route: [
          'Start at the church frontage on Dimataga Street.',
          'When services and access permit, pause at the rear of the church before approaching the devotional area.',
          'Return to the forecourt and continue through central Opon.'
        ],
        photoTip:
          'Photograph the exterior from the church forecourt. Ask before photographing inside or near people at prayer.',
        advice:
          'Wear clothing suited to an active church and pause your sightseeing during services.',
        faq: [
          {
            q: 'What is the traditional name for this part of Lapu-Lapu?',
            a: 'Opon is the historical name and remains a useful local reference.'
          },
          {
            q: 'Can this be paired with Mactan Shrine?',
            a: 'Yes. Allow for a separate road transfer between central Lapu-Lapu and Punta Engaño Road.'
          }
        ]
      },
      fil: {
        name: 'Pambansang Dambana ng Virgen de la Regla',
        intro:
          'Sa sentro ng Lapu-Lapu, ang parokya ng Virgen de la Regla ay isang simbahang pinupuntahan ng mga deboto ng Mahal na Birhen. Ibang bahagi ng kasaysayan ng Mactan ang makikita rito: ang buhay-parokya sa lumang bayan ng Opon.',
        highlights:
          'Huminto muna sa tapat ng simbahan bago pumasok. Sa loob, tampok sa debosyon ang maitim na imahen ng Mahal na Birhen. Sundan ang daloy ng mga nagsisimba at ang mga tagubilin ng parokya.',
        address: 'Kalye Dimataga, Poblacion, Lungsod ng Lapu-Lapu, Cebu',
        manager:
          'Parokya ng Nuestra Señora Virgen de la Regla, Arkidiyosesis ng Cebu.',
        transport:
          'Mula sa Fort San Pedro, magtaksi o mag-book ng kotse patungong Kalye Dimataga sa sentro ng Lapu-Lapu. Banggitin ang pangalan ng simbahan at ang Poblacion sa pagtakda ng babaan.',
        route: [
          'Magsimula sa harapan ng simbahan sa Kalye Dimataga.',
          'Kung bukas at walang serbisyong maaabala, tumigil muna sa likuran ng loob bago lumapit sa lugar ng debosyon.',
          'Bumalik sa bakuran sa harap at ituloy ang lakad sa sentro ng Opon.'
        ],
        photoTip:
          'Kunan ang harapan mula sa bakuran ng simbahan. Magpaalam bago kumuha ng larawan sa loob o malapit sa mga nagdarasal.',
        advice:
          'Magsuot ng angkop sa simbahan at huminto sa pamamasyal habang may misa o serbisyong panrelihiyon.',
        faq: [
          {
            q: 'Ano ang dating tawag sa bahaging ito ng Lapu-Lapu?',
            a: 'Opon ang makasaysayang pangalan at ginagamit pa rin ito bilang lokal na palatandaan.'
          },
          {
            q: 'Puwede bang isabay ang Dambana ng Mactan?',
            a: 'Oo. Maglaan ng hiwalay na biyahe mula sentro ng Lapu-Lapu patungong Punta Engaño Road.'
          }
        ]
      },
      ja: {
        name: 'ビルヘン・デ・ラ・レグラ国立聖堂',
        intro:
          'ラプラプ中心部のビルヘン・デ・ラ・レグラ教会は、聖母への信仰を中心とする巡礼地です。海辺のマクタン・シュラインに続けて訪れると、旧市街オポンに根づく信仰の営みに触れられます。',
        highlights:
          'まず前庭から正面外観を見ましょう。礼拝堂では濃色の聖母像が信仰の中心です。参拝者の流れを優先し、教会の案内に従って見学します。',
        address: 'セブ州ラプラプ市ポブラシオン、ディマタガ通り',
        manager:
          'セブ大司教区、ヌエストラ・セニョーラ・ビルヘン・デ・ラ・レグラ小教区。',
        transport:
          'サン・ペドロ要塞からタクシーや配車でラプラプ中心部のディマタガ通りへ。降車先を伝える際は教会名と地区名の両方を添えましょう。',
        route: [
          'ディマタガ通りの教会正面から見学を始めます。',
          '開いていて礼拝に差し支えない場合は、堂内後方で立ち止まってから祈りの場に近づきます。',
          '前庭へ戻り、オポン中心部へ歩きます。'
        ],
        photoTip:
          '正面外観は前庭から撮影できます。堂内や祈る人の近くでは、先に許可を取りましょう。',
        advice:
          '礼拝の場に合った服装で訪れ、ミサや儀式の間は観光を控えましょう。',
        faq: [
          {
            q: 'この辺りは昔、何と呼ばれていましたか？',
            a: 'オポンという旧称が今も地元の目印として使われます。'
          },
          {
            q: 'マクタン・シュラインと同日に回れますか？',
            a: 'はい。ラプラプ中心部からプンタ・エンガニョ通りまでの車移動を別に見込んでください。'
          }
        ]
      },
      zh: {
        name: '規律聖母國家朝聖地',
        intro:
          '位在拉普拉普市中心的規律聖母教堂，是信眾朝聖和祈禱的場所。若已看過麥克坦紀念公園的海濱紀念碑，到這裡可以從另一個角度了解舊城奧蓬的地方信仰。',
        highlights:
          '進門前先在前院看教堂正面。堂內深色的規律聖母像是信仰焦點。隨禮拜人流行動，遵守堂區現場的指引。',
        address: '宿霧省拉普拉普市 Poblacion 區 Dimataga Street',
        manager: '宿霧總教區規律聖母堂區。',
        transport:
          '從聖佩德羅堡搭計程車或叫車到拉普拉普市中心的 Dimataga Street。設定下車點時同時使用教堂名稱與 Poblacion 區名。',
        route: [
          '從 Dimataga Street 的教堂正面開始。',
          '堂門開放且禮拜不受打擾時，先在後排停留，再走近敬禮區。',
          '回到前院，繼續步行遊覽奧蓬舊城。'
        ],
        photoTip: '在教堂前院拍攝外觀。拍室內或正在祈禱的人之前，先取得許可。',
        advice: '穿適合宗教場所的衣服，彌撒或其他儀式期間暫停觀光活動。',
        faq: [
          {
            q: '拉普拉普市的這一帶舊稱是什麼？',
            a: '奧蓬是歷史舊稱，也是至今仍可使用的地方指路名稱。'
          },
          {
            q: '可以與麥克坦紀念公園排在同一天嗎？',
            a: '可以，但要預留從市中心到 Punta Engaño Road 的車程。'
          }
        ]
      }
    }
  },
  {
    slug: 'olango-wildlife-sanctuary',
    mapQuery:
      'Olango Island Wildlife Sanctuary San Vicente Lapu-Lapu City Cebu',
    source: 'https://rsis.ramsar.org/ris/656',
    image: photo(
      'olango-wildlife-sanctuary',
      'Olango Island Wildlife Sanctuary.jpg',
      'Elmer nev valenzuela / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Olango Island Wildlife Sanctuary',
        intro:
          'The tidal flats at San Vicente on Olango Island form a wetland of international importance. Migratory waterbirds use the flats to feed, while the higher parts of the mangroves offer places to rest as the water rises.',
        highlights:
          'Read the landscape from the viewing point: open water, exposed feeding flats and mangroves. Ask the sanctuary staff how the day’s tide affects the view and look for movement along the waterline.',
        address: 'Barangay San Vicente, Olango Island, Lapu-Lapu City, Cebu',
        admission:
          'Register at the visitor centre and pay the applicable protected-area fees. Ferry tickets are separate.',
        manager:
          'Department of Environment and Natural Resources (DENR), Region VII.',
        transport:
          'Go to Angasil Port on Mactan and take the ferry to Santa Rosa, Olango. Arrange a tricycle from the landing to the sanctuary entrance in San Vicente.',
        route: [
          'Check the tide and book your return boat before heading to San Vicente.',
          'Ask at the sanctuary entry where to watch birds that day.',
          'Use the designated viewing area and return to Santa Rosa for the ferry.'
        ],
        photoTip:
          'Use binoculars or a long camera lens from the designated viewpoint. A wide shot of the mangrove fringe records the character of the site even on a quiet day.',
        advice:
          'Bring water, sun protection and a dry bag. Stay on designated routes and give feeding birds plenty of space.',
        faq: [
          {
            q: 'Does the visit require a boat?',
            a: 'Yes. The Angasil–Santa Rosa ferry connects Mactan and Olango.'
          },
          {
            q: 'What time offers the best birdwatching?',
            a: 'Ask about the tide and recent bird activity before leaving; visibility changes as water covers and uncovers the flats.'
          }
        ]
      },
      fil: {
        name: 'Santuwaryo ng mga Mailap na Hayop sa Isla ng Olango',
        intro:
          'Ang mga bahaging lumilitaw kapag kati sa San Vicente, Isla ng Olango, ay isang latian na kinikilalang mahalaga sa buong mundo. Dito nanginginain ang mga ibong dumaraan sa kanilang migrasyon. Kapag tumataas ang tubig, nagpapahinga sila sa matataas na bahagi ng bakawan.',
        highlights:
          'Mula sa tanawan, pagmasdan ang bukas na tubig, ang lupang lantad kapag kati at ang bakawan. Itanong sa kawani kung paano naaapektuhan ng taas ng tubig ang tanawin, at magmasid sa gilid ng tubig.',
        address:
          'Barangay San Vicente, Isla ng Olango, Lungsod ng Lapu-Lapu, Cebu',
        admission:
          'Magparehistro sa sentro ng bisita at bayaran ang kaukulang singil sa protektadong pook. Hiwalay ang tiket sa lantsa.',
        manager:
          'Kagawaran ng Kapaligiran at Likas na Yaman (DENR), Rehiyon VII.',
        transport:
          'Pumunta sa Daungan ng Angasil sa Mactan at sumakay ng lantsa pa-Santa Rosa, Olango. Mula roon, sumakay ng traysikel hanggang sa pasukan sa San Vicente.',
        route: [
          'Alamin ang oras ng pagtaas at pagbaba ng tubig at ayusin ang bangkang pabalik bago tumuloy sa San Vicente.',
          'Magtanong sa pasukan kung saan magandang magmasid ng ibon sa araw na iyon.',
          'Manatili sa inilaan na tanawan at bumalik sa Santa Rosa para sa lantsa.'
        ],
        photoTip:
          'Gumamit ng largabista o lente na pangmalayuan mula sa tanawan. Maganda ring kunan nang malapad ang hanay ng bakawan kapag kaunti ang ibon.',
        advice:
          'Magdala ng tubig, panangga sa araw at supot na hindi tinatablan ng tubig. Sundan ang itinakdang daan at huwag lumapit sa mga ibong nanginginain.',
        faq: [
          {
            q: 'Kailangan bang sumakay ng bangka?',
            a: 'Oo. Ang lantsang Angasil–Santa Rosa ang nagdurugtong sa Mactan at Olango.'
          },
          {
            q: 'Kailan pinakamagandang magmasid ng ibon?',
            a: 'Magtanong muna ukol sa taas ng tubig at kung may mga ibong namataan. Nagbabago ang tanawin habang natatakpan at muling lumilitaw ang dalampasigan.'
          }
        ]
      },
      ja: {
        name: 'オランゴ島野生生物保護区',
        intro:
          'オランゴ島サン・ビセンテの干潟は国際的に重要な湿地です。渡りをする水鳥は干潟で餌を取り、潮が満ちるとマングローブ林の高い場所で休みます。',
        highlights:
          '観察地点から沖合、干出した餌場、マングローブ林の順に眺めましょう。当日の潮が観察にどう影響するか係員に聞き、水際の動きを探してみてください。',
        address: 'セブ州ラプラプ市オランゴ島サン・ビセンテ地区',
        admission:
          'ビジターセンターで受け付けを済ませ、保護区の所定料金を支払います。フェリーは別料金です。',
        manager: 'フィリピン環境天然資源省（DENR）第7地域。',
        transport:
          'マクタン島のアンガシル港からフェリーでオランゴ島のサンタ・ロサへ。上陸後はトライシクルでサン・ビセンテの保護区入口へ移動します。',
        route: [
          '潮時を調べて帰りの船を手配してからサン・ビセンテへ向かいます。',
          '保護区の入口で、その日の鳥の観察場所を聞きます。',
          '指定の観察場所から眺め、サンタ・ロサへ戻ってフェリーに乗ります。'
        ],
        photoTip:
          '指定の観察地点から双眼鏡や望遠レンズを使いましょう。鳥が少ない日も、マングローブ林の縁を広角で撮ると湿地の表情が残ります。',
        advice:
          '飲料水、日よけ、防水袋を持参しましょう。指定ルートを守り、餌を取る鳥から距離を取ります。',
        faq: [
          {
            q: '船に乗る必要はありますか？',
            a: 'はい。マクタン島とオランゴ島を結ぶアンガシル〜サンタ・ロサ間のフェリーを利用します。'
          },
          {
            q: '観察に向いている時間帯はいつですか？',
            a: '出発前に潮時と最近の鳥の様子を聞きましょう。干潟が水に覆われたり現れたりするにつれて、見える範囲が変わります。'
          }
        ]
      },
      zh: {
        name: '奧蘭戈島野生動物保護區',
        intro:
          '奧蘭戈島聖維森特的潮間帶是具國際重要性的濕地。候鳥在裸露的潮灘覓食，潮水上漲時則可到紅樹林地勢較高處休息。',
        highlights:
          '從觀察點分辨開闊水域、裸露的覓食灘地與紅樹林。向保護區人員了解當天潮汐對視野的影響，再沿水線找尋鳥群活動。',
        address: '宿霧省拉普拉普市奧蘭戈島 San Vicente 區',
        admission: '先在訪客中心登記並繳交適用的保護區費用。渡輪船票另購。',
        manager: '菲律賓環境暨自然資源部（DENR）第七區。',
        transport:
          '先到麥克坦島 Angasil 碼頭，搭渡輪到奧蘭戈島 Santa Rosa。下船後搭三輪車到 San Vicente 的保護區入口。',
        route: [
          '先看潮汐並安排回程船，再往 San Vicente。',
          '到保護區入口時詢問當天適合觀鳥的位置。',
          '從指定觀察區賞鳥後回 Santa Rosa 搭船。'
        ],
        photoTip:
          '在指定觀察點用望遠鏡或長焦鏡頭。即使當天鳥少，也可用廣角記錄紅樹林與水面交界的景觀。',
        advice:
          '帶飲水、防曬用品和防水袋。留在指定路線上，與正在覓食的鳥群保持距離。',
        faq: [
          {
            q: '參觀一定要搭船嗎？',
            a: '要。Angasil 至 Santa Rosa 渡輪連接麥克坦島和奧蘭戈島。'
          },
          {
            q: '幾點最適合賞鳥？',
            a: '出發前先問潮汐與近期鳥況。潮水淹沒或露出灘地時，可見的景象會改變。'
          }
        ]
      }
    }
  },
  {
    slug: 'marcelo-fernan-bridge',
    mapQuery: 'Marcelo Fernan Bridge Mandaue Lapu-Lapu Cebu',
    source:
      'https://www.dpwh.gov.ph/dpwh/sites/default/files/issuances/DO_016_S2013.pdf',
    image: photo(
      'marcelo-fernan-bridge',
      'Marcelo Fernan Bridge spans and pylons (Mandaue, Cebu; 01-19-2024).jpg',
      'Patrickroque01 / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Marcelo Fernan Bridge',
        intro:
          'The second Mandaue–Mactan bridge takes its name from Marcelo B. Fernan under a Philippine law passed in 2000. Its low pylons and fans of cables make it a distinctive sight on the crossing between Cebu mainland and Mactan Island.',
        highlights:
          'Look at how the cables spread outward from the low towers to support the deck. From the side, the bridge’s horizontal line and the way ships pass underneath give a better sense of scale than the view from a moving vehicle.',
        address: 'Between Mandaue City and Lapu-Lapu City, Cebu',
        manager:
          'Department of Public Works and Highways, Cebu 6th District Engineering Office.',
        transport:
          'Cross in a taxi or booked vehicle headed from Mandaue to Mactan. For a longer look, use a public waterfront viewpoint with access off the bridge approaches, or a view from Island Central Mactan.',
        route: [
          'Plan the crossing as part of a trip toward Lapu-Lapu, rather than a roadside stop.',
          'Observe the cables and pylons while seated in your vehicle.',
          'Finish from the Mactan side with a side-on view of the span.'
        ],
        photoTip:
          'Frame the towers from a public waterfront viewing spot or the Mactan-side mall, well clear of traffic lanes.',
        advice:
          'There is no sightseeing stop in the carriageway. Photograph from an accessible viewpoint away from traffic.',
        faq: [
          {
            q: 'Is this Cebu–Cordova Link Expressway?',
            a: 'No. This bridge connects Mandaue and Lapu-Lapu; the expressway joins Cebu City and Cordova.'
          },
          {
            q: 'Does the bridge reach the airport area?',
            a: 'It crosses onto Mactan near the roads serving Mactan–Cebu International Airport.'
          }
        ]
      },
      fil: {
        name: 'Tulay Marcelo Fernan',
        intro:
          'Ipinangalan kay Marcelo B. Fernan ang ikalawang tulay ng Mandaue at Mactan sa bisa ng batas na ipinasa noong 2000. Makikilala ang tulay sa mabababang tore at mga kable nitong nakabuka na parang pamaypay.',
        highlights:
          'Pansinin kung paano kumakalat ang mga kable mula sa mabababang tore upang suportahan ang daanan. Kapag tiningnan mula sa gilid, mas makikita ang haba ng tulay at ang laki nito habang dumaraan ang mga barko sa ilalim.',
        address:
          'Sa pagitan ng Lungsod ng Mandaue at Lungsod ng Lapu-Lapu, Cebu',
        manager:
          'Kagawaran ng mga Pagawaing Bayan at Lansangan, Tanggapan ng Ikaanim na Distrito ng Cebu.',
        transport:
          'Tumawid sakay ng taksi o kotse mula Mandaue patungong Mactan. Para sa mas matagal na pagmamasid, pumunta sa tanawang bukas sa publiko sa tabi ng tubig o tumingin mula sa Island Central Mactan.',
        route: [
          'Isama ang pagtawid sa biyahe patungong Lapu-Lapu, at huwag huminto sa gilid ng tulay.',
          'Habang nakaupo sa sasakyan, pagmasdan ang mga tore at kable.',
          'Mula sa panig ng Mactan, tingnan nang patagilid ang buong tulay.'
        ],
        photoTip:
          'Kunan ang mga tore mula sa pampublikong tanawan sa tabing-dagat o mula sa pamilihan sa panig ng Mactan, malayo sa trapiko.',
        advice:
          'Walang hintuang pampasyal sa kalsada ng tulay. Kumuha ng litrato mula sa lugar na may ligtas na daan para sa bisita.',
        faq: [
          {
            q: 'Ito ba ang Cebu–Cordova Link Expressway?',
            a: 'Magkaiba ang mga ito. Ang tulay na ito ay nag-uugnay sa Mandaue at Lapu-Lapu; ang mabilisang lansangan ay nag-uugnay sa Lungsod ng Cebu at Cordova.'
          },
          {
            q: 'Malapit ba sa paliparan ang dulo ng tulay?',
            a: 'Sa panig ng Mactan, malapit ito sa mga daang papunta sa Pandaigdigang Paliparan ng Mactan–Cebu.'
          }
        ]
      },
      ja: {
        name: 'マルセロ・フェルナン橋',
        intro:
          'マンダウエとマクタンを結ぶ第2の橋は、2000年にフィリピンで制定された法律によってマルセロ・B・フェルナンにちなむ名が付けられました。低い主塔と扇状に張られたケーブルが、海峡を渡るときの目印です。',
        highlights:
          '低い主塔からケーブルが広がり、橋桁を支える構造に注目してください。橋を横から見ると、水平に伸びる橋桁と下を通る船を比べられ、その大きさがよく分かります。',
        address: 'セブ州マンダウエ市〜ラプラプ市',
        manager: 'フィリピン公共事業道路省、セブ第6地区事務所。',
        transport:
          'マンダウエからマクタンへ向かうタクシーや配車で渡ります。じっくり眺めるなら橋の取付道路から離れた公開の水辺の展望場所か、アイランド・セントラル・マクタンを利用します。',
        route: [
          'ラプラプへの移動と合わせて渡り、橋の車道では停車しません。',
          '車内で主塔やケーブルの配置を観察します。',
          'マクタン側に着いたら、横から橋全体を眺めます。'
        ],
        photoTip:
          '公開されている水辺の展望場所か、マクタン側の商業施設から主塔を撮影すると、車道に近づかずに撮れます。',
        advice:
          '車道に観光用の停車場所はありません。車が通らない見学場所から撮影しましょう。',
        faq: [
          {
            q: 'セブ・コルドバ連絡高速道路と同じ橋ですか？',
            a: 'この橋はマンダウエとラプラプを結びます。連絡高速道路はセブ市とコルドバを結びます。'
          },
          {
            q: '空港に近い橋ですか？',
            a: 'マクタン側では、マクタン・セブ国際空港へ向かう道路の近くに着きます。'
          }
        ]
      },
      zh: {
        name: '馬塞洛・費爾南大橋',
        intro:
          '這是連接曼達維與麥克坦島的第二座橋。菲律賓在 2000 年立法，以馬塞洛・費爾南為橋命名。低矮的橋塔與扇形排列的斜索，是兩岸跨海途中容易辨認的地標。',
        highlights:
          '先看斜索如何從低塔向外展開、支撐橋面。從側面看橋身，再把從橋下通過的船隻當作比例尺，更容易感受橋的尺度。',
        address: '宿霧省曼達維市與拉普拉普市之間',
        manager: '菲律賓公共工程與公路部，宿霧第六工程區辦公室。',
        transport:
          '從曼達維搭計程車或叫車前往麥克坦即可過橋。若要停留觀賞，可到遠離引道的公共海濱觀景處，或從麥克坦端的 Island Central Mactan 眺望。',
        route: [
          '把跨橋安排在前往拉普拉普市的車程中，避免在橋上停車。',
          '在車內觀察主塔、斜索和橋面。',
          '到麥克坦側後再從側面欣賞橋跨。'
        ],
        photoTip: '從公共水岸觀景點或麥克坦側商場構圖，可拍到橋塔並遠離車流。',
        advice: '橋面車道沒有觀光停車點，請到可安全抵達的觀景處拍照。',
        faq: [
          {
            q: '這是宿霧—科爾多瓦連接高速公路嗎？',
            a: '這座橋連接曼達維和拉普拉普，高速公路則連接宿霧市與科爾多瓦。'
          },
          {
            q: '從橋的麥克坦端能去機場嗎？',
            a: '可以，橋的麥克坦端接近通往麥克坦—宿霧國際機場的道路。'
          }
        ]
      }
    }
  },
  {
    slug: '10000-roses-cordova',
    mapQuery: '10000 Roses Cafe and More Day-as Cordova Cebu',
    source: 'https://www.cordova.gov.ph/tourism/roses',
    image: photo(
      '10000-roses-cordova',
      '10,000 roses in Cebu City.jpg',
      'Merzeee / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: '10,000 Roses in Cordova',
        intro:
          'This coastal installation in Barangay Day-as pairs a field of white LED roses with a viewing deck facing the water. It was inspired by the illuminated roses at Seoul’s Dongdaemun Design Plaza.',
        highlights:
          'Arrive with daylight left to see the white stems against the sea. Stay through dusk to watch their lights take over as the sky darkens, and look for the Cebu–Cordova Link Expressway from the deck.',
        address: 'Day-as Barangay Road, Cordova, Cebu',
        manager:
          '10,000 Roses Cafe & More; visitor information from the Cordova Tourism Office.',
        transport:
          'From the fort, book a car to 10,000 Roses Cafe in Day-as. By public transport, take a Cordova-bound service and arrange the final transfer into Day-as.',
        route: [
          'Enter from Day-as Barangay Road and see the rose field before dusk.',
          'Move to the deck for the channel and bridge view.',
          'Return to the rose field after the lights come on.'
        ],
        photoTip:
          'Use the rows of roses as leading lines, then make a wider exposure from the deck with the bridge in the distance.',
        advice:
          'Check the current admission and hours through the venue before travelling. Arrange your return ride before dusk if relying on a booked car.',
        faq: [
          {
            q: 'Are these real flowers?',
            a: 'The installation uses white LED roses, which are illuminated at dusk.'
          },
          {
            q: 'What bridge can I see from the deck?',
            a: 'The Cebu–Cordova Link Expressway is visible from the viewing deck.'
          }
        ]
      },
      fil: {
        name: '10,000 Rosas sa Cordova',
        intro:
          'Sa baybayin ng Barangay Day-as, katabi ng hanay ng mga puting rosas na LED ang tanawang nakaharap sa tubig. Hango ang disenyo sa mga rosas na may ilaw sa Dongdaemun Design Plaza sa Seoul.',
        highlights:
          'Dumating habang maliwanag pa upang makita ang mga puting tangkay sa harap ng dagat. Manatili hanggang takipsilim upang makitang lumiliwanag ang mga ito habang dumidilim ang langit. Mula sa tanawan, hanapin ang Cebu–Cordova Link Expressway.',
        address: 'Daang Pambarangay ng Day-as, Cordova, Cebu',
        manager:
          '10,000 Roses Cafe & More; impormasyon sa pagbisita mula sa Tanggapan ng Turismo ng Cordova.',
        transport:
          'Mula sa kuta, mag-book ng kotse patungong 10,000 Roses Cafe sa Day-as. Kung pampublikong sasakyan, sumakay patungong Cordova at humanap ng masasakyan para sa huling bahagi ng biyahe papasok ng Day-as.',
        route: [
          'Pumasok mula sa daang pambarangay at tingnan ang mga rosas bago dumilim.',
          'Umakyat sa tanawan para makita ang kipot at tulay.',
          'Bumalik sa hanay ng rosas kapag nakabukas na ang mga ilaw.'
        ],
        photoTip:
          'Gamitin ang mga hanay ng rosas upang dalhin ang tingin papasok sa larawan. Mula sa tanawan, kumuha ng mas malapad na larawan na kasama ang tulay sa malayo.',
        advice:
          'Alamin muna sa tagapangasiwa ang kasalukuyang bayad at oras. Kung magbu-book ng sasakyan, ayusin ang pag-uwi bago magtakipsilim.',
        faq: [
          {
            q: 'Tunay bang mga bulaklak ang mga ito?',
            a: 'Puting rosas na LED ang ginagamit sa tanawin at sinisindihan kapag takipsilim.'
          },
          {
            q: 'Anong tulay ang makikita mula sa tanawan?',
            a: 'Makikita mula roon ang Cebu–Cordova Link Expressway.'
          }
        ]
      },
      ja: {
        name: 'コルドバの1万本のバラ',
        intro:
          'ダイアス地区の海辺に広がる白いLEDのバラと、海峡に面する展望デッキを楽しめるスポットです。ソウルの東大門デザインプラザで展示された光るバラが着想源です。',
        highlights:
          '日が残るうちに到着すると、海を背景に白い花と茎がよく見えます。夕暮れには空が暗くなるにつれて光が際立ちます。展望デッキからセブ・コルドバ連絡高速道路も探してみましょう。',
        address: 'セブ州コルドバ、ダイアス地区道路',
        manager: '運営は10,000 Roses Cafe & More。観光案内はコルドバ観光局。',
        transport:
          'サン・ペドロ要塞から配車でダイアスの10,000 Roses Cafeへ。公共交通機関ならコルドバ方面行きに乗り、最後はダイアスまでの移動手段を手配します。',
        route: [
          'ダイアス地区道路から入り、日没前にバラの列を見ます。',
          '展望デッキから海峡と橋を眺めます。',
          'ライトがともったらバラの列に戻ります。'
        ],
        photoTip:
          'バラの列を画面の奥へ伸びるように構図を取ります。デッキでは遠くの橋も入れて広めに撮ります。',
        advice:
          '出発前に料金と営業時間を施設に確認してください。配車を利用する場合は日が暮れる前に帰りの便を手配しましょう。',
        faq: [
          {
            q: '本物の花ですか？',
            a: '白いLED製のバラで、夕暮れに点灯します。'
          },
          {
            q: 'デッキから見える橋は何ですか？',
            a: 'セブ・コルドバ連絡高速道路の橋が見えます。'
          }
        ]
      },
      zh: {
        name: '科爾多瓦萬朵玫瑰',
        intro:
          'Day-as 區的海岸展區把成排白色 LED 玫瑰與面向海峽的觀景平台放在一起。裝置的構想來自首爾東大門設計廣場的燈光玫瑰展。',
        highlights:
          '趁天還亮時到，先看白色花莖映襯海面的景象。待到日落，天空漸暗，玫瑰燈光越來越明顯。觀景平台也能望見宿霧—科爾多瓦連接高速公路的橋跨。',
        address: '宿霧省科爾多瓦 Day-as 區道路',
        manager:
          '10,000 Roses Cafe & More 營運，科爾多瓦觀光辦公室提供遊覽資訊。',
        transport:
          '從聖佩德羅堡叫車，目的地設為 Day-as 的萬朵玫瑰咖啡館。搭大眾運輸可先抵達科爾多瓦，再轉車進 Day-as。',
        route: [
          '從 Day-as 區道路進場，天黑前走一遍玫瑰區。',
          '往觀景平台看海峽與遠處橋梁。',
          '點燈後再回到玫瑰區欣賞。'
        ],
        photoTip:
          '讓花列從畫面前景延伸出去，再從觀景平台拍較寬的照片，把遠處的橋收進構圖。',
        advice:
          '出發前先向場館確認當天的收費及開放時間。若靠叫車往返，天黑前就安排回程。',
        faq: [
          { q: '展出的是鮮花嗎？', a: '裝置使用白色 LED 玫瑰，黃昏點亮。' },
          {
            q: '平台上能看到哪一座橋？',
            a: '可看到宿霧—科爾多瓦連接高速公路的跨海橋梁。'
          }
        ]
      }
    }
  },
  {
    slug: 'st-joseph-shrine-mandaue',
    mapQuery:
      'National Shrine and Parish of St Joseph Centro Mandaue City Cebu',
    source: 'https://philippineshrines.org/visayas/',
    image: photo(
      'st-joseph-shrine-mandaue',
      'The National Shrine of St. Joseph, Mandaue, Cebu, Jan 2024.jpg',
      'Ralff Nestor Nacor / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'National Shrine of St. Joseph, Mandaue',
        intro:
          'The church in Barangay Centro is the Catholic parish and national shrine of St. Joseph. Its feast in May anchors Mandaue’s city celebrations, and an ordinary visit offers time to notice the frontage and quiet nave.',
        highlights:
          'Start at the forecourt, where the entrance and pale façade are visible together. Inside, the long central aisle directs attention toward the altar and the devotional image of San Jose.',
        address: 'Barangay Centro, Mandaue City, Cebu',
        manager:
          'National Shrine and Parish of St. Joseph, Archdiocese of Cebu.',
        transport:
          'Take a Mandaue-bound jeepney or taxi from the Cebu City side; use the full shrine name and Barangay Centro for the final stop.',
        route: [
          'Begin in the forecourt and see the church entrance from square on.',
          'If the parish allows visitors during your stop, look down the nave from the back.',
          'Return through the forecourt toward central Mandaue.'
        ],
        photoTip:
          'From the forecourt, place the doorway in the middle of the frame to emphasize the symmetry of the façade.',
        advice:
          'Leave the central aisle clear during worship. Ask the parish about access before visiting around the May fiesta.',
        faq: [
          {
            q: 'When is Mandaue’s fiesta for St. Joseph?',
            a: 'The city identifies May 8 as the annual feast celebration; check the programme for that year’s events.'
          },
          {
            q: 'Is the shrine an active parish?',
            a: 'Yes. Services and parish arrangements take priority during a visit.'
          }
        ]
      },
      fil: {
        name: 'Pambansang Dambana ni San Jose sa Mandaue',
        intro:
          'Ang simbahan sa Barangay Centro ay ang parokyang Katoliko at pambansang dambana ni San Jose. Umiikot sa kapistahan nito tuwing Mayo ang pagdiriwang ng Mandaue. Sa karaniwang araw, mas madaling pagmasdan ang harapan at tahimik na gitnang bahagi ng simbahan.',
        highlights:
          'Magsimula sa bakuran, kung saan sabay na makikita ang pasukan at ang mapusyaw na harapan. Sa loob, ang mahabang gitnang daanan ang umaakay sa tingin patungo sa altar at sa imahen ni San Jose.',
        address: 'Barangay Centro, Lungsod ng Mandaue, Cebu',
        manager:
          'Pambansang Dambana at Parokya ni San Jose, Arkidiyosesis ng Cebu.',
        transport:
          'Mula sa Lungsod ng Cebu, sumakay ng dyip o taksi patungong Mandaue. Banggitin ang buong pangalan ng dambana at ang Barangay Centro para sa babaan.',
        route: [
          'Mula sa bakuran, tingnan nang harapan ang pasukan ng simbahan.',
          'Kung pinapayagan ng parokya, pagmasdan ang gitnang daanan mula sa likuran ng loob.',
          'Bumalik sa bakuran at magpatuloy sa sentro ng Mandaue.'
        ],
        photoTip:
          'Mula sa bakuran, ilagay ang pinto sa gitna ng larawan upang lumitaw ang simetriya ng harapan.',
        advice:
          'Panatilihing maluwag ang gitnang daanan habang may pagsamba. Magtanong sa parokya ukol sa pagpasok kapag malapit na ang kapistahan sa Mayo.',
        faq: [
          {
            q: 'Kailan ang kapistahan ni San Jose sa Mandaue?',
            a: 'Itinatakda ng lungsod ang taunang kapistahan sa Mayo 8. Tingnan ang programa para sa mga aktibidad sa taong iyon.'
          },
          {
            q: 'Aktibo pa ba ang parokya sa dambana?',
            a: 'Oo. Unahin ang mga gawain at alituntunin ng parokya sa pagbisita.'
          }
        ]
      },
      ja: {
        name: 'マンダウエ聖ヨセフ国立聖堂',
        intro:
          'セントロ地区にある聖ヨセフのカトリック教会で、国立聖堂にも指定されています。5月の祝日はマンダウエ市の祭りの中心となり、普段は正面外観や落ち着いた身廊をゆっくり見られます。',
        highlights:
          '前庭から入口と淡い色の正面外観を一緒に眺めます。堂内では長い中央通路が祭壇と聖ヨセフ像へ視線を導きます。',
        address: 'セブ州マンダウエ市セントロ地区',
        manager: 'セブ大司教区、聖ヨセフ国立聖堂・小教区。',
        transport:
          'セブ市側からマンダウエ方面のジープニーかタクシーを利用します。降車先は聖堂の正式名とセントロ地区を指定しましょう。',
        route: [
          '前庭で教会の入口を正面から見ます。',
          '見学できる時間なら、堂内後方から身廊を眺めます。',
          '前庭を通ってマンダウエ中心部へ戻ります。'
        ],
        photoTip:
          '前庭から入口を画面中央に据えると、正面の左右対称の形が際立ちます。',
        advice:
          '礼拝中は中央通路をふさがないようにします。5月の祝祭前後に訪れる場合は教会に見学可否を確認してください。',
        faq: [
          {
            q: 'マンダウエの聖ヨセフ祭はいつですか？',
            a: '市が案内する年ごとの祝日は5月8日です。当年の催しは公式の行事予定を確認しましょう。'
          },
          {
            q: 'ここは今も教区教会ですか？',
            a: 'はい。見学中は礼拝や小教区の指示を優先してください。'
          }
        ]
      },
      zh: {
        name: '曼達維聖若瑟國家朝聖地',
        intro:
          'Centro 區的聖若瑟教堂既是天主教堂區，也是國家朝聖地。每年五月的主保慶典是曼達維市節慶的重要部分，平時則可以細看教堂正面和安靜的中殿。',
        highlights:
          '從前院開始，可以同時看到入口與淺色立面。堂內的長中央走道把視線引向祭壇和聖若瑟像。',
        address: '宿霧省曼達維市 Centro 區',
        manager: '宿霧總教區聖若瑟堂區暨國家朝聖地。',
        transport:
          '從宿霧市一側搭往曼達維的吉普尼或計程車，下車點用教堂完整名稱和 Centro 區名。',
        route: [
          '在前院正面看教堂大門。',
          '堂區允許訪客進入時，從堂內後排看中央走道。',
          '回前院，再往曼達維市中心步行。'
        ],
        photoTip: '在前院讓門口對齊畫面中心，正立面的左右對稱會更清楚。',
        advice:
          '禮拜時讓出中央走道。若在五月慶典前後到訪，請先向堂區查詢訪客安排。',
        faq: [
          {
            q: '曼達維的聖若瑟慶典是何時？',
            a: '市政府把每年的 5 月 8 日列為慶典日，當年各項活動以節目表為準。'
          },
          { q: '朝聖地仍有堂區活動嗎？', a: '有。到訪時以禮拜與堂區安排為先。' }
        ]
      }
    }
  },
  {
    slug: 'bantayan-sa-hari',
    mapQuery: 'Bantayan sa Hari watchtower Looc Mandaue City Cebu',
    source: 'https://www.mandauecity.gov.ph/about/barangays/looc',
    image: photo(
      'bantayan-sa-hari',
      'Petron Mandaue Depot and Bantayan sa Hari (Looc, Mandaue, Cebu; 01-19-2024).jpg',
      'Patrickroque01 / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Bantayan sa Hari Watchtower',
        address: 'Barangay Looc, Mandaue City, Cebu',
        manager:
          'Visitor enquiries: Barangay Looc and the Mandaue City Tourism Office.',
        intro:
          'This round coastal watchtower survives in Looc near the first Mandaue–Mactan bridge. The low tower tells a different story from Fort San Pedro: its role was to keep watch on the channel and give the community early warning.',
        highlights:
          'Look for the short, cylindrical profile and the openings in its walls. Around it, working streets and the bridge show how much the waterfront has changed.',
        transport:
          'Use a booked car to reach Barangay Looc and ask for Bantayan sa Hari on the Mandaue side of the first bridge. Arrange a pickup on an accessible public road.',
        route: [
          'Identify a public approach in Looc before leaving the car.',
          'Observe the rounded tower from outside any barriers.',
          'Continue toward central Mandaue for the St. Joseph shrine.'
        ],
        photoTip:
          'Use a public vantage point that shows the tower’s rounded wall against the roofs and newer infrastructure of Looc.',
        advice:
          'Plan an exterior visit. Ask the barangay for current access and respect local barriers and private property.',
        faq: [
          {
            q: 'Which bridge is next to it?',
            a: 'Look on the Mandaue side of the first Mactan–Mandaue bridge, the Sergio Osmeña Bridge.'
          },
          {
            q: 'Can I see the town centre on the same trip?',
            a: 'Yes. St. Joseph’s shrine in Barangay Centro is another stop in Mandaue.'
          }
        ]
      },
      fil: {
        name: 'Tore ng Bantayan sa Hari',
        address: 'Barangay Looc, Lungsod ng Mandaue, Cebu',
        manager:
          'Para sa pagbisita: Barangay Looc at ang Tanggapan ng Turismo ng Lungsod ng Mandaue.',
        intro:
          'Nananatili sa Looc ang pabilog na toreng bantayan malapit sa unang tulay ng Mandaue at Mactan. Iba ang silbi nito sa Fort San Pedro: mula rito minamasdan ang kipot upang mabigyan ng maagang babala ang pamayanan.',
        highlights:
          'Hanapin ang mababa at pabilog na anyo at ang mga butas sa dingding. Makikita sa paligid nito ang mga abalang kalye at tulay na patunay ng pagbabago ng baybayin.',
        transport:
          'Mag-book ng kotse patungong Barangay Looc at hanapin ang Bantayan sa Hari sa panig ng Mandaue ng unang tulay. Magtakda ng sunduan sa pampublikong kalsadang madaling marating.',
        route: [
          'Humanap muna ng pampublikong daan sa Looc bago bumaba.',
          'Pagmasdan ang pabilog na tore mula sa labas ng mga harang.',
          'Magpatuloy sa sentro ng Mandaue upang makita ang dambana ni San Jose.'
        ],
        photoTip:
          'Mula sa lugar na bukas sa publiko, isama ang kurbadong dingding, mga bubong at mas bagong imprastraktura ng Looc.',
        advice:
          'Sa labas lamang magplanong mamasyal. Magtanong sa barangay tungkol sa daan at igalang ang mga harang at pribadong ari-arian.',
        faq: [
          {
            q: 'Aling tulay ang katabi nito?',
            a: 'Hanapin sa panig ng Mandaue ng unang tulay ng Mactan at Mandaue, ang Tulay Sergio Osmeña.'
          },
          {
            q: 'Puwede bang isabay ang sentro ng bayan?',
            a: 'Oo. Maaari ring puntahan ang dambana ni San Jose sa Barangay Centro ng Mandaue.'
          }
        ]
      },
      ja: {
        name: 'バンタヤン・サ・ハリ見張り塔',
        address: 'セブ州マンダウエ市ロオク地区',
        manager: '見学の問い合わせはロオク地区当局とマンダウエ市観光局。',
        intro:
          'ロオク地区に、マンダウエとマクタンを結ぶ最初の橋の近くで円形の見張り塔が残っています。サン・ペドロ要塞とは役割が異なり、海峡を見張って地域にいち早く知らせるための塔でした。',
        highlights:
          '低い円筒形の外観と壁の開口部に注目しましょう。周囲の生活道路や橋を見ると、この海辺がどれだけ変化したかが分かります。',
        transport:
          '配車でロオク地区へ向かい、最初の橋のマンダウエ側にあるバンタヤン・サ・ハリを指定します。迎えは車が入れる公道で手配します。',
        route: [
          '車を降りる前にロオク地区で通行可能な公道を確認します。',
          '規制があれば柵の外から円形の塔を見ます。',
          '続いてマンダウエ中心部の聖ヨセフ聖堂へ向かいます。'
        ],
        photoTip:
          '通行できる公共の場所から、曲面の壁とロオク地区の屋根や新しい建造物を一枚に収めます。',
        advice:
          '外観見学として計画しましょう。地区当局に当日の通行状況を聞き、規制箇所や私有地には入らないようにします。',
        faq: [
          {
            q: 'どの橋のそばですか？',
            a: '最初のマクタン〜マンダウエ間の橋、セルヒオ・オスメニャ橋のマンダウエ側です。'
          },
          {
            q: '市の中心部も一緒に回れますか？',
            a: 'はい。同じマンダウエ市のセントロ地区に聖ヨセフ聖堂があります。'
          }
        ]
      },
      zh: {
        name: '班塔延薩哈里瞭望塔',
        address: '宿霧省曼達維市 Looc 區',
        manager: '遊覽聯絡單位為 Looc 區公所與曼達維市觀光辦公室。',
        intro:
          '這座海岸圓塔位於 Looc 區，靠近最早連接曼達維與麥克坦的橋。它和聖佩德羅堡的用途不同，過去主要用於監看海峽，及早向社區發出警示。',
        highlights:
          '留意塔身低矮而呈圓筒形，牆上還有開口。環顧周圍的街道和橋梁，可以看出昔日瞭望塔所立的水岸如何變化。',
        transport:
          '叫車到 Looc 區，指定第一座跨海橋曼達維側的班塔延薩哈里。回程約在車輛能抵達的公共道路上會合。',
        route: [
          '下車前先找好 Looc 區可通行的公共路線。',
          '從圍欄或管制線外看圓塔。',
          '續往曼達維市中心參觀聖若瑟教堂。'
        ],
        photoTip:
          '從開放的公共位置，把曲面的塔牆、Looc 區的屋頂與後來興建的設施排進同一張照片。',
        advice:
          '把這裡安排成外觀短停。到場前可向區公所詢問通行狀況，並避開圍欄內和私人土地。',
        faq: [
          {
            q: '瞭望塔靠近哪一座橋？',
            a: '它在第一座麥克坦—曼達維橋，也就是塞爾希奧・奧斯梅尼亞橋的曼達維側。'
          },
          {
            q: '可以一起逛市中心嗎？',
            a: '可以，曼達維 Centro 區的聖若瑟教堂可排在同一次行程。'
          }
        ]
      }
    }
  },
  {
    slug: 'bagacay-point-lighthouse',
    mapQuery: 'Bagacay Point Lighthouse Catarman Liloan Cebu',
    source:
      'https://philhistoricsites.nhcp.gov.ph/registry_database/parola-ng-bagacay-point/',
    image: photo(
      'bagacay-point-lighthouse',
      'Bagacay Point Lighthouse, Philippines.jpg',
      'Ariah Van Os / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Bagacay Point Lighthouse',
        address: 'Barangay Catarman, Liloan, Cebu',
        manager:
          'Philippine Coast Guard for the navigation light; Liloan Tourism Office for visitor enquiries.',
        intro:
          'The lighthouse at Catarman helped vessels find the northeastern entrance to Cebu Harbor. The national historical marker records its 72-foot tower and the land set aside for it in 1904 during the American administration.',
        highlights:
          'Look for the pale octagonal shaft, the gallery near its top and the enclosed lantern. The tower’s slim shape stands out against the sea and the open sky of the headland.',
        transport:
          'From Cebu City, take a northbound bus or jeepney to Liloan and arrange a local ride to the Catarman lighthouse. Drivers can reach Liloan through Mandaue and Consolacion along the north road.',
        route: [
          'Approach from Catarman and read the marker where public access allows.',
          'Find a permitted exterior viewpoint for the shaft and lantern.',
          'Return through central Liloan for a snack stop.'
        ],
        photoTip:
          'Use a vertical composition with a little room above the lantern. On the ground, keep the horizon level and stay away from steep edges.',
        advice:
          'Treat it as an exterior visit and check local access before leaving Liloan. Wear shoes with grip for uneven ground.',
        faq: [
          {
            q: 'What is the local name?',
            a: 'Ask for the Parola in Catarman, Liloan.'
          },
          {
            q: 'Can I count on climbing the tower?',
            a: 'Plan to see it from outside and contact Liloan Tourism before travelling if internal access matters to you.'
          }
        ]
      },
      fil: {
        name: 'Parola ng Bagacay Point',
        address: 'Barangay Catarman, Liloan, Cebu',
        manager:
          'Tanod Baybayin ng Pilipinas para sa ilaw na gabay sa paglalayag; Tanggapan ng Turismo ng Liloan para sa mga tanong sa pagbisita.',
        intro:
          'Nagsilbing gabay ang parola ng Catarman sa mga barkong papasok sa hilagang-silangang bahagi ng Daungan ng Cebu. Nakatala sa pambansang pananda ang taas nitong 72 talampakan at ang lupang inilaan noong 1904 sa panahon ng pamahalaang Amerikano.',
        highlights:
          'Pansinin ang mapusyaw na toreng may walong gilid, ang balkonahe malapit sa tuktok at ang silid ng ilaw. Litaw ang makitid na tore sa malawak na langit at dagat.',
        transport:
          'Mula sa Lungsod ng Cebu, sumakay ng bus o dyip pahilaga hanggang Liloan. Doon humanap ng lokal na sasakyan patungo sa parola sa Catarman. Kung nagmamaneho, dumaan sa Mandaue at Consolacion sa lansangan pahilaga.',
        route: [
          'Dumaan sa Catarman at basahin ang pananda kung bukas sa publiko.',
          'Humanap ng pinahihintulutang tanawan sa labas upang makita ang tore at ilaw.',
          'Bumalik sa sentro ng Liloan para magmeryenda.'
        ],
        photoTip:
          'Kunan nang patayo at mag-iwan ng espasyo sa ibabaw ng ilaw. Panatilihing pantay ang guhit ng dagat at lumayo sa matatarik na gilid.',
        advice:
          'Magplanong tumingin mula sa labas at alamin ang daan bago umalis sa sentro ng Liloan. Magsuot ng sapatos na may kapit para sa hindi pantay na lupa.',
        faq: [
          {
            q: 'Ano ang lokal na tawag dito?',
            a: 'Itanong ang Parola sa Catarman, Liloan.'
          },
          {
            q: 'Puwede bang umakyat sa tore?',
            a: 'Magplanong makita ito mula sa labas. Makipag-ugnayan muna sa Turismo ng Liloan kung nais mong makapasok.'
          }
        ]
      },
      ja: {
        name: 'バガカイ岬灯台',
        address: 'セブ州リロアン、カタルマン地区',
        manager:
          '航路標識はフィリピン沿岸警備隊。見学の問い合わせはリロアン観光局。',
        intro:
          'カタルマンの灯台は、セブ港の北東側の入口へ船を導いてきました。国の史跡標識には塔の高さが72フィートであることと、米国統治期の1904年に土地が確保されたことが記されています。',
        highlights:
          '淡い色の八角形の塔身、上端近くの回廊、窓に囲まれた灯室に注目しましょう。海と空の開けた岬で細身の輪郭がよく見えます。',
        transport:
          'セブ市から北行きのバスかジープニーでリロアンに行き、現地の車でカタルマンの灯台へ。車ならマンダウエとコンソラシオンを経由する北行きの道路を使います。',
        route: [
          'カタルマンから近づき、一般に開放されていれば史跡標識を読みます。',
          '外側の見学可能な地点から塔と灯室を見ます。',
          'リロアンの中心部へ戻り、軽食で一休みします。'
        ],
        photoTip:
          '縦構図にして灯室の上に余白を取りましょう。水平線を傾けず、急な斜面の縁には近づきません。',
        advice:
          '外観見学として計画し、リロアン中心部を出る前に現地の通行状況を確認します。不整地に備え、滑りにくい靴を履きましょう。',
        faq: [
          {
            q: '地元では何と呼ばれていますか？',
            a: 'リロアンのカタルマンにあるパロラと伝えると通じます。'
          },
          {
            q: '灯台に登れますか？',
            a: '外観見学を前提にし、内部を見たい場合は出発前にリロアン観光局へ問い合わせてください。'
          }
        ]
      },
      zh: {
        name: '巴加凱岬燈塔',
        address: '宿霧省利洛安 Catarman 區',
        manager:
          '助航燈光由菲律賓海岸警衛隊負責，遊覽資訊可洽利洛安觀光辦公室。',
        intro:
          'Catarman 的燈塔為船隻指引宿霧港東北面的入口。國家歷史牌記錄了塔高 72 英尺，以及美國統治時期於 1904 年為燈塔劃出用地的歷史。',
        highlights:
          '留意淺色的八角形塔身、接近塔頂的環台與封閉式燈室。岬角上的海天背景，把纖長的輪廓襯得格外清楚。',
        transport:
          '從宿霧市搭北行巴士或吉普尼到利洛安，再轉當地車輛到 Catarman 的燈塔。開車可走經曼達維與孔索拉西翁的北向道路。',
        route: [
          '從 Catarman 接近，開放時先讀歷史牌。',
          '在允許停留的外側觀察塔身與燈室。',
          '回到利洛安市中心稍作休息。'
        ],
        photoTip:
          '使用直幅，燈室上緣留一點天空。地面取景時把海平線拍正，也要遠離陡坡邊緣。',
        advice:
          '以參觀外觀為主，離開利洛安市中心前先問當天能走到哪裡。路面不平時，穿止滑的鞋較好走。',
        faq: [
          {
            q: '當地怎麼稱呼這座燈塔？',
            a: '可以詢問利洛安 Catarman 的 Parola。'
          },
          {
            q: '能登上燈塔嗎？',
            a: '行程先按外觀參觀安排。若想進入內部，出發前向利洛安觀光辦公室查詢。'
          }
        ]
      }
    }
  },
  {
    slug: 'santa-teresa-church-talisay',
    mapQuery:
      'Archdiocesan Shrine of Santa Teresa de Avila Church Poblacion Talisay Cebu',
    source:
      'https://thearchdioceseofcebu.com/jubilee/designated-jubilee-churches-in-cebu/',
    image: photo(
      'santa-teresa-church-talisay',
      'Santa. Teresa de Avila Church, Talisay City, Cebu.jpg',
      'Francinehihao / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Santa Teresa de Avila Church, Talisay',
        address: 'Barangay Poblacion, Talisay City, Cebu',
        manager:
          'Parish and Archdiocesan Shrine of Santa Teresa de Avila, Archdiocese of Cebu.',
        intro:
          'This diocesan shrine in Poblacion is the parish of Talisay’s patron saint, Teresa of Ávila. Its neoclassical front makes a clear architectural stop before visiting the wartime landing memorial on the coast.',
        highlights:
          'Trace the triangular pediment and vertical lines on the façade. Next, look at the church and the adjoining convent together to see how the different building forms meet.',
        transport:
          'From the fort, take a taxi or a southbound public vehicle passing through Talisay. Give the driver Santa Teresa de Avila Church, Poblacion, with a local transfer if needed.',
        route: [
          'Start at the front of the church and study the lines of the façade.',
          'Pause where the adjoining convent can be seen from a public area.',
          'Visit quietly if the nave is open, then return to the forecourt.'
        ],
        photoTip:
          'Take a straight-on shot from the forecourt to show the church front, then move aside to fit the convent into the frame.',
        advice:
          'Keep gates and entrances clear. If visiting near the October feast for the patron, check the parish schedule first.',
        faq: [
          {
            q: 'Why is Teresa of Ávila important here?',
            a: 'She is the city’s patron saint, and the church serves as her archdiocesan shrine.'
          },
          {
            q: 'What other historic place is nearby?',
            a: 'The Talisay Landing memorial and coastal park are also in Poblacion.'
          }
        ]
      },
      fil: {
        name: 'Simbahan ng Santa Teresa de Avila sa Talisay',
        address: 'Barangay Poblacion, Lungsod ng Talisay, Cebu',
        manager:
          'Parokya at Dambana ng Arkidiyosesis ng Santa Teresa de Avila, Arkidiyosesis ng Cebu.',
        intro:
          'Ang dambana sa Poblacion ang parokya ng patrona ng Talisay na si Teresa ng Ávila. Mainam pagmasdan ang neoklasikong harapan bago tumuloy sa bantayog ng pagdaong noong digmaan sa baybayin.',
        highlights:
          'Sundan ng tingin ang tatsulok sa itaas at ang mga patayong linya ng harapan. Pagkatapos, tingnan nang magkasama ang simbahan at katabing kumbento upang makita kung paanong nagtatagpo ang magkaibang anyo ng gusali.',
        transport:
          'Mula sa kuta, magtaksi o sumakay ng pampublikong sasakyang patimog na dumaraan sa Talisay. Sabihin sa drayber na sa Simbahan ng Santa Teresa de Avila sa Poblacion ang punta at lumipat sa lokal na sakay kung kailangan.',
        route: [
          'Magsimula sa harapan at tingnan ang hugis ng simbahan.',
          'Huminto sa pampublikong lugar na tanaw ang katabing kumbento.',
          'Kung bukas ang simbahan, pumasok nang tahimik bago bumalik sa bakuran.'
        ],
        photoTip:
          'Kunan nang tuwid mula sa bakuran ang harapan. Pagkatapos ay lumipat sa gilid upang maisama ang kumbento.',
        advice:
          'Huwag harangan ang tarangkahan o pasukan. Tingnan muna ang iskedyul ng parokya kung malapit sa kapistahan ng patrona sa Oktubre.',
        faq: [
          {
            q: 'Bakit mahalaga rito si Teresa ng Ávila?',
            a: 'Patrona siya ng lungsod at ang simbahang ito ang kaniyang dambana sa arkidiyosesis.'
          },
          {
            q: 'May malapit bang ibang makasaysayang pook?',
            a: 'Nasa Poblacion din ang bantayog ng Pagdaong sa Talisay at ang liwasan sa baybayin.'
          }
        ]
      },
      ja: {
        name: 'タリサイのサンタ・テレサ・デ・アビラ教会',
        address: 'セブ州タリサイ市ポブラシオン地区',
        manager:
          'セブ大司教区、サンタ・テレサ・デ・アビラ小教区・大司教区聖堂。',
        intro:
          'ポブラシオンにある、タリサイの守護聖人アビラのテレサをまつる小教区教会です。海辺の上陸記念碑に行く前に、新古典主義の正面を見学できます。',
        highlights:
          '正面の三角形の破風と縦の線を目で追いましょう。隣の修道院と一緒に眺めると、異なる建物の形式が並ぶ様子が見えます。',
        transport:
          'サン・ペドロ要塞からタクシーか、タリサイを経由する南行きの公共交通機関を利用します。ポブラシオンのサンタ・テレサ・デ・アビラ教会を指定し、必要に応じて現地の車に乗り継ぎます。',
        route: [
          '教会正面から外観の線と形を観察します。',
          '通行できる場所で、隣接する修道院との並びを見ます。',
          '堂内が開いていれば静かに見学してから前庭へ戻ります。'
        ],
        photoTip:
          '前庭から正面をまっすぐ撮り、次に横へ移動して修道院も画面に入れましょう。',
        advice:
          '門や入口をふさがないようにしましょう。10月の守護聖人の祭り前後なら、小教区の予定を先に確認します。',
        faq: [
          {
            q: 'なぜアビラのテレサが大切なのですか？',
            a: 'タリサイ市の守護聖人であり、教会はテレサをまつる大司教区聖堂です。'
          },
          {
            q: '近くの史跡はどこですか？',
            a: 'タリサイ上陸記念碑と海辺の公園が、同じポブラシオン地区にあります。'
          }
        ]
      },
      zh: {
        name: '塔利賽阿維拉聖德蘭教堂',
        address: '宿霧省塔利賽市 Poblacion 區',
        manager: '宿霧總教區阿維拉聖德蘭堂區暨總教區朝聖地。',
        intro:
          'Poblacion 區的這座朝聖地供奉塔利賽的主保聖人阿維拉的德蘭。參觀海岸登陸紀念地前，可以先停留欣賞這裡的新古典主義立面。',
        highlights:
          '先看正面頂端的三角山牆和豎向線條，再一起看教堂和相鄰的修院，比較兩種建築形式如何並列。',
        transport:
          '從聖佩德羅堡搭計程車或經塔利賽的南行大眾運輸。說明目的地是 Poblacion 的阿維拉聖德蘭教堂，必要時換搭當地車輛。',
        route: [
          '從教堂正面開始觀察輪廓線條。',
          '到公共通行處看教堂與相鄰修院。',
          '堂門開放時安靜入內，然後回到前院。'
        ],
        photoTip: '在前院拍一張端正的正面照，再移向側面把修院也拍進去。',
        advice: '讓出入口及大門。若接近十月的主保慶典，先查看堂區的活動時間。',
        faq: [
          {
            q: '阿維拉的德蘭與塔利賽有什麼關係？',
            a: '她是塔利賽的主保聖人，這座教堂也是以她為名的總教區朝聖地。'
          },
          {
            q: '附近還有哪些史跡？',
            a: '塔利賽登陸紀念碑與海岸公園都在同一個 Poblacion 區。'
          }
        ]
      }
    }
  },
  {
    slug: 'talisay-landing',
    mapQuery:
      'Talisay Landing American Landing Monument Liberation Park Poblacion Talisay City Cebu',
    source:
      'https://philhistoricsites.nhcp.gov.ph/registry_database/pagdaong-sa-talisay/',
    image: photo(
      'talisay-landing',
      'Talisay landing site.jpg',
      'Nerfe22like / Wikimedia Commons'
    ),
    translations: {
      en: {
        name: 'Talisay Landing Memorial',
        address: 'Liberation Park, Barangay Poblacion, Talisay City, Cebu',
        manager: 'City Government of Talisay for the park and commemorations.',
        intro:
          'This memorial on the Talisay shoreline marks the 26 March 1945 landing of the U.S. Americal Division with the support of Filipino guerrillas. The landing helped set the stage for the liberation of Cebu City the following day.',
        highlights:
          'Find the historical marker and natural points of reference along the water. The sculpture, marker and open shoreline together tell the story more clearly than the figures alone.',
        transport:
          'Take the South Coastal Road from Cebu City by taxi or car and set the destination to the American Landing Monument in Talisay. Southbound public transport also serves Talisay; allow for a local ride to coastal Poblacion.',
        route: [
          'Start with the landmark’s historical plaque.',
          'Continue to the sculpture and look out over the shore.',
          'Follow the open portion of the promenade and return through Poblacion.'
        ],
        photoTip:
          'Frame the soldiers’ sculpture with the sea beyond it, and take a separate close photo of the historical marker to read later.',
        advice:
          'Use the designated path and pay attention to posted access around waterfront works or public events.',
        faq: [
          {
            q: 'What date does the monument commemorate?',
            a: 'The landing marked here took place on 26 March 1945.'
          },
          {
            q: 'Can I combine this with a church visit?',
            a: 'Yes. Santa Teresa de Avila Church is also in Talisay’s Poblacion district.'
          }
        ]
      },
      fil: {
        name: 'Bantayog ng Pagdaong sa Talisay',
        address:
          'Liwasan ng Kalayaan, Barangay Poblacion, Lungsod ng Talisay, Cebu',
        manager: 'Pamahalaang Lungsod ng Talisay para sa liwasan at paggunita.',
        intro:
          'Minamarkahan ng bantayog sa baybayin ng Talisay ang pagdaong ng Dibisyong Americal ng Estados Unidos noong Marso 26, 1945, sa tulong ng mga gerilyang Pilipino. Nakatulong iyon sa pagpapalaya ng Lungsod ng Cebu kinabukasan.',
        highlights:
          'Hanapin ang panandang pangkasaysayan at ang mga palatandaan sa tabing-dagat. Magkakasamang nagsasalaysay ang eskultura, pananda at bukas na baybayin.',
        transport:
          'Mula sa Lungsod ng Cebu, magtaksi o magmaneho sa lansangan sa timog na baybayin at itakda ang babaan sa Bantayog ng Pagdaong sa Talisay. May pampublikong sasakyang patimog na dumaraan sa Talisay; maglaan ng hiwalay na sakay papuntang Poblacion sa baybayin.',
        route: [
          'Simulan sa pagbasa ng panandang pangkasaysayan.',
          'Magpatuloy sa eskultura at tumingin sa dalampasigan.',
          'Sundan ang bukas na bahagi ng pasyalan at bumalik sa Poblacion.'
        ],
        photoTip:
          'Isama ang dagat sa likod ng eskultura ng mga sundalo. Kunan nang malapitan ang pananda para mabasa ulit pagkatapos.',
        advice:
          'Manatili sa itinakdang daanan at sundin ang mga paalala sa baybayin kapag may ginagawa o may pampublikong pagtitipon.',
        faq: [
          {
            q: 'Anong petsa ang ginugunita rito?',
            a: 'Naganap ang pagdaong noong Marso 26, 1945.'
          },
          {
            q: 'Puwede bang isabay ang pagpunta sa simbahan?',
            a: 'Oo. Nasa Poblacion din ang Simbahan ng Santa Teresa de Avila.'
          }
        ]
      },
      ja: {
        name: 'タリサイ上陸記念碑',
        address: 'セブ州タリサイ市ポブラシオン地区、解放公園',
        manager: '公園と記念行事はタリサイ市が担当。',
        intro:
          '1945年3月26日に米軍のアメリカル師団がフィリピンのゲリラ部隊の支援を受けて上陸したことを記念する海辺の史跡です。この上陸は翌日のセブ市解放につながりました。',
        highlights:
          '歴史を伝える標識を探し、水際の地形も手がかりにします。像だけでなく、説明板と開けた海岸を合わせて見ると、出来事の背景が分かります。',
        transport:
          'セブ市からタクシーなどで南部海岸道路を通り、タリサイのアメリカ軍上陸記念碑を指定します。南行きの公共交通機関でタリサイに入り、海辺のポブラシオン地区まで現地の車に乗り継ぐ方法もあります。',
        route: [
          '記念地の説明板から見学を始めます。',
          '兵士の像へ進み、海岸を眺めます。',
          '開放されている遊歩道を通り、ポブラシオン中心部に戻ります。'
        ],
        photoTip:
          '海を背景に兵士の像を撮り、説明板は後で読めるよう別に近くから撮っておきます。',
        advice:
          '指定された通路を利用し、海辺で工事や公開行事がある場合は掲示の案内に従いましょう。',
        faq: [
          {
            q: '何年何月何日の記念碑ですか？',
            a: 'ここで記念する上陸は1945年3月26日に行われました。'
          },
          {
            q: '教会も一緒に見学できますか？',
            a: 'はい。サンタ・テレサ・デ・アビラ教会もタリサイのポブラシオン地区にあります。'
          }
        ]
      },
      zh: {
        name: '塔利賽登陸紀念地',
        address: '宿霧省塔利賽市 Poblacion 區解放公園',
        manager: '塔利賽市政府負責公園及紀念活動。',
        intro:
          '塔利賽海岸的紀念地記錄 1945 年 3 月 26 日的登陸。當天美軍亞美利加師在菲律賓游擊隊支援下登陸，為翌日宿霧市的解放鋪路。',
        highlights:
          '找到歷史告示牌後，連同水邊地形一起看。把雕像、文字與開闊的海岸放在一起，更容易理解當時發生的事。',
        transport:
          '從宿霧市搭計程車或自駕走南部海岸公路，目的地設為塔利賽美軍登陸紀念碑。也可搭南行大眾運輸到塔利賽，再轉車到 Poblacion 海濱。',
        route: [
          '從紀念地的歷史碑文開始。',
          '到士兵像旁看向海岸。',
          '沿開放的濱海步道走一段，再回到 Poblacion。'
        ],
        photoTip: '用海面襯托士兵雕塑，再近拍一張告示牌，回程可以慢慢讀。',
        advice: '走指定通道，遇到水岸工程或公共活動時依現場告示行動。',
        faq: [
          { q: '這裡紀念哪一天？', a: '紀念的登陸發生在 1945 年 3 月 26 日。' },
          {
            q: '能和教堂排在一起參觀嗎？',
            a: '可以。阿維拉聖德蘭教堂同樣位於塔利賽 Poblacion 區。'
          }
        ]
      }
    }
  }
];
