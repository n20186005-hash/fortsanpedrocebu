import type { NearbyPlace } from './nearby-types';

const photos: Record<string, NonNullable<NearbyPlace['image']>> = {
  'plaza-independencia': {
    src: '/images/nearby/plaza-independencia.jpg',
    credit: 'Ralff Nestor Nacor',
    url: 'https://commons.wikimedia.org/wiki/File:Plaza_Independencia%2C_Cebu_City%2C_Jan_2024.jpg'
  },
  'national-museum-cebu': {
    src: '/images/nearby/national-museum-cebu.jpg',
    credit: 'Playdarica',
    url: 'https://commons.wikimedia.org/wiki/File:National_Museum_of_the_Philippines-Cebu.jpg'
  },
  'magellans-cross': {
    src: '/images/nearby/magellans-cross.jpg',
    credit: 'Carlo Joseph Moskito',
    url: "https://commons.wikimedia.org/wiki/File:Magellan's_Cross_in_Cebu.jpg"
  },
  'basilica-del-santo-nino': {
    src: '/images/nearby/basilica-del-santo-nino.jpg',
    credit: 'PatrickLloyd',
    url: 'https://commons.wikimedia.org/wiki/File:Basilica_del_Santo_Ni%C3%B1o_de_Cebu.jpg'
  },
  'cebu-metropolitan-cathedral': {
    src: '/images/nearby/cebu-metropolitan-cathedral.jpg',
    credit: 'Nicel Mae',
    url: 'https://commons.wikimedia.org/wiki/File:The_Cebu_Metropolitan_Cathedral_Church.jpg'
  },
  'casa-gorordo-museum': {
    src: '/images/nearby/casa-gorordo-museum.jpg',
    credit: 'CharMel Creations',
    url: 'https://commons.wikimedia.org/wiki/File:Casa_Gorordo_Cebu.jpg'
  },
  'yap-sandiego-ancestral-house': {
    src: '/images/nearby/yap-sandiego-ancestral-house.jpg',
    credit: 'Subhashish Panigrahi',
    url: 'https://commons.wikimedia.org/wiki/File:Yap-Sandiego_Ancestral_House%2C_Cebu_City.jpg'
  },
  'jesuit-house-museum': {
    src: '/images/nearby/jesuit-house-museum.jpg',
    credit: 'Patrickroque01',
    url: 'https://commons.wikimedia.org/wiki/File:Jesuit_House_Cebu_(Zulueta%2C_Cebu_City%3B_01-10-2024).jpg'
  },
  'heritage-of-cebu-monument': {
    src: '/images/nearby/heritage-of-cebu-monument.jpg',
    credit: 'A.C.T. Alejandre',
    url: 'https://commons.wikimedia.org/wiki/File:Heritage_of_Cebu_Monument%2C_Aug_2026.jpg'
  },
  'colon-street': {
    src: '/images/nearby/colon-street.jpg',
    credit: 'Ralff Nestor Nacor',
    url: 'https://commons.wikimedia.org/wiki/File:Colon_Street%2C_Cebu_City%2C_Jan_2024.jpg'
  },
  'carbon-market': {
    src: '/images/nearby/carbon-market.jpg',
    credit: 'Naplee12',
    url: 'https://commons.wikimedia.org/wiki/File:Carbon_Market_Cebu.jpg'
  }
};

const province = 'https://www.cebu.gov.ph/history/';
const basilica =
  'https://santoninodecebubasilica.org/chronicles/the-four-historical-markers-of-the-basilica/';

type PlaceCopy = NearbyPlace['translations']['en'];

function copy(
  name: string,
  intro: string,
  highlights: string,
  address: string,
  transport: string,
  route: PlaceCopy['route'],
  photoTip: string,
  advice: string,
  questions: [string, string][],
  practical: Pick<PlaceCopy, 'manager' | 'hours' | 'admission'> = {}
): PlaceCopy {
  return {
    name,
    intro,
    highlights,
    address,
    transport,
    route,
    photoTip,
    advice,
    faq: questions.map(([q, a]) => ({ q, a })),
    ...practical
  };
}

function place(
  slug: string,
  mapQuery: string,
  source: string,
  translations: NearbyPlace['translations']
): NearbyPlace {
  return { slug, mapQuery, source, image: photos[slug], translations };
}

export const core: NearbyPlace[] = [
  place(
    'plaza-independencia',
    'Plaza Independencia, Cebu City',
    'https://www.cebucity.gov.ph/wp-content/uploads/2022/07/22-06-00376-DGS-SECURITY-PBD.pdf#page=20',
    {
      en: copy(
        'Plaza Independencia',
        'The waterfront park outside Fort San Pedro offers a quiet pause between the fort and the old customs house.',
        'The plaza once faced the provincial capitol. Its paths and monuments show how the city used the ground outside the fort for civic life.',
        'A. Pigafetta Street, San Roque, Cebu City',
        'Walk out of Fort San Pedro into the plaza. Set a taxi drop-off at the plaza if starting here.',
        [
          'Start at the fort forecourt.',
          'Follow a park path past the monuments.',
          'Leave toward the Aduana building on A. Pigafetta Street.'
        ],
        'Use a path to lead the eye toward the fort wall and keep people using the walkway out of the frame.',
        'Save the exposed parts of the plaza for the cooler morning or late afternoon.',
        [
          [
            'Do I need a fort ticket for the park?',
            'The public plaza is outside the fort’s ticketed entrance.'
          ],
          [
            'What museum is nearby?',
            'The National Museum’s Cebu branch occupies the old customs house beside the plaza.'
          ]
        ],
        {
          manager: 'Cebu City Government (public plaza)',
          admission: 'Free public plaza'
        }
      ),
      fil: copy(
        'Plaza Independencia',
        'Ang liwasan sa tabing-dagat sa labas ng Fort San Pedro ay pahingahan sa pagitan ng kuta at lumang adwana.',
        'Dating nakaharap sa plaza ang kapitolyo ng lalawigan. Makikita sa mga landas at bantayog kung paano ginamit ang paligid ng kuta para sa mga gawaing sibiko.',
        'A. Pigafetta Street, San Roque, Lungsod ng Cebu',
        'Lumabas ng Fort San Pedro at tumuloy sa plaza. Kung dito magsisimula, magpababa ng taksi sa plaza.',
        [
          'Magsimula sa harap ng kuta.',
          'Sundan ang daanan sa tabi ng mga bantayog.',
          'Lumabas patungo sa gusali ng Aduana sa A. Pigafetta Street.'
        ],
        'Gawing gabay ng komposisyon ang daanan patungo sa pader ng kuta at iwasang maisama ang mga dumaraan.',
        'Ilaan sa umaga o dapithapon ang mga bahagi ng plaza na walang lilim.',
        [
          [
            'Kailangan ba ng tiket sa kuta para makapasok sa plaza?',
            'Nasa labas ng pasukan ng kuta ang pampublikong plaza.'
          ],
          [
            'Anong museo ang malapit?',
            'Nasa lumang adwana sa tabi ng plaza ang sangay ng Pambansang Museo sa Cebu.'
          ]
        ],
        {
          manager: 'Pamahalaang Lungsod ng Cebu (pampublikong liwasan)',
          admission: 'Libreng pampublikong liwasan'
        }
      ),
      ja: copy(
        'プラザ・インデペンデンシア',
        'サンペドロ要塞と旧税関の間でひと休みできる、港沿いの公園です。',
        'かつて州庁舎は広場に面していました。園路や記念碑から、要塞の外の土地が市民のためにどう使われてきたかが分かります。',
        'セブ市サン・ロケ、A. ピガフェッタ通り',
        'サンペドロ要塞の出口からそのまま広場へ。ここを起点にするならタクシーで広場を指定します。',
        [
          '要塞前から歩き始める。',
          '園路をたどり、記念碑を見る。',
          'A. ピガフェッタ通りの旧税関へ向かう。'
        ],
        '園路の線を使って要塞の壁へ視線を導き、通行人の写り込みを避けます。',
        '日陰のない場所は、涼しい朝か夕方に歩きましょう。',
        [
          [
            '要塞の入場券は必要ですか？',
            '公共の広場は、要塞の有料入口の外にあります。'
          ],
          [
            '近くに博物館はありますか？',
            'すぐそばの旧税関にフィリピン国立博物館セブ館があります。'
          ]
        ],
        { manager: 'セブ市政府（公共広場）', admission: '無料の公共広場' }
      ),
      zh: copy(
        '獨立廣場',
        '這座港邊公園就在聖佩德羅堡外，適合在堡壘與舊海關之間歇腳。',
        '早期的省議會大樓曾面向廣場。沿著步道看紀念碑，就能了解堡外空間如何成為城市公共生活的一部分。',
        '宿霧市聖羅克區 A. Pigafetta 街',
        '從聖佩德羅堡出口就能走進公園。若從這裡開始行程，可請計程車停在獨立廣場。',
        [
          '從堡壘前方起步。',
          '沿公園步道經過紀念碑。',
          '往 A. Pigafetta 街上的舊海關大樓離開。'
        ],
        '用步道帶出通往堡牆的視線，構圖時避開正在通行的行人。',
        '沒有遮蔭的路段可留到清晨或傍晚再走。',
        [
          ['逛廣場要買堡壘門票嗎？', '公共廣場在堡壘的售票入口外。'],
          ['附近有哪座博物館？', '廣場旁的舊海關大樓是菲律賓國家博物館宿霧館。']
        ],
        { manager: '宿霧市政府（公共廣場）', admission: '公共廣場免費開放' }
      )
    }
  ),
  place(
    'national-museum-cebu',
    'National Museum of the Philippines Cebu Old Customs House, A. Pigafetta Street, Cebu City',
    'https://www.nationalmuseum.gov.ph/nmp-cebu-2/',
    {
      en: copy(
        'National Museum of the Philippines – Cebu',
        'The Cebu branch fills the former Aduana customs house at the harbor with exhibits on regional nature and culture.',
        'William E. Parsons designed the customs house as part of Cebu’s City Beautiful plan. Built in 1910 for the port, it later housed Malacañan sa Sugbo before the museum conversion.',
        'Old Customs House, A. Pigafetta Street, San Roque, Cebu City',
        'Walk from Fort San Pedro via Plaza Independencia. For a taxi, specify the former Aduana on A. Pigafetta Street.',
        [
          'Look at the façade from the plaza approach.',
          'Start with a gallery on local landscapes or archaeology.',
          'Finish with fine art or ethnographic material to compare ways of representing Cebu.'
        ],
        'Pull back toward the plaza to fit the long façade into a single frame.',
        'Give the galleries their own time slot if you plan to visit the fort first.',
        [
          [
            'Does the museum charge admission?',
            'Admission to the Cebu branch is free.'
          ],
          [
            'Which building should I look for?',
            'The former Aduana, or Old Customs House, beside Plaza Independencia.'
          ]
        ],
        {
          manager: 'National Museum of the Philippines',
          hours: 'Daily, 9 am–5 pm, subject to museum notices',
          admission: 'Free'
        }
      ),
      fil: copy(
        'Pambansang Museo ng Pilipinas – Cebu',
        'Nasa dating gusali ng Aduana sa daungan ang sangay sa Cebu. Tampok dito ang mga eksibit tungkol sa kalikasan at kultura ng rehiyon.',
        'Bahagi ang adwana ng planong City Beautiful ni William E. Parsons. Itinayo ito noong 1910 para sa daungan at naging Malacañan sa Sugbo bago ginawang museo.',
        'Lumang Adwana, A. Pigafetta Street, San Roque, Lungsod ng Cebu',
        'Maglakad mula sa Fort San Pedro sa pamamagitan ng Plaza Independencia. Kung magtataksi, sabihin ang dating Aduana sa A. Pigafetta Street.',
        [
          'Tingnan ang harapan mula sa daanang nagmumula sa plaza.',
          'Magsimula sa isang galeriya tungkol sa kalikasan o arkeolohiya.',
          'Tapusin sa sining o etnograpiya para maihambing ang iba’t ibang pagtingin sa Cebu.'
        ],
        'Umatras patungo sa plaza upang maisama ang kabuuang haba ng harapan sa larawan.',
        'Maglaan ng hiwalay na oras sa museo kung uunahin mong bisitahin ang kuta.',
        [
          ['May bayad ba sa museo?', 'Libre ang pagpasok sa sangay ng Cebu.'],
          [
            'Aling gusali ang dapat hanapin?',
            'Ang dating Aduana o lumang adwana sa tabi ng Plaza Independencia.'
          ]
        ],
        {
          manager: 'Pambansang Museo ng Pilipinas',
          hours:
            'Araw-araw, ika-9 ng umaga–ika-5 ng hapon, ayon sa mga abiso ng museo',
          admission: 'Libre'
        }
      ),
      ja: copy(
        'フィリピン国立博物館セブ館',
        '港の旧税関アドゥアナを活用し、セブ周辺の自然と文化を紹介する博物館です。',
        'ウィリアム・E・パーソンズの都市美化計画の一環として設計され、1910年に港の税関として建設されました。マラカニアン・サ・スグボを経て博物館に転用されています。',
        'セブ市サン・ロケ、A. ピガフェッタ通り、旧税関',
        'サンペドロ要塞からプラザ・インデペンデンシアを通って歩きます。タクシーではA. ピガフェッタ通りの旧税関を指定します。',
        [
          '広場からの通り道で外観を見る。',
          '地域の自然や考古学の展示から見始める。',
          '美術や民族文化の展示で、セブのさまざまな側面を見比べる。'
        ],
        '広場側に下がると、横長の正面を一枚に収めやすくなります。',
        '先に要塞を見る場合も、博物館には別に時間を確保しておきましょう。',
        [
          ['入館料はいくらですか？', 'セブ館の入館料は無料です。'],
          [
            'どの建物に入ればよいですか？',
            'プラザ・インデペンデンシアの隣の旧税関アドゥアナです。'
          ]
        ],
        {
          manager: 'フィリピン国立博物館',
          hours: '毎日9:00〜17:00。変更は館の案内を確認',
          admission: '無料'
        }
      ),
      zh: copy(
        '菲律賓國家博物館宿霧館',
        '宿霧館設於港邊的舊海關大樓，展覽從當地自然環境談到區域文化。',
        '建築由威廉・E・帕森斯規劃，屬於宿霧的城市美化計畫。1910 年啟用時是港口海關，後來曾改作宿霧馬拉坎南宮，再轉為博物館。',
        '宿霧市聖羅克區 A. Pigafetta 街舊海關大樓',
        '從聖佩德羅堡穿過獨立廣場即可步行抵達。若搭計程車，可指定 A. Pigafetta 街的舊海關。',
        [
          '從廣場方向先看建築正面。',
          '由自然環境或考古展廳開始。',
          '最後逛美術或民族文化展區，對照不同展覽中的宿霧。'
        ],
        '往廣場方向拉開距離，把整片橫向立面拍進畫面。',
        '若先參觀堡壘，最好另留一段時間慢慢看展。',
        [
          ['參觀要買票嗎？', '宿霧館免費入場。'],
          ['該找哪一棟建築？', '獨立廣場旁的 Aduana，也就是舊海關大樓。']
        ],
        {
          manager: '菲律賓國家博物館',
          hours: '每日 09:00–17:00，異動以館方公告為準',
          admission: '免費'
        }
      )
    }
  ),
  place(
    'magellans-cross',
    "Magellan's Cross Pavilion, P. Burgos Street, Cebu City",
    'https://santoninodecebubasilica.org/sto-nino-updates/augustinians-honored-for-conservation-of-basilica-and-magellans-kiosk/',
    {
      en: copy(
        'Magellan’s Cross',
        'An octagonal pavilion at Plaza Sugbo marks the arrival of Magellan’s expedition in 1521 and the baptisms recorded in Cebu.',
        'A wooden cross stands beneath painted scenes in the pavilion. The historical marker outside puts both in the context of the encounter with Cebu’s rulers.',
        'Plaza Sugbo, P. Burgos Street, Cebu City',
        'Walk from Fort San Pedro toward Cebu City Hall and approach through Plaza Sugbo.',
        [
          'Find the octagonal pavilion on the city hall side.',
          'Read the historical marker by the pavilion.',
          'Step inside if access is open, then continue next door to the basilica.'
        ],
        'From just inside the threshold, tilt up to include the cross and ceiling without standing in the flow of visitors.',
        'Keep the entrance clear when people are queuing. Allow extra time if the basilica is busy.',
        [
          [
            'Is this the same stop as the basilica?',
            'The pavilion is its own landmark beside the church complex, so allow a stop for each.'
          ],
          [
            'What should I look for above the cross?',
            'The ceiling paintings depict the events associated with the 1521 expedition.'
          ]
        ],
        { manager: 'Order of Saint Augustine, Province of Santo Niño de Cebu' }
      ),
      fil: copy(
        'Krus ni Magellan',
        'Ginugunita ng walong-panig na pabilyon sa Plaza Sugbo ang pagdating ng ekspedisyon ni Magellan noong 1521 at ang mga pagbibinyag sa Cebu.',
        'Nakatayo ang krus na kahoy sa ilalim ng mga larawang ipininta sa kisame. Ipinapaliwanag ng panandang pangkasaysayan sa labas ang pakikipagtagpo ng ekspedisyon sa mga pinuno ng Cebu.',
        'Plaza Sugbo, P. Burgos Street, Lungsod ng Cebu',
        'Mula sa Fort San Pedro, maglakad patungo sa gusali ng pamahalaang lungsod at dumaan sa Plaza Sugbo.',
        [
          'Hanapin ang walong-panig na pabilyon sa panig ng munisipyo.',
          'Basahin ang panandang pangkasaysayan sa tabi ng pabilyon.',
          'Pumasok kung bukas, saka tumuloy sa katabing basilika.'
        ],
        'Mula sa bungad, itaas ang kamera upang makuha ang krus at kisame nang hindi nakaharang sa mga bisita.',
        'Panatilihing maluwag ang pasukan kapag may pila. Magdagdag ng oras kung maraming tao sa basilika.',
        [
          [
            'Iisa lang ba ito at ang basilika?',
            'May sariling pabilyon ang krus sa tabi ng bakuran ng simbahan. Maglaan ng oras sa parehong lugar.'
          ],
          [
            'Ano ang nasa itaas ng krus?',
            'Makikita sa mga pinta sa kisame ang mga tagpong kaugnay ng ekspedisyon noong 1521.'
          ]
        ],
        { manager: 'Orden ni San Agustin, Lalawigan ng Santo Niño de Cebu' }
      ),
      ja: copy(
        'マゼラン・クロス',
        'プラザ・スグボの八角堂は、1521年にマゼランの遠征隊が到着し、セブで洗礼が行われたことを伝えています。',
        '堂内には木の十字架が立ち、天井には当時を描いた絵があります。外の歴史標識では、遠征隊とセブの統治者の出会いについて読めます。',
        'セブ市P. ブルゴス通り、プラザ・スグボ',
        'サンペドロ要塞からセブ市庁舎へ向かい、プラザ・スグボを通って歩きます。',
        [
          '市庁舎側から八角堂を探す。',
          'そばの歴史標識を読む。',
          '開いていれば中を見て、隣のバシリカへ進む。'
        ],
        '入口近くから上向きに撮ると、通行を妨げずに十字架と天井を一枚に収められます。',
        '列があるときは入口を空けておきます。バシリカの混雑も考えて時間に余裕を持ちましょう。',
        [
          [
            'バシリカと同じ場所ですか？',
            '教会の隣ですが、十字架は独立した八角堂にあります。それぞれに時間を取りましょう。'
          ],
          [
            '十字架の上には何が描かれていますか？',
            '天井画には1521年の遠征にまつわる場面が描かれています。'
          ]
        ],
        { manager: '聖アウグスティノ修道会セブ・サント・ニーニョ管区' }
      ),
      zh: copy(
        '麥哲倫十字架',
        '蘇格博廣場的八角亭紀念麥哲倫船隊在 1521 年抵達，以及當年在宿霧發生的洗禮。',
        '亭內木十字架上方是描繪歷史場景的天頂畫。亭外的歷史紀念牌說明船隊與宿霧統治者相遇的背景。',
        '宿霧市 P. Burgos 街蘇格博廣場',
        '從聖佩德羅堡往宿霧市政廳步行，穿過蘇格博廣場即可看見八角亭。',
        [
          '從市政廳一側找八角亭。',
          '先讀亭旁的歷史紀念牌。',
          '亭內開放時入內參觀，再走到隔壁的聖嬰聖殿。'
        ],
        '站在門檻內側稍微仰拍，將十字架與天頂畫同時入鏡，留出通道。',
        '遇到排隊時別在門口停留。若聖殿人多，行程可多留一些時間。',
        [
          [
            '這裡和聖嬰聖殿是同一站嗎？',
            '八角亭位於教堂旁，是獨立地標，兩處可以分開停留。'
          ],
          ['十字架上方有什麼可看？', '天頂畫呈現與 1521 年航海遠征相關的場景。']
        ],
        { manager: '聖奧斯定修會宿霧聖嬰會省' }
      )
    }
  ),
  place(
    'basilica-del-santo-nino',
    'Basilica Minore del Santo Niño de Cebu, Osmeña Boulevard, Cebu City',
    basilica,
    {
      en: copy(
        'Basilica Minore del Santo Niño',
        'Cebu’s Augustinian basilica remains a place of worship centered on the image of the Santo Niño, the Holy Child.',
        'Read the historical markers around the complex and compare the stone church façade with the outdoor Pilgrim Center used for larger gatherings.',
        'Osmeña Boulevard, downtown Cebu City',
        'From Fort San Pedro, walk to Plaza Sugbo past the pavilion and follow the signed basilica entrance.',
        [
          'Look at the stone church façade.',
          'Read a marker before joining any line to enter.',
          'Move through the church quietly and leave room for people praying.'
        ],
        'Use the open forecourt to capture the façade without photographing worshippers.',
        'Dress for an active church and use the basilica’s current Mass timetable to plan a quieter visit.',
        [
          [
            'Can I combine the basilica with Magellan’s Cross?',
            'Yes. The pavilion is beside the complex and can be visited before or after the church.'
          ],
          [
            'Where can I find the Mass schedule?',
            'Use the schedule on the basilica’s website and allow for separate lines for veneration.'
          ]
        ],
        {
          manager: 'Order of Saint Augustine',
          hours: 'See the basilica’s published Mass and visitor schedules'
        }
      ),
      fil: copy(
        'Basilika Minore del Santo Niño',
        'Ang basilika ng mga Agustino sa Cebu ay pook-dalanginan na nakasentro sa imahen ng Santo Niño.',
        'Basahin ang mga panandang pangkasaysayan at ihambing ang batong harapan ng simbahan sa bukas na Pilgrim Center na ginagamit sa malalaking pagtitipon.',
        'Osmeña Boulevard, sentro ng Lungsod ng Cebu',
        'Mula sa Fort San Pedro, maglakad sa Plaza Sugbo, lampasan ang pabilyon at sundan ang karatula patungo sa pasukan ng basilika.',
        [
          'Tingnan ang batong harapan ng simbahan.',
          'Basahin muna ang isang panandang pangkasaysayan bago pumila.',
          'Manatiling tahimik sa loob at magbigay ng puwang sa mga nagdarasal.'
        ],
        'Kunan ang harapan mula sa bukas na patyo nang hindi kinukunan ang mga nagsisimba.',
        'Magsuot ng angkop sa simbahan at tingnan ang iskedyul ng misa upang makapili ng mas tahimik na oras.',
        [
          [
            'Puwede bang isabay ang Krus ni Magellan?',
            'Oo. Katabi ng bakuran ng simbahan ang pabilyon at maaaring bisitahin bago o pagkatapos pumasok sa basilika.'
          ],
          [
            'Saan makikita ang iskedyul ng misa?',
            'Tingnan ang website ng basilika. Maglaan ng dagdag na oras kung may hiwalay na pila sa paggalang sa imahen.'
          ]
        ],
        {
          manager: 'Orden ni San Agustin',
          hours: 'Tingnan ang inilalathalang iskedyul ng misa at pagbisita'
        }
      ),
      ja: copy(
        'サント・ニーニョ教会',
        'アウグスティノ会のバシリカは、幼きイエスの像「サント・ニーニョ」を中心とした信仰の場です。',
        '境内の歴史標識を読み、石造の聖堂正面と、大規模な集まりの会場となる屋外の巡礼者センターを見比べます。',
        'セブ市中心部、オスメニャ大通り',
        'サンペドロ要塞からプラザ・スグボへ。八角堂を過ぎたら案内に従って教会の入口へ進みます。',
        [
          '石造の正面を見る。',
          '列に並ぶ前に歴史標識を読む。',
          '堂内では静かに進み、祈る人の場所を空ける。'
        ],
        '前庭の開けた場所から正面を撮ると、参拝者の写り込みを避けやすくなります。',
        '教会にふさわしい服装で訪れましょう。混雑を避けるには公式のミサ時刻を確認します。',
        [
          [
            'マゼラン・クロスと一緒に回れますか？',
            'はい。八角堂は教会の隣なので、聖堂の前後に立ち寄れます。'
          ],
          [
            'ミサの予定はどこで見られますか？',
            '教会のウェブサイトで確認できます。聖像を拝むための列には別に時間を見込みます。'
          ]
        ],
        {
          manager: '聖アウグスティノ修道会',
          hours: '教会が公表するミサと参観の案内を確認'
        }
      ),
      zh: copy(
        '聖嬰聖殿',
        '這座由奧斯定會管理的聖殿仍是信仰場所，信眾在此敬禮聖嬰像。',
        '讀一讀教堂內外的歷史紀念牌，再比較石造立面與供大型宗教集會使用的露天朝聖中心。',
        '宿霧市中心 Osmeña 大道',
        '從聖佩德羅堡步行到蘇格博廣場，經過八角亭後依指示前往聖殿入口。',
        [
          '先看教堂的石造正面。',
          '排隊前讀一塊歷史紀念牌。',
          '入內後保持安靜，留空間給正在祈禱的人。'
        ],
        '從寬敞的前庭拍攝建築正面，避開正在禮拜的信眾。',
        '穿著適合教堂的衣服，並查彌撒時刻，挑人潮較少的時間前往。',
        [
          [
            '可以和麥哲倫十字架一起逛嗎？',
            '可以。十字架亭就在聖殿旁，參觀教堂前後都可順遊。'
          ],
          [
            '在哪裡看彌撒時刻？',
            '可查聖殿網站。若要排隊敬禮聖嬰像，請另外預留時間。'
          ]
        ],
        { manager: '聖奧斯定修會', hours: '參照聖殿公布的彌撒及參觀時段' }
      )
    }
  ),
  place(
    'cebu-metropolitan-cathedral',
    'Cebu Metropolitan Cathedral, P. Burgos Street, Cebu City',
    'https://philhistoricsites.nhcp.gov.ph/registry_database/katedral-ng-cebu/',
    {
      en: copy(
        'Cebu Metropolitan Cathedral',
        'The cathedral on P. Burgos Street is the seat of the Archdiocese of Cebu and a working church in the old city.',
        'Read the national historical marker and stand back from the broad façade to pick out its curved pediment and bell tower.',
        'P. Burgos Street, Cebu City',
        'Go north from the basilica area along P. Burgos Street and use marked crossings to reach the forecourt.',
        [
          'Approach through the forecourt.',
          'Read the historical marker and compare the front and bell tower.',
          'If the church is open, enter quietly before continuing toward Pari-an.'
        ],
        'Stand on the forecourt side of the street to fit the upper façade in the frame without stepping into traffic.',
        'Allow services and ceremonies to take priority over interior sightseeing.',
        [
          [
            'Is this the Santo Niño Basilica?',
            'The cathedral is a separate church and the archdiocesan seat.'
          ],
          [
            'Where is the main landmark on arrival?',
            'Look for the broad church façade and the bell tower on P. Burgos Street.'
          ]
        ],
        { manager: 'Archdiocese of Cebu' }
      ),
      fil: copy(
        'Katedral Metropolitan ng Cebu',
        'Nasa P. Burgos Street ang luklukan ng Arkidiyosesis ng Cebu at nananatili itong aktibong simbahan sa lumang lungsod.',
        'Basahin ang pambansang panandang pangkasaysayan at umatras nang kaunti upang makita ang kurbadong tuktok ng harapan at ang kampanaryo.',
        'P. Burgos Street, Lungsod ng Cebu',
        'Mula sa banda ng basilika, maglakad pahilaga sa P. Burgos Street at dumaan sa tawiran patungo sa harapan.',
        [
          'Lumapit sa pamamagitan ng patyo.',
          'Basahin ang pananda at ihambing ang harapan sa kampanaryo.',
          'Kung bukas, pumasok nang tahimik bago tumuloy sa Pari-an.'
        ],
        'Pumuwesto sa panig ng patyo sa halip na pumunta sa kalsada upang maisama ang itaas ng harapan sa larawan.',
        'Bigyang-daan ang mga misa at seremonya bago maglibot sa loob.',
        [
          [
            'Ito ba ang Basilika ng Santo Niño?',
            'Magkaibang simbahan ang dalawa. Ang katedral ang luklukan ng arkidiyosesis.'
          ],
          [
            'Anong palatandaan ang hahanapin ko?',
            'Hanapin ang malapad na harapan at kampanaryo sa P. Burgos Street.'
          ]
        ],
        { manager: 'Arkidiyosesis ng Cebu' }
      ),
      ja: copy(
        'セブ大聖堂',
        'P. ブルゴス通りに面するセブ大司教区の司教座聖堂で、旧市街の礼拝の場として今も使われています。',
        '国の歴史標識を読み、正面から少し距離をとって曲線を描く破風と鐘楼を見比べます。',
        'セブ市P. ブルゴス通り',
        'バシリカ周辺からP. ブルゴス通りを北へ歩き、横断歩道を使って前庭へ向かいます。',
        [
          '前庭から聖堂に近づく。',
          '歴史標識を読み、正面と鐘楼を見比べる。',
          '開いていれば静かに入り、その後パリアン方面へ進む。'
        ],
        '前庭側から狙うと、車道に出ずに正面上部まで写真に収められます。',
        'ミサや式があるときは、内部の見学より礼拝を優先します。',
        [
          [
            'サント・ニーニョ教会と同じですか？',
            '別の教会です。大聖堂には大司教区の司教座があります。'
          ],
          [
            '着いたら何を目印にしますか？',
            'P. ブルゴス通りで大きな正面と鐘楼を探してください。'
          ]
        ],
        { manager: 'セブ大司教区' }
      ),
      zh: copy(
        '宿霧都主教座堂',
        'P. Burgos 街上的座堂是宿霧總教區的主教座堂，也是舊城仍在使用的教堂。',
        '讀過國家歷史紀念牌後，可退幾步觀察寬闊立面上的曲線山牆，以及一旁的鐘樓。',
        '宿霧市 P. Burgos 街',
        '從聖嬰聖殿一帶沿 P. Burgos 街向北步行，走行人穿越道到教堂前庭。',
        [
          '從前庭走近教堂。',
          '讀歷史紀念牌，比較立面與鐘樓。',
          '教堂開放時可安靜入內，再繼續往巴里安區。'
        ],
        '留在前庭一側取景，可把立面上方拍進畫面，也不用踏進車道。',
        '遇到禮拜或儀式時，讓出教堂內部空間。',
        [
          [
            '這裡是聖嬰聖殿嗎？',
            '兩處是不同的教堂，這裡是宿霧總教區的主教座堂。'
          ],
          ['到達時要找什麼地標？', '在 P. Burgos 街找寬闊的教堂正面及鐘樓。']
        ],
        { manager: '天主教宿霧總教區' }
      )
    }
  ),
  place(
    'casa-gorordo-museum',
    'Casa Gorordo Museum, 35 Eduardo Aboitiz Street, Cebu City',
    'https://www.casagorordomuseum.org/',
    {
      en: copy(
        'Casa Gorordo Museum',
        'This Pari-an house museum follows four generations of the Gorordo family through the rooms of a nineteenth-century home.',
        'The house was built in the 1850s. Look at the contrast between its stone lower storey and timber living spaces, then connect them with the family history of Juan Gorordo, Cebu’s first Filipino bishop.',
        '35 Eduardo Aboitiz Street, Pari-an, Cebu City',
        'From Heritage of Cebu Monument, continue on foot through Pari-an. For a taxi, enter the house name and street number.',
        [
          'Look up at the upper floor from the entrance court.',
          'Explore the rooms in the order recommended by the museum.',
          'Finish by looking back at how the living floor sits above the stone base.'
        ],
        'Frame the timber windows above the stone wall from the courtyard where access is allowed.',
        'Check the museum’s current visit arrangements and save time for the interior interpretation.',
        [
          [
            'Who runs the house museum?',
            'Ramon Aboitiz Foundation, Inc. owns and manages it.'
          ],
          [
            'How does it differ from the Yap-Sandiego house?',
            'Casa Gorordo has its own collection and focuses on life in a different Pari-an household.'
          ]
        ],
        { manager: 'Ramon Aboitiz Foundation, Inc. (RAFI)' }
      ),
      fil: copy(
        'Museo ng Casa Gorordo',
        'Sa mga silid ng bahay na ito sa Pari-an makikilala ang apat na henerasyon ng pamilyang Gorordo noong ika-19 na siglo at mga sumunod na taon.',
        'Itinayo ang bahay noong dekada 1850. Ihambing ang batong ibabang palapag at ang mga silid na kahoy sa itaas, at alamin ang kaugnayan ng bahay kay Juan Gorordo, ang unang Pilipinong obispo ng Cebu.',
        '35 Eduardo Aboitiz Street, Pari-an, Lungsod ng Cebu',
        'Mula sa Bantayog ng Pamanang Cebu, magpatuloy sa paglalakad sa Pari-an. Kung magtataksi, ibigay ang pangalan at numero ng bahay.',
        [
          'Tingalain ang itaas na palapag mula sa patyo sa pasukan.',
          'Libutin ang mga silid ayon sa pagkakasunod na ipinapayo ng museo.',
          'Sa pagtatapos, balikan ang tanaw ng mga silid sa ibabaw ng batong pundasyon.'
        ],
        'Mula sa pinahihintulutang bahagi ng patyo, kunan ang mga bintanang kahoy sa ibabaw ng batong pader.',
        'Tingnan ang mga kasalukuyang patakaran ng museo at maglaan ng oras para sa mga paliwanag sa loob.',
        [
          [
            'Sino ang namamahala sa museo?',
            'Pag-aari at pinamamahalaan ito ng Ramon Aboitiz Foundation, Inc.'
          ],
          [
            'Ano ang kaibahan nito sa bahay na Yap-Sandiego?',
            'May sariling koleksiyon ang Casa Gorordo at ibang sambahayan sa Pari-an ang paksa nito.'
          ]
        ],
        { manager: 'Ramon Aboitiz Foundation, Inc. (RAFI)' }
      ),
      ja: copy(
        'カサ・ゴロルド博物館',
        'パリアン地区に残る19世紀の邸宅を歩きながら、ゴロルド家四世代の暮らしをたどる博物館です。',
        '邸宅は1850年代に建てられました。石造の下階と木造の居住階を見比べ、セブ初のフィリピン人司教フアン・ゴロルドの家族史に触れます。',
        'セブ市パリアン、エドゥアルド・アボイティス通り35番',
        'セブ遺産記念碑からパリアン地区を歩いて向かいます。タクシーには博物館名と番地を伝えます。',
        [
          '入口側の中庭から上階を見上げる。',
          '館の案内順に各部屋を見学する。',
          '最後に、石造部分の上に居住階が載る構造を振り返る。'
        ],
        '立ち入り可能な中庭から石壁の上の木製窓を狙います。',
        '来館方法を館の案内で確認し、館内解説を読む時間も見込んでおきましょう。',
        [
          [
            '誰が運営していますか？',
            'ラモン・アボイティス財団が所有し、運営しています。'
          ],
          [
            'ヤップ・サンディエゴ邸との違いは？',
            'こちらには独自の収蔵品があり、パリアンの別の一家の暮らしに焦点を当てています。'
          ]
        ],
        { manager: 'ラモン・アボイティス財団（RAFI）' }
      ),
      zh: copy(
        '戈羅爾多故居博物館',
        '走進巴里安區的這座十九世紀住宅，可以從不同房間認識戈羅爾多家族四代人的生活。',
        '故居建於 1850 年代。比較石造底層與木造起居空間，再了解宿霧首位菲律賓籍主教胡安・戈羅爾多的家族故事。',
        '宿霧市巴里安區 Eduardo Aboitiz 街 35 號',
        '從宿霧歷史遺產紀念碑穿過巴里安區步行前往。若搭計程車，可同時輸入館名和門牌。',
        [
          '從入口庭院抬頭看上層。',
          '照館方建議的順序參觀各房間。',
          '離開前再看一眼木造起居樓層與石造底層的關係。'
        ],
        '在允許停留的庭院取景，把石牆和上方的木窗收進畫面。',
        '出發前查看館方參觀安排，別把館內解說的時間排得太緊。',
        [
          ['誰管理這座博物館？', '由拉蒙・阿博伊蒂斯基金會擁有並管理。'],
          [
            '這裡和葉氏聖地牙哥祖屋有何不同？',
            '本館有獨立館藏，聚焦另一戶巴里安家族的生活。'
          ]
        ],
        { manager: '拉蒙・阿博伊蒂斯基金會（RAFI）' }
      )
    }
  ),
  place(
    'yap-sandiego-ancestral-house',
    'Yap-Sandiego Ancestral House, Mabini Street, Cebu City',
    'https://veejayaragon.wixsite.com/yapsandiego/about-us',
    {
      en: copy(
        'Yap-Sandiego Ancestral House',
        'A late seventeenth-century merchant family home in Pari-an, directly across from the Heritage of Cebu Monument.',
        'The Yap and Sandiego family histories meet here. Look for the coral stone on the lower floor and dense molave timber above, then compare the building itself with the antiques inside.',
        'Mabini Street at Lopez Jaena Street, Pari-an, Cebu City',
        'Walk from Colon Street toward the Pari-an monument. Use the crossing before moving from the monument side to the house entrance.',
        [
          'Find the house on the Mabini Street side.',
          'Start with the stonework and downstairs displays.',
          'Ask about the steep stairs before heading up to see the furnished rooms.'
        ],
        'Photograph the street-facing wall at an angle so the depth of the eaves is visible without joining the traffic.',
        'Keep bags close to the body in the narrow rooms and on the stairs.',
        [
          [
            'Is the house opposite the monument?',
            'Yes. The entrance is on the Mabini Street side near Lopez Jaena Street.'
          ],
          [
            'Can I see part of the house without using the staircase?',
            'Start with the ground floor and ask staff which displays are accessible there.'
          ]
        ],
        { manager: 'Yap-Sandiego family' }
      ),
      fil: copy(
        'Bahay na Ninuno ng Yap-Sandiego',
        'Tahanan ito ng isang pamilyang mangangalakal sa Pari-an mula sa huling bahagi ng ika-17 siglo, katapat ng Bantayog ng Pamanang Cebu.',
        'Dito nagtatagpo ang kasaysayan ng mga Yap at Sandiego. Hanapin ang batong korales sa ibaba at matigas na kahoy na molave sa itaas bago tingnan ang mga antigong gamit sa loob.',
        'Kanto ng Mabini Street at Lopez Jaena Street, Pari-an, Lungsod ng Cebu',
        'Maglakad mula sa Colon Street patungo sa bantayog ng Pari-an. Gumamit ng tawiran mula sa panig ng bantayog patungo sa bahay.',
        [
          'Hanapin ang bahay sa panig ng Mabini Street.',
          'Unahin ang batong dingding at mga eksibit sa ibaba.',
          'Magtanong tungkol sa matarik na hagdan bago umakyat sa mga silid na may muwebles.'
        ],
        'Kunan nang pahilis mula sa bangketa upang makita ang lalim ng bubong nang hindi pumapasok sa daanan ng sasakyan.',
        'Ilapit sa katawan ang bag sa makikitid na silid at hagdan.',
        [
          [
            'Katapat ba ng bantayog ang bahay?',
            'Oo. Nasa panig ng Mabini Street ang pasukan, malapit sa Lopez Jaena Street.'
          ],
          [
            'May makikita ba kung hindi aakyat ng hagdan?',
            'Magsimula sa ibabang palapag at itanong sa mga kawani kung aling mga eksibit ang naroon.'
          ]
        ],
        { manager: 'Pamilya Yap-Sandiego' }
      ),
      ja: copy(
        'ヤップ・サンディエゴ旧邸',
        'セブ遺産記念碑の向かいに立つ、17世紀末のパリアンの商家です。',
        'ヤップ家とサンディエゴ家の歴史が重なる家です。下階のサンゴ石と上階の硬いモラベ材を見てから、建物と室内の調度品を見比べます。',
        'セブ市パリアン、マビニ通りとロペス・ハエナ通りの角',
        'コロン通りからパリアンの記念碑方面へ。記念碑側から邸宅の入口へ移る際は横断歩道を利用します。',
        [
          'マビニ通り側で邸宅を探す。',
          '石積みと一階の展示を見る。',
          '急な階段が気になる場合は係員に相談し、上階の調度品を見に行く。'
        ],
        '歩道から斜めに狙うと、車道に出ずに軒の奥行きを見せられます。',
        '狭い部屋や階段では荷物を体の近くに寄せましょう。',
        [
          [
            '記念碑の向かいにありますか？',
            'はい。入口はロペス・ハエナ通りに近いマビニ通り側です。'
          ],
          [
            '階段を上らずに見学できますか？',
            '一階から見始め、見られる展示を係員に尋ねてください。'
          ]
        ],
        { manager: 'ヤップ・サンディエゴ家' }
      ),
      zh: copy(
        '葉氏聖地牙哥祖屋',
        '十七世紀末的巴里安商人住宅，與宿霧歷史遺產紀念碑隔街相望。',
        '葉家與聖地牙哥家族的歷史在此交會。先看底層的珊瑚石與樓上的莫拉韋硬木，再對照屋內收藏的古董。',
        '宿霧市巴里安區 Mabini 街與 Lopez Jaena 街口',
        '從科隆街步行往巴里安紀念碑，由行人穿越道到街對面的祖屋入口。',
        [
          '在 Mabini 街一側找祖屋。',
          '先看石牆和底層展品。',
          '樓梯較陡，可先詢問館方再上樓看房間陳設。'
        ],
        '從人行道斜拍臨街外牆，可帶出屋簷的深度，無須站進車道。',
        '經過狹窄的房間和樓梯時，將包包靠近身體。',
        [
          [
            '祖屋在紀念碑正對面嗎？',
            '是，入口在 Mabini 街一側，靠近 Lopez Jaena 街口。'
          ],
          [
            '不上樓也有東西可看嗎？',
            '可先參觀底層，並向工作人員詢問有哪些展品可看。'
          ]
        ],
        { manager: '葉氏聖地牙哥家族' }
      )
    }
  ),
  place(
    'jesuit-house-museum',
    '1730 Jesuit House Museum, 26 Zulueta Street, Cebu City',
    'https://www.visitmuseums.ph/listings/the-1730-jesuit-house-museum',
    {
      en: copy(
        '1730 Jesuit House Museum',
        'An old Pari-an residence survives inside a working hardware warehouse, where a guided visit uncovers a layer of Cebu that is easy to miss from the street.',
        'The house and archaeological displays trace trade, faith and migration in old Cebu. The change from a working warehouse to the historic interior is part of what makes this stop distinct.',
        '26 Zulueta Street, Cebu City',
        'Walk from Heritage of Cebu Monument to Zulueta Street. Look for the museum sign at the warehouse entrance.',
        [
          'Check in at the museum desk on Zulueta Street.',
          'Follow the guide into the historic house and examine the old structure.',
          'Make time for the displays on the people and trade of Pari-an.'
        ],
        'Ask the guide where to photograph the old structure. Keep clear of the warehouse’s working areas.',
        'Plan this as a guided stop and check museum notices before a holiday visit. The museum lists Sunday as closed.',
        [
          [
            'Is the entrance really at a hardware warehouse?',
            'Yes. Look for the museum sign at 26 Zulueta Street.'
          ],
          [
            'Is the guide included?',
            'The museum listing includes a guided tour with the admission fee.'
          ]
        ],
        {
          manager: 'Sy family (museum stewardship)',
          hours: 'Monday–Saturday, 8 am–4 pm. Closed Sunday',
          admission: 'Paid entry with guided tour'
        }
      ),
      fil: copy(
        'Museo ng Bahay ng mga Heswita noong 1730',
        'Nasa loob ng ginagamit na bodega ng kasangkapan ang lumang bahay na ito sa Pari-an. Sa paglilibot na may gabay, makikita ang piraso ng kasaysayan ng Cebu na madaling malampasan sa kalye.',
        'Tinatalakay ng bahay at mga eksibit na arkeolohikal ang kalakalan, pananampalataya at paglipat ng mga tao. Bahagi ng karanasan ang pagtawid mula sa gumaganang bodega patungo sa lumang tahanan.',
        '26 Zulueta Street, Lungsod ng Cebu',
        'Maglakad mula sa Bantayog ng Pamanang Cebu patungong Zulueta Street. Hanapin ang karatula ng museo sa pasukan ng bodega.',
        [
          'Magpatala sa mesa ng museo sa Zulueta Street.',
          'Sundan ang gabay sa lumang bahay at siyasatin ang pagkakayari nito.',
          'Maglaan ng oras para sa mga eksibit tungkol sa mga tao at kalakalan sa Pari-an.'
        ],
        'Itanong sa gabay kung saan maaaring kumuha ng larawan ng bahay at lumayo sa mga bahagi ng bodega na ginagamit sa trabaho.',
        'Maglaan ng oras para sa paglilibot na may gabay at tingnan ang mga abiso bago bumiyahe tuwing pista opisyal. Sarado tuwing Linggo.',
        [
          [
            'Nasa bodega ba talaga ang pasukan?',
            'Oo. Hanapin ang karatula ng museo sa 26 Zulueta Street.'
          ],
          [
            'Kasama ba ang gabay sa bayad?',
            'Ayon sa tala ng museo, kasama sa bayad sa pagpasok ang paglilibot na may gabay.'
          ]
        ],
        {
          manager: 'Pamilyang Sy (tagapangasiwa ng museo)',
          hours:
            'Lunes–Sabado, ika-8 ng umaga–ika-4 ng hapon. Sarado tuwing Linggo',
          admission: 'May bayad ang pagpasok at kasama ang gabay'
        }
      ),
      ja: copy(
        '1730年イエズス会邸宅博物館',
        'パリアンの古い邸宅が現役の金物倉庫の中に残っています。通りからは気づきにくいセブの歴史を、ガイドとともにたどります。',
        '邸宅と考古資料の展示は、旧セブの交易、信仰、人の移動を伝えます。働く倉庫から歴史的な邸内へ入っていく体験もこの館ならではです。',
        'セブ市スルエタ通り26番',
        'セブ遺産記念碑からスルエタ通りへ。倉庫入口にある博物館の案内を探します。',
        [
          'スルエタ通りの博物館受付で手続きをする。',
          'ガイドについて邸宅に入り、古い構造を観察する。',
          'パリアンの住民や交易を紹介する展示にも時間を取る。'
        ],
        '邸宅を撮ってよい場所をガイドに確認し、倉庫の作業区域には立ち入らないようにします。',
        'ガイド見学の時間を確保し、祝日は出発前に館の案内を確認します。日曜は休館です。',
        [
          [
            '金物倉庫に入口があるのですか？',
            'はい。スルエタ通り26番で博物館の案内を探してください。'
          ],
          [
            '入館料にガイドは含まれますか？',
            '博物館の案内によると、入館料にガイド付き見学が含まれます。'
          ]
        ],
        {
          manager: 'シー家（博物館の運営）',
          hours: '月〜土曜8:00〜16:00。日曜休館',
          admission: '有料。ガイド付き'
        }
      ),
      zh: copy(
        '1730 耶穌會故居博物館',
        '巴里安老宅藏在仍在使用的五金倉庫裡，跟著導覽才能看見從街上容易錯過的宿霧歷史。',
        '故居與考古展品說明早期宿霧的貿易、信仰與移居史。由作業中的倉庫進入老宅，也是這座博物館獨有的體驗。',
        '宿霧市 Zulueta 街 26 號',
        '從宿霧歷史遺產紀念碑步行到 Zulueta 街，在倉庫入口找博物館招牌。',
        [
          '到 Zulueta 街的博物館櫃台報到。',
          '跟導覽員進入故居，觀察老宅結構。',
          '留時間看看巴里安居民和貿易的相關展品。'
        ],
        '先問導覽員可在哪裡拍老宅，並避開倉庫的作業區。',
        '請預留導覽時間，遇假日可先查館方公告。週日休館。',
        [
          ['入口真的在五金倉庫嗎？', '是，請在 Zulueta 街 26 號找博物館招牌。'],
          ['門票包含導覽嗎？', '依博物館參觀資訊，入場費包含導覽。']
        ],
        {
          manager: '施家（博物館管理）',
          hours: '週一至週六 08:00–16:00，週日休館',
          admission: '付費入場，含導覽'
        }
      )
    }
  ),
  place(
    'heritage-of-cebu-monument',
    'Heritage of Cebu Monument, Sikatuna Street, Pari-an, Cebu City',
    'https://www.tourism.gov.ph/destination/central-visayas/',
    {
      en: copy(
        'Heritage of Cebu Monument',
        'Eduardo Castrillo’s sculpture gathers figures and landmarks from Cebu’s history in a single outdoor tableau at the heart of Pari-an.',
        'Walk around the sculpture to separate the ship, cross, religious buildings and groups of figures. Different approaches reveal scenes that overlap when viewed head-on.',
        'Pari-an, near Sikatuna Street and P. Burgos Street, Cebu City',
        'Follow Colon Street to the Pari-an end and approach the monument on foot via the surrounding public sidewalks.',
        [
          'Start with a wide view from the P. Burgos Street side.',
          'Use the sidewalks to compare a second angle on the ships and figures.',
          'Cross safely to Yap-Sandiego House or walk on to the museum on Zulueta Street.'
        ],
        'Photograph from the P. Burgos sidewalk at an oblique angle to separate the cross from the ship’s rigging.',
        'Traffic runs along the adjoining streets. Check crossings before changing sides and avoid climbing the plinth.',
        [
          [
            'Who sculpted the monument?',
            'Filipino sculptor Eduardo Castrillo designed the work.'
          ],
          [
            'What can I visit next on foot?',
            'Yap-Sandiego Ancestral House is across from the monument and the Jesuit House Museum is on nearby Zulueta Street.'
          ]
        ],
        { admission: 'Free to view from surrounding sidewalks' }
      ),
      fil: copy(
        'Bantayog ng Pamanang Cebu',
        'Sa puso ng Pari-an, pinagsama ni Eduardo Castrillo sa isang eskulturang panlabas ang mga tauhan at palatandaan mula sa kasaysayan ng Cebu.',
        'Libutin upang makita nang magkakahiwalay ang barko, krus, mga gusaling panrelihiyon at pangkat ng mga tauhan. May mga tagpong natatakpan kung sa harap lamang titingin.',
        'Pari-an, malapit sa Sikatuna Street at P. Burgos Street, Lungsod ng Cebu',
        'Sundan ang Colon Street hanggang sa dulo nito sa Pari-an at gumamit ng mga bangketa sa paligid ng bantayog.',
        [
          'Magsimula sa malawak na tanaw mula sa panig ng P. Burgos Street.',
          'Gamitin ang mga bangketa upang makakita ng ibang anggulo ng barko at mga tauhan.',
          'Tumawid nang maingat patungo sa bahay ng Yap-Sandiego o maglakad pa patungong museo sa Zulueta Street.'
        ],
        'Kunan nang pahilis mula sa bangketa sa P. Burgos upang magkahiwalay sa larawan ang krus at mga lubid ng barko.',
        'May trapiko sa paligid. Hanapin ang tawiran bago lumipat ng panig at huwag umakyat sa pundasyon ng bantayog.',
        [
          [
            'Sino ang lumikha ng bantayog?',
            'Si Eduardo Castrillo, isang Pilipinong iskultor, ang nagdisenyo nito.'
          ],
          [
            'Ano pa ang malalakad ko mula rito?',
            'Nasa tapat ang bahay ng Yap-Sandiego at nasa kalapit na Zulueta Street ang Museo ng Bahay ng mga Heswita.'
          ]
        ],
        { admission: 'Libreng tanawin mula sa mga bangketa sa paligid' }
      ),
      ja: copy(
        'セブ遺産記念碑',
        'パリアンの中心で、彫刻家エドゥアルド・カストリーリョがセブの歴史上の人物や建物を一つの群像にまとめています。',
        '周囲から見ると、船、十字架、宗教建築、人物群が見分けられます。正面からは重なって見える場面も、角度を変えると浮かび上がります。',
        'セブ市パリアン、シカトゥナ通りとP. ブルゴス通り付近',
        'コロン通りをパリアン側の端までたどり、記念碑へは周囲の歩道を使って近づきます。',
        [
          'P. ブルゴス通り側から全体を眺める。',
          '歩道を使って別の位置へ移動し、船と人物像を見比べる。',
          '横断歩道でヤップ・サンディエゴ邸へ渡るか、スルエタ通りの博物館へ向かう。'
        ],
        'P. ブルゴス通りの歩道から斜めに撮ると、十字架と船の索具が重なりにくくなります。',
        '周囲は車が通ります。位置を変えるときは横断箇所を確認し、彫刻の台座には上らないでください。',
        [
          [
            '作者は誰ですか？',
            'フィリピンの彫刻家エドゥアルド・カストリーリョが制作しました。'
          ],
          [
            '次に歩いて行ける場所は？',
            '向かいにヤップ・サンディエゴ邸があり、近くのスルエタ通りにはイエズス会邸宅博物館があります。'
          ]
        ],
        { admission: '周辺の歩道から無料で鑑賞' }
      ),
      zh: copy(
        '宿霧歷史遺產紀念碑',
        '雕塑家愛德華多・卡斯特里略將宿霧的歷史人物與建築集中在巴里安區中心的這座群像。',
        '從不同方向觀察船、十字架、宗教建築與人物群像。正面看來相互重疊的場景，換個角度就更容易分辨。',
        '宿霧市巴里安區 Sikatuna 街與 P. Burgos 街附近',
        '沿科隆街走到巴里安一端，循周邊公共人行道接近紀念碑。',
        [
          '先從 P. Burgos 街一側看全景。',
          '沿人行道換個角度，對照船隻與人物。',
          '安全過街到葉氏聖地牙哥祖屋，或繼續到 Zulueta 街的博物館。'
        ],
        '從 P. Burgos 街人行道斜拍，可讓十字架與船上的索具在畫面中分開。',
        '周圍道路有車流，換邊時先找行人穿越道，也不要攀爬底座。',
        [
          ['是誰創作這座紀念碑？', '由菲律賓雕塑家愛德華多・卡斯特里略創作。'],
          [
            '接下來可步行去哪裡？',
            '對面是葉氏聖地牙哥祖屋，附近 Zulueta 街上是耶穌會故居博物館。'
          ]
        ],
        { admission: '可從周邊人行道免費觀賞' }
      )
    }
  ),
  place(
    'colon-street',
    'Colon Street Historical Marker, Colon Street, Cebu City',
    province,
    {
      en: copy(
        'Colon Street',
        'A short walk on Colon Street connects the old Pari-an trading quarter with the crowded retail blocks of downtown Cebu.',
        'The province identifies Colon as the country’s oldest street. The marker at the Pari-an end makes a useful starting point for comparing the historical street plan with its present storefronts.',
        'Colon Street, downtown Cebu City. Start at the historical marker near Pari-an.',
        'From the cathedral area, walk north on P. Burgos Street toward Pari-an, then turn onto Colon Street at the marker.',
        [
          'Find the obelisk marker at the Pari-an end.',
          'Walk along the first commercial block and look above the shop signs.',
          'Return toward Pari-an or continue west for a longer downtown walk.'
        ],
        'Frame the obelisk from the sidewalk, then take a separate street view to show how trade continues along the corridor.',
        'Sidewalks become narrow where shops are busy. Pause for photographs out of the pedestrian flow.',
        [
          [
            'Where should I start for the historic section?',
            'Begin at the marker near Pari-an, then walk west along the commercial blocks.'
          ],
          [
            'Is there one entrance or ticket?',
            'It is a public street. Shops set their own trading hours.'
          ]
        ],
        { admission: 'Free public street' }
      ),
      fil: copy(
        'Kalye Colon',
        'Sa maikling lakad sa Kalye Colon, mararating ang abalang hanay ng mga tindahan mula sa lumang distritong pangkalakalan ng Pari-an.',
        'Kinikilala ng lalawigan ang Colon bilang pinakamatandang kalye sa bansa. Mula sa pananda sa dulo ng Pari-an, maihahambing ang lumang ayos ng kalye sa mga tindahan ngayon.',
        'Kalye Colon, sentro ng Lungsod ng Cebu. Magsimula sa panandang pangkasaysayan malapit sa Pari-an.',
        'Mula sa banda ng katedral, maglakad pahilaga sa P. Burgos Street patungong Pari-an, saka lumiko sa Colon sa tabi ng pananda.',
        [
          'Hanapin ang obelisk na pananda sa dulo ng Pari-an.',
          'Maglakad sa unang bloke ng mga tindahan at tingnan ang itaas ng mga karatula.',
          'Bumalik sa Pari-an o tumuloy pakanluran para sa mas mahabang lakad.'
        ],
        'Kunan ang obelisk mula sa bangketa, saka kumuha ng hiwalay na larawan ng mga tindahan upang makita ang patuloy na kalakalan.',
        'Kumikitid ang bangketa sa tapat ng mga abalang tindahan. Tumabi sa dinaraanan ng mga tao bago kumuha ng larawan.',
        [
          [
            'Saan magsisimula para makita ang makasaysayang bahagi?',
            'Magsimula sa pananda malapit sa Pari-an, saka lumakad pakanluran sa mga blokeng may tindahan.'
          ],
          [
            'May iisang pasukan o tiket ba?',
            'Pampublikong kalye ito. May kani-kaniyang oras ang mga tindahan.'
          ]
        ],
        { admission: 'Libreng pampublikong kalye' }
      ),
      ja: copy(
        'コロン通り',
        'パリアンの古い交易地区と、セブ中心部のにぎやかな商店街を結ぶ通りです。',
        '州政府はフィリピンで最も古い通りと紹介しています。パリアン側の標識を起点に、昔の街路と現在の商店の並びを見比べましょう。',
        'セブ市中心部、コロン通り。パリアン寄りの歴史標識が起点。',
        '大聖堂付近からP. ブルゴス通りを北へ進み、パリアンに近い歴史標識からコロン通りに入ります。',
        [
          'パリアン側の端でオベリスク型の標識を探す。',
          '商店が並ぶ最初の区画を歩き、看板の上にも目を向ける。',
          'パリアンに戻るか、西へ進んで市街地の散策を続ける。'
        ],
        '歩道からオベリスクを撮り、商いが続く様子は別の一枚で通り全体を収めます。',
        '混み合う店先では歩道が狭くなります。通行の邪魔にならない場所で立ち止まりましょう。',
        [
          [
            '歴史地区を見るならどこから歩きますか？',
            'パリアン近くの標識から、商店の並ぶ区画を西へ進みます。'
          ],
          [
            '共通の入口や入場券はありますか？',
            '公共の通りです。各店舗で営業時間が異なります。'
          ]
        ],
        { admission: '無料の公共道路' }
      ),
      zh: copy(
        '科隆街',
        '沿科隆街走一小段，就能從巴里安舊商區走到宿霧市中心熱鬧的零售街廓。',
        '宿霧省政府將它列為菲律賓最古老的街道。可從巴里安端的歷史紀念碑開始，對照舊城街道的走向與今天的店面。',
        '宿霧市中心科隆街，可由靠近巴里安區的歷史紀念碑起步',
        '從主教座堂沿 P. Burgos 街向北走向巴里安區，在紀念碑附近轉入科隆街。',
        [
          '先找巴里安端的方尖碑形紀念牌。',
          '走過第一段商店街，抬頭看看招牌上方的立面。',
          '可折返巴里安，也可繼續向西走入市中心。'
        ],
        '從人行道拍下方尖碑，再另取一張商街全景，呈現舊街今天的營業景象。',
        '熱鬧店面前人行道較窄，拍照時先退到人流之外。',
        [
          [
            '想走歷史路段從哪裡開始？',
            '從巴里安附近的紀念碑起步，沿商業街廓向西走。'
          ],
          [
            '需要從特定入口進入或買票嗎？',
            '這是公共街道，沿街店家各有營業時間。'
          ]
        ],
        { admission: '公共街道免費通行' }
      )
    }
  ),
  place(
    'carbon-market',
    'Carbon Public Market, M. C. Briones Street, Ermita, Cebu City',
    'https://www.sunstar.com.ph/cebu/carbon-market-redevelopment-takes-shape',
    {
      en: copy(
        'Carbon Public Market',
        'This working public market in Ermita brings together produce stalls and everyday Cebuano food on the waterfront side of downtown.',
        'Market traders have supplied households for generations. Compare raw ingredients with cooked snacks and leave time to browse as redevelopment changes stall locations and entrances.',
        'M. C. Briones Street, Barangay Ermita, Cebu City',
        'Walk from the basilica area toward M. C. Briones Street. If arriving by taxi, ask for the open public entrance to Carbon Market.',
        [
          'Find the open entrance from M. C. Briones Street.',
          'Walk the produce aisles while giving shoppers and vendors room.',
          'Pick a ready-to-eat snack from an open stall before leaving via the main road.'
        ],
        'Ask a vendor before photographing a stall and stand at its edge so the aisle stays clear.',
        'Stall hours vary and entrances can change with the redevelopment. A daytime visit makes it easier to see how the market works.',
        [
          [
            'Is this an operating market?',
            'Yes. It is a public market with active traders, and redevelopment takes place in phases.'
          ],
          [
            'Should I ask for a specific stall before arriving?',
            'Start at an open market entrance and ask onsite. Stall locations can move as sections are redeveloped.'
          ]
        ],
        {
          manager:
            'Cebu City Government and Cebu2World Development under the redevelopment partnership',
          admission: 'Free to enter. Purchases priced by individual stalls'
        }
      ),
      fil: copy(
        'Pampublikong Pamilihan ng Carbon',
        'Pinagsasama ng aktibong pamilihan sa Ermita ang mga puwesto ng sariwang ani at pang-araw-araw na pagkaing Cebuano sa bahaging malapit sa daungan.',
        'Ilang henerasyon nang nagsusuplay ang mga nagtitinda sa mga sambahayan. Paghambingin ang mga hilaw na sangkap at lutong meryenda habang namimili, at tandaan na maaaring magbago ang puwesto at pasukan habang inaayos ang pamilihan.',
        'M. C. Briones Street, Barangay Ermita, Lungsod ng Cebu',
        'Mula sa basilika, maglakad patungong M. C. Briones Street. Kung magtataksi, magpababa sa bukas na pasukan ng pamilihan.',
        [
          'Hanapin ang bukas na pasukan mula sa M. C. Briones Street.',
          'Maglakad sa mga hanay ng sariwang ani at magbigay ng daan sa mamimili at nagtitinda.',
          'Pumili ng lutong meryenda sa isang bukas na puwesto bago bumalik sa pangunahing kalsada.'
        ],
        'Humingi muna ng pahintulot bago kunan ang isang puwesto, at manatili sa gilid upang maluwag ang daanan.',
        'Magkakaiba ang oras ng mga puwesto at maaaring magbago ang mga pasukan habang inaayos ang pamilihan. Mas madaling makita ang takbo nito sa araw.',
        [
          [
            'May mga nagtitinda pa ba rito?',
            'Oo. Aktibo ang pampublikong pamilihan at paunti-unting isinasagawa ang pagsasaayos.'
          ],
          [
            'Dapat bang pumili agad ng isang puwesto bago pumunta?',
            'Dumaan muna sa bukas na pasukan at magtanong roon. Maaaring ilipat ang mga puwesto habang inaayos ang bawat bahagi.'
          ]
        ],
        {
          manager:
            'Pamahalaang Lungsod ng Cebu at Cebu2World Development sa ilalim ng kasunduan sa pagsasaayos',
          admission:
            'Libreng pumasok. Ang bawat puwesto ang nagtatakda ng presyo.'
        }
      ),
      ja: copy(
        'カルボン公共市場',
        '中心街の港側、エルミタ地区にある現役の市場で、青果の売り場とセブの日常の食が集まっています。',
        '何世代にもわたり、商人たちが地元の食卓を支えてきました。素材と調理済みの軽食を見比べましょう。再整備に伴い売り場や入口が変わる場合があるので、探す時間も見込んでおきます。',
        'セブ市エルミタ地区、M. C. ブリオネス通り',
        'バシリカ付近からM. C. ブリオネス通りまで歩きます。タクシーなら現在使われている市場の入口で降ります。',
        [
          'M. C. ブリオネス通りの開いている入口を探す。',
          '買い物客や店員の邪魔にならないよう青果売り場を歩く。',
          '営業中の店で軽食を選び、大通りへ戻る。'
        ],
        '店を撮る前に声をかけ、通路をふさがないよう端に立ちます。',
        '営業時間は店ごとに異なり、再整備で入口も変わることがあります。市場の様子を見るなら日中が歩きやすいです。',
        [
          [
            '今も市場として営業していますか？',
            'はい。商人が店を出しており、再整備は段階的に行われています。'
          ],
          [
            '行く前に特定の売り場を確認した方がよいですか？',
            '使える入口から入り、その場で尋ねましょう。工事に伴って売り場が移動することがあります。'
          ]
        ],
        {
          manager:
            'セブ市政府とセブツーワールド・デベロップメント（共同再整備事業）',
          admission: '入場無料。商品価格は各店で異なる'
        }
      ),
      zh: copy(
        '卡本公共市場',
        '位於艾爾米塔區的港邊市場仍在營業，能看到蔬果攤和宿霧居民平日購買的小吃。',
        '幾代攤商在這裡供應本地家庭所需。逛市場時可對照生鮮食材與現成熟食，並預留找攤位的時間，因為改建期間攤位及入口可能調整。',
        '宿霧市艾爾米塔區 M. C. Briones 街',
        '從聖嬰聖殿往 M. C. Briones 街步行。若搭計程車，可請司機停在市場當天開放的公共入口。',
        [
          '從 M. C. Briones 街找開放入口。',
          '沿蔬果攤位慢走，留出通道給正在採買的人及攤商。',
          '找一家營業中的攤位買熟食，再從幹道離開。'
        ],
        '拍攤位前先徵詢攤商同意，取景時靠邊站，留通道給其他行人。',
        '各攤位有自己的營業時間，改建也可能調整入口。想看市場日常，白天到訪較方便。',
        [
          [
            '這裡還有攤商營業嗎？',
            '有。公共市場仍在營運，改建工作分階段進行。'
          ],
          [
            '出發前要找好特定攤位嗎？',
            '可先到正在使用的入口，再在現場詢問。分區改建時，攤位可能遷移。'
          ]
        ],
        {
          manager:
            '宿霧市政府與 Cebu2World Development 依改建合作協議參與營運及整建',
          admission: '免費進入，各攤位各自訂價'
        }
      )
    }
  )
];
