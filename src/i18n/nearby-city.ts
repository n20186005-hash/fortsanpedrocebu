import type { NearbyPlace } from './nearby-types';

export const city: NearbyPlace[] = [
  {
    slug: 'temple-of-leah',
    mapQuery: 'Temple of Leah, Busay, Cebu City',
    source:
      'https://latestchika.com/just-in/2023/07/07/95976/ellen-adarna-on-pricey-entrance-fee-of-family-owned-temple-of-leah-wag-na-lang-pumunta/',
    image: {
      src: '/images/nearby/temple-of-leah.jpg',
      credit: 'Martin Michlmayr · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Temple_of_Leah_2025-08-24_003.jpg'
    },
    translations: {
      en: {
        name: 'Temple of Leah',
        intro:
          'Built on a Busay hillside as a tribute to Leah Albino-Adarna, this memorial looks over Cebu City. A broad staircase rises toward a classical colonnade.',
        highlights:
          'Look at the centerline from the foot of the stairs, then step sideways to see the gaps between the columns frame the sky.',
        address: 'Cebu Transcentral Highway, Busay, Cebu City',
        manager: 'Adarna family',
        hours: 'Check the operator’s latest opening notice before driving up.',
        admission: 'Check the current price at the gate.',
        transport:
          'Take a taxi or hire a car from the fort and arrange the return before leaving town.',
        route: [
          'Start below the main stair.',
          'Follow the columns across the forecourt.',
          'Finish at the terrace overlooking Cebu City.'
        ],
        photoTip:
          'From the foot of the steps, include both wings in the frame.',
        advice:
          'Go during daylight and pair it with Original Sirao Garden and TOPS.',
        faq: [
          {
            q: 'Is it a place of worship?',
            a: 'It is a private memorial to Leah Albino-Adarna.'
          },
          {
            q: 'Can I walk from the fort?',
            a: 'Plan a car trip for the steep climb beyond the old town.'
          }
        ]
      },
      fil: {
        name: 'Temple of Leah',
        intro:
          'Itinayo sa burol ng Busay ang bantayog kay Leah Albino-Adarna. Umaakyat ang malapad na hagdan patungo sa hanay ng mga klasikal na haligi, kung saan matatanaw ang Cebu.',
        highlights:
          'Sa paanan ng hagdan, tingnan ang simetriya ng harapan. Lumipat sa gilid at tingnan ang langit sa pagitan ng mga haligi.',
        address: 'Cebu Transcentral Highway, Busay, Lungsod ng Cebu',
        manager: 'Pamilyang Adarna',
        hours: 'Tingnan ang pinakahuling abiso ng pamunuan bago umakyat.',
        admission: 'Tingnan ang kasalukuyang presyo sa tarangkahan.',
        transport:
          'Mag-taxi o umarkila mula sa kuta at ayusin ang balikan bago umalis sa lungsod.',
        route: [
          'Magsimula sa ibaba ng pangunahing hagdan.',
          'Sundan ang mga haligi sa liwasan.',
          'Tapusin sa terasa na tanaw ang lungsod.'
        ],
        photoTip:
          'Mula sa ibaba, isama ang magkabilang dulo ng gusali sa kuha.',
        advice:
          'Bumisita habang maliwanag at isabay ang Original Sirao Garden at TOPS.',
        faq: [
          {
            q: 'Lugar ba ito ng pagsamba?',
            a: 'Isa itong pribadong bantayog kay Leah Albino-Adarna.'
          },
          {
            q: 'Maaari bang lakarin mula sa kuta?',
            a: 'Sumakay ng sasakyan dahil matarik ang daang paakyat sa labas ng lumang lungsod.'
          }
        ]
      },
      ja: {
        name: 'テンプル・オブ・レイア',
        intro:
          'ブサイの丘に建つ、リア・アルビノ＝アダルナをしのぶ記念建築です。大階段を上ると古典様式の列柱が並び、そこからセブ市街を見渡せます。',
        highlights:
          '階段下から左右対称の構成を見たら、端に移動して柱の間に切り取られる空を眺めましょう。',
        address: 'セブ市ブサイ、セブ・トランスセントラル・ハイウェイ',
        manager: 'アダルナ家',
        hours: '山へ向かう前に運営者の最新の開場案内をご確認ください。',
        admission: '当日の料金は入口の案内で確認してください。',
        transport:
          '要塞からタクシーか貸切車で。市内を出る前に帰りの車を手配しましょう。',
        route: [
          '大階段の下に立つ。',
          '前庭から列柱に沿って歩く。',
          'テラスから市街を眺める。'
        ],
        photoTip: '階段下から建物の両翼を画面に収めます。',
        advice:
          '明るいうちに訪れ、オリジナル・シラオ・ガーデンやTOPSと組み合わせましょう。',
        faq: [
          {
            q: '礼拝施設ですか？',
            a: 'リア・アルビノ＝アダルナをしのぶ私的な記念建築です。'
          },
          {
            q: '要塞から歩けますか？',
            a: '旧市街を離れて急な山道を上るため、車で向かってください。'
          }
        ]
      },
      zh: {
        name: '莉亞神殿',
        intro:
          '布賽山上這座建築為紀念莉亞・阿爾比諾－阿達納而建。沿大階梯走到古典式柱廊，便能居高俯瞰宿霧市區。',
        highlights:
          '先從階梯下看正面如何對稱，再移到一側，看看柱子之間透出的天空。',
        address: '宿霧市布賽區，宿霧橫貫公路',
        manager: '阿達納家族',
        hours: '上山前請查閱經營方最新開放公告。',
        admission: '依入口當日公告。',
        transport: '從聖佩德羅堡搭計程車或包車，離開市區前安排回程。',
        route: ['在主階梯下方停留。', '到前庭沿著柱廊走。', '到露臺俯瞰市區。'],
        photoTip: '在階梯下把建築兩翼收入同一張照片。',
        advice: '安排白天到訪，可搭配原始錫勞花園與 TOPS。',
        faq: [
          {
            q: '這裡是宗教場所嗎？',
            a: '這是為紀念莉亞・阿爾比諾－阿達納而建的私人紀念建築。'
          },
          { q: '能從堡壘走上去嗎？', a: '離開老城後還有陡坡，建議乘車前往。' }
        ]
      }
    }
  },
  {
    slug: 'tops-cebu',
    mapQuery: 'TOPS Cebu, Tops Road, Busay, Cebu City',
    source: 'https://www.topscebu.ph/tickets-and-park-information',
    image: {
      src: '/images/nearby/tops-cebu.jpg',
      credit: 'A.C.T. Alejandre · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:TOPS_Cebu%2C_August_2026.jpg'
    },
    translations: {
      en: {
        name: 'TOPS Cebu',
        intro:
          'This Busay ridge lookout surveys Cebu City and the channel toward Mactan. Its circular viewing deck anchors a complex of terraces and dining rooms.',
        highlights:
          'Trace the skyline from the open viewing arc. On a clear day the channel and Mactan sit beyond the built-up shore.',
        address: 'Tops Road, Busay, Cebu City',
        manager: 'TOPS Cebu',
        hours: 'Open 24 hours. Dining and shuttle hours differ.',
        admission:
          '₱100 regular, ₱70 for seniors and visitors with disabilities with ID. The ₱200 round-trip shuttle package includes admission.',
        transport:
          'Take the official shuttle from IT Park Transport Terminal on Geonzon Street in Lahug.',
        route: [
          'Enter The Circle while it is still light.',
          'Walk the deck before choosing a place to eat.',
          'Return to the rail at dusk to watch the streets light up.'
        ],
        photoTip:
          'Brace the camera at dusk and leave the rail low in the frame.',
        advice:
          'Bring a light layer and check the last downhill shuttle before heading up.',
        faq: [
          {
            q: 'Is there a shuttle and admission package?',
            a: 'Yes. TOPS lists the round trip with admission at ₱200.'
          },
          {
            q: 'Where do I board the uphill shuttle?',
            a: 'At IT Park Transport Terminal on Geonzon Street, Lahug.'
          }
        ]
      },
      fil: {
        name: 'TOPS Cebu',
        intro:
          'Mula sa gulod ng Busay, tanaw ang Cebu at ang kipot patungong Mactan. Nasa gitna ng magkakapatong na terasa at kainan ang bilog na tanawan.',
        highlights:
          'Sundan ang hanay ng mga gusali mula sa bukas na tanawan. Kapag maaliwalas, makikita sa dulo ng baybayin ang kipot at Mactan.',
        address: 'Tops Road, Busay, Lungsod ng Cebu',
        manager: 'TOPS Cebu',
        hours:
          'Bukas nang 24 oras. May sariling iskedyul ang kainan at shuttle.',
        admission:
          '₱100 regular, ₱70 sa senior at PWD na may ID. Kasama ang pasok sa ₱200 na balikan na shuttle.',
        transport:
          'Sumakay sa opisyal na shuttle sa IT Park Transport Terminal sa Geonzon Street, Lahug.',
        route: [
          'Pumasok sa The Circle habang maliwanag.',
          'Ikutin ang tanawan bago pumili ng kainan.',
          'Bumalik sa rehas sa takipsilim at tingnan ang mga ilaw sa kalye.'
        ],
        photoTip:
          'Patatagin ang kamera sa takipsilim at ilagay ang rehas sa ibaba ng kuha.',
        advice:
          'Magdala ng manipis na pangginaw at alamin ang huling shuttle pababa bago umakyat.',
        faq: [
          {
            q: 'May tiket bang kasama ang shuttle at pasok?',
            a: 'Oo. ₱200 ang nakalistang balikan kasama ang pasok.'
          },
          {
            q: 'Saan sasakay ng shuttle paakyat?',
            a: 'Sa IT Park Transport Terminal sa Geonzon Street, Lahug.'
          }
        ]
      },
      ja: {
        name: 'TOPS セブ展望台',
        intro:
          'ブサイの尾根からセブ市とマクタン島へ続く海峡を見渡せます。円形の展望デッキを中心にテラスや飲食店が広がります。',
        highlights:
          '開けた展望デッキから街並みをたどりましょう。晴れた日には、海岸線の先に海峡とマクタン島が見えます。',
        address: 'セブ市ブサイ、トップス・ロード',
        manager: 'TOPS Cebu',
        hours: '24時間営業。飲食店・シャトルは営業時間が異なります。',
        admission:
          '一般₱100、身分証を提示した高齢者と障がい者は₱70。往復シャトルと入場券はセットで₱200。',
        transport:
          'ラフグのヘオンソン通りにあるITパーク交通ターミナルから公式シャトルを利用します。',
        route: [
          '明るいうちにThe Circleに入る。',
          '飲食店に入る前にデッキを回る。',
          '薄暮に手すりのそばへ戻って通りに灯がともるのを見る。'
        ],
        photoTip: '薄暮にはカメラを固定し、手すりを画面の下端に入れましょう。',
        advice:
          '薄手の上着を用意し、上る前に下りの最終シャトルを確認しましょう。',
        faq: [
          {
            q: '入場券とシャトルのセットはありますか？',
            a: 'はい。往復乗車と入場込みで₱200と案内されています。'
          },
          {
            q: '上りのシャトル乗り場はどこですか？',
            a: 'ラフグのヘオンソン通りにあるITパーク交通ターミナルです。'
          }
        ]
      },
      zh: {
        name: 'TOPS 宿霧觀景臺',
        intro:
          '布賽稜線上的觀景臺可俯瞰宿霧市及通往麥克坦島的海峽。環形觀景平臺周圍是層層露臺和餐廳。',
        highlights:
          '從開闊的觀景平臺沿著天際線望出去，晴天能看見城市海岸另一側的海峽與麥克坦島。',
        address: '宿霧市布賽區，Tops Road',
        manager: 'TOPS Cebu',
        hours: '全天 24 小時開放。餐廳與接駁車有各自的時間。',
        admission:
          '一般票 ₱100，憑證明的長者和身心障礙人士 ₱70。接駁往返含門票 ₱200。',
        transport: '從拉胡格 Geonzon Street 的 IT Park 交通總站搭官方接駁車。',
        route: [
          '白天進入 The Circle。',
          '先繞觀景臺，再找餐廳用餐。',
          '傍晚回到欄杆旁，看街道逐漸亮起。'
        ],
        photoTip: '黃昏拍攝要架穩相機，將欄杆放在畫面下緣。',
        advice: '山上可帶薄外套，上山前確認下山末班車。',
        faq: [
          {
            q: '接駁車有含門票的套票嗎？',
            a: '有，業者公告往返含門票為 ₱200。'
          },
          {
            q: '上山接駁車在哪搭？',
            a: '在拉胡格 Geonzon Street 的 IT Park 交通總站。'
          }
        ]
      }
    }
  },
  {
    slug: 'original-sirao-garden',
    mapQuery: 'Original Sirao Garden Little Amsterdam, Sirao, Cebu City',
    source:
      'https://agriculture.com.ph/2020/01/09/look-a-garden-called-little-amsterdam-in-the-cebu-city-highlands/',
    image: {
      src: '/images/nearby/original-sirao-garden.jpg',
      credit: 'Martin Michlmayr · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Original_Sirao_Garden_2022_05_010.jpg'
    },
    translations: {
      en: {
        name: 'Original Sirao Garden',
        intro:
          'Flower beds follow the contours of the mountain at the Original Sirao Garden. Its windmill and colorful rows explain why visitors call the area Cebu’s Little Amsterdam. Elena Sy Chua opened the flower farm to visitors in 2016.',
        highlights:
          'Look across the beds to see how the rows step down toward the hills. The windmill gives you a point of reference as you move between terraces.',
        address: 'Barangay Sirao, Cebu City',
        manager: 'Sirao Garden Little Amsterdam, founded by Elena Sy Chua',
        hours:
          'Visit in daylight and allow time to check the garden’s posted closing time.',
        admission: 'Check the rate at the Original Sirao Garden gate.',
        transport:
          'Hire a car for the highland loop and show the driver the Original Sirao Garden pin. The neighboring garden has its own gate.',
        route: [
          'Confirm the gate name at arrival.',
          'Walk the permitted paths through the flower terraces.',
          'Finish at the windmill and check the view across the slope.'
        ],
        photoTip:
          'Frame the foreground blossoms along the edge of a path, with the windmill beyond.',
        advice:
          'Bloom density changes with the season. Don’t step into beds for a photo.',
        faq: [
          {
            q: 'Are the two Sirao gardens the same site?',
            a: 'They are separate gardens with separate entrances.'
          },
          {
            q: 'When is the light softer?',
            a: 'Aim for morning or the first part of the afternoon before closing.'
          }
        ]
      },
      fil: {
        name: 'Original Sirao Garden',
        intro:
          'Sumusunod sa hubog ng bundok ang mga taniman sa Original Sirao Garden. Sa makulay na mga hanay at palamuting windmill galing ang bansag na Little Amsterdam ng Cebu. Binuksan ni Elena Sy Chua sa mga bisita ang taniman noong 2016.',
        highlights:
          'Tanawin kung paano bumababa ang mga hanay ng halaman sa dalisdis. Gawing palatandaan ang windmill sa paglipat sa mga terasa.',
        address: 'Barangay Sirao, Lungsod ng Cebu',
        manager: 'Sirao Garden Little Amsterdam, itinatag ni Elena Sy Chua',
        hours:
          'Pumunta habang maliwanag at alamin ang nakapaskil na oras ng pagsasara.',
        admission: 'Tingnan ang presyo sa pasukan ng Original Sirao Garden.',
        transport:
          'Umupa ng sasakyan at ipakita sa drayber ang pin ng Original Sirao Garden. Iba ang pasukan ng katabing hardin.',
        route: [
          'Tiyakin ang pangalan sa tarangkahan.',
          'Sundan ang mga daanan sa pagitan ng mga taniman.',
          'Tapusin sa windmill at tanawin ang kabilang dalisdis.'
        ],
        photoTip:
          'Kumuha mula sa gilid ng daanan para maisama ang mga bulaklak at pagpihit ng dalisdis sa likod ng windmill.',
        advice:
          'Nagbabago ang dami ng namumulaklak ayon sa panahon. Huwag tumapak sa taniman para kumuha ng litrato.',
        faq: [
          {
            q: 'Iisa ba ang dalawang hardin sa Sirao?',
            a: 'Magkahiwalay ang dalawang hardin at magkaiba ang kanilang pasukan.'
          },
          {
            q: 'Kailan mas malambot ang liwanag?',
            a: 'Pumunta sa umaga o sa unang bahagi ng hapon bago magsara.'
          }
        ]
      },
      ja: {
        name: 'オリジナル・シラオ・ガーデン',
        intro:
          'オリジナル・シラオ・ガーデンの花壇は山肌に沿って続きます。風車と色とりどりの花の列から、セブの「小さなアムステルダム」とも呼ばれています。エレナ・シー・チュアが2016年に花畑を一般公開しました。',
        highlights:
          '花の列が斜面を段々に下っていく様子を眺めてみましょう。段を移るときは風車が目印になります。',
        address: 'セブ市シラオ地区',
        manager:
          'シラオ・ガーデン・リトル・アムステルダム（創設者エレナ・シー・チュア）',
        hours: '明るいうちに訪れ、案内板で閉園時刻を確認してください。',
        admission:
          '当日の料金はオリジナル・シラオ・ガーデンの入口で確認しましょう。',
        transport:
          '高原を巡る車を手配し、オリジナル・シラオ・ガーデンの地図を運転手に見せます。隣の園には別の入口があります。',
        route: [
          '到着したら入口の名前を確認する。',
          '花壇の間の指定通路を歩く。',
          '最後に風車のそばから斜面を見渡す。'
        ],
        photoTip: '通路の端から手前に花、奥に風車を入れましょう。',
        advice:
          '花の咲き具合は季節で変わります。撮影のために花壇に入らないようにしましょう。',
        faq: [
          {
            q: '2つのシラオ・ガーデンは同じ施設ですか？',
            a: '別々の施設で、それぞれに入口があります。'
          },
          {
            q: '光が柔らかいのはいつですか？',
            a: '朝か、閉園時刻に余裕のある午後の早い時間がおすすめです。'
          }
        ]
      },
      zh: {
        name: '原始錫勞花園',
        intro:
          '原始錫勞花園的花圃沿著山坡起伏，彩色花列加上風車造景，讓這一帶有「宿霧小阿姆斯特丹」的稱呼。創辦人 Elena Sy Chua 於 2016 年將花田開放給遊客。',
        highlights:
          '先橫看花床如何隨山勢逐層下降，換幾個角度再用風車定位自己走到哪一層。',
        address: '宿霧市錫勞區',
        manager: '錫勞小阿姆斯特丹花園，由艾蓮娜・施・蔡創立',
        hours: '安排白天遊覽，先看園方公告的閉園時間。',
        admission: '依原始錫勞花園入口當日公告。',
        transport:
          '包車走山區環線，上車時指給司機看 Original Sirao Garden 的地圖定位。隔壁花園另有入口。',
        route: [
          '在下車點確認入口園名。',
          '沿步道穿過梯狀花圃。',
          '在風車附近看整片山坡。'
        ],
        photoTip: '從步道邊取景，前景留給花，遠處放風車。',
        advice: '花況隨季節變化，拍照時請留在步道上。',
        faq: [
          { q: '兩座錫勞花園是一個景點嗎？', a: '兩座分開經營，各有入口。' },
          {
            q: '幾點的光線較柔和？',
            a: '可選早晨或午後較早的時段，留足閉園前的時間。'
          }
        ]
      }
    }
  },
  {
    slug: 'cebu-taoist-temple',
    mapQuery: 'Cebu Taoist Temple, Beverly Hills, Cebu City',
    source: 'https://philippines.travel/destinations/cebu-city/index',
    image: {
      src: '/images/nearby/cebu-taoist-temple.jpg',
      credit: 'Neigo Genetiano · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Taoist_Temple%2C_Cebu.jpg'
    },
    translations: {
      en: {
        name: 'Cebu Taoist Temple',
        intro:
          'The temple rises above the Beverly Hills neighborhood, with bright rooflines and dragon motifs on ascending terraces. It is maintained as an active place of worship.',
        highlights:
          'The exterior stairs and roof edges make the hillside visible in the architecture. Pause at an open terrace before continuing upward.',
        address: 'Beverly Hills Subdivision, Lahug, Cebu City',
        admission: 'Follow the visitor instructions at the entrance.',
        transport:
          'Take a taxi or ride-hailing car and ask to be dropped at the temple gate. Allow time for subdivision access.',
        route: [
          'Read the temple rules at the gate.',
          'Take the exterior stairs at an easy pace.',
          'Pause at an open terrace before descending.'
        ],
        photoTip:
          'Use the roofline and stairs for an exterior composition where signs allow.',
        advice:
          'Keep voices low and put your camera away in worship spaces or where marked.',
        faq: [
          {
            q: 'Can I photograph the interior?',
            a: 'Follow the posted restrictions. Plan exterior photography only.'
          },
          {
            q: 'Is this part of the Busay shuttle route?',
            a: 'Plan a separate taxi or car pickup to the Beverly Hills gate.'
          }
        ]
      },
      fil: {
        name: 'Templo ng Taoismo sa Cebu',
        intro:
          'Nasa mataas na bahagi ng Beverly Hills ang templo. Makikita sa paakyat na mga terasa ang makukulay na bubong at mga disenyo ng dragon. Aktibo itong lugar ng pagsamba.',
        highlights:
          'Sa hagdan at linya ng bubong makikita kung paano sumasabay ang templo sa dalisdis. Magpahinga sa bukas na terasa bago magpatuloy.',
        address: 'Beverly Hills Subdivision, Lahug, Lungsod ng Cebu',
        admission: 'Sundin ang mga tagubilin sa pasukan.',
        transport:
          'Mag-taxi o mag-book ng sasakyan hanggang sa tarangkahan. Maglaan ng oras para sa pagpasok sa subdibisyon.',
        route: [
          'Basahin ang mga tuntunin sa tarangkahan.',
          'Dahan-dahang akyatin ang mga hagdan sa labas.',
          'Huminto sa bukas na terasa bago bumaba.'
        ],
        photoTip:
          'Kunan ang bubong at hagdan sa mga lugar na pinapayagan ng karatula.',
        advice:
          'Hinaan ang boses at itago ang kamera sa lugar ng pagsamba at saanmang ipinagbabawal.',
        faq: [
          {
            q: 'Maaari bang kumuha ng litrato sa loob?',
            a: 'Sundin ang mga karatula. Magplanong kumuha lamang sa labas.'
          },
          {
            q: 'Kasama ba ito sa ruta ng shuttle sa Busay?',
            a: 'Mag-ayos ng hiwalay na taxi o sasakyan patungong Beverly Hills.'
          }
        ]
      },
      ja: {
        name: 'セブ道教寺院',
        intro:
          'ビバリーヒルズの高台に建つ現役の道教寺院です。段々になった境内に鮮やかな屋根や龍の装飾が見えます。',
        highlights:
          '外階段と屋根のラインを見比べると、建物が斜面に沿っていることが分かります。上へ進む前に、屋外テラスでひと息つきましょう。',
        address: 'セブ市ラフグ、ビバリーヒルズ住宅地区',
        admission: '入口の参拝案内に従ってください。',
        transport:
          'タクシーか配車で寺の門へ。住宅地区へ入る手続きに余裕を持ってください。',
        route: [
          '門で参拝時の注意を読む。',
          '外階段をゆっくり上る。',
          '屋外テラスに寄ってから下りる。'
        ],
        photoTip:
          '撮影できる屋外の場所から、屋根と階段を同じ画面に入れましょう。',
        advice:
          '静かに見学し、礼拝場所や撮影禁止区域ではカメラをしまってください。',
        faq: [
          {
            q: '内部を撮影できますか？',
            a: '掲示に従い、撮影は屋外を中心に計画してください。'
          },
          {
            q: 'ブサイ方面のシャトルで行けますか？',
            a: 'ビバリーヒルズの門まで別途タクシーや車を手配してください。'
          }
        ]
      },
      zh: {
        name: '宿霧道觀',
        intro:
          '道觀立在比佛利山住宅區的山坡上，沿著階梯往上可見彩色屋頂和龍形裝飾，至今仍是信眾參拜的場所。',
        highlights:
          '從室外階梯與屋簷的走向，可以看出建築如何順著山勢往上延伸。中途可在露臺稍作休息。',
        address: '宿霧市拉胡格，比佛利山住宅區',
        admission: '請依入口參拜須知。',
        transport: '搭計程車或叫車至道觀入口，為住宅區通行預留時間。',
        route: [
          '在入口閱讀參拜須知。',
          '沿著室外階梯緩步上行。',
          '在開放露臺停留後再下山。'
        ],
        photoTip: '在允許拍攝的戶外區域，把階梯和屋簷一起拍入畫面。',
        advice: '請輕聲說話，進入參拜空間或禁止攝影區時把相機收好。',
        faq: [
          { q: '可以拍攝室內嗎？', a: '依現場標示，建議將拍照安排在戶外。' },
          {
            q: '能搭布賽接駁車去嗎？',
            a: '建議另搭計程車或叫車至比佛利山入口。'
          }
        ]
      }
    }
  },
  {
    slug: 'cebu-provincial-capitol',
    mapQuery: 'Cebu Provincial Capitol, Osmeña Boulevard, Cebu City',
    source:
      'https://philhistoricsites.nhcp.gov.ph/registry_database/kapitolyo-ng-cebu/',
    image: {
      src: '/images/nearby/cebu-provincial-capitol.jpg',
      credit: 'Pinoeana · CC BY-SA 3.0',
      url: 'https://commons.wikimedia.org/wiki/File:Cebu_ProvincialCapitol.jpg'
    },
    translations: {
      en: {
        name: 'Cebu Provincial Capitol',
        intro:
          'The present seat of the provincial government was designed by Juan Arellano and inaugurated in 1938. Its central dome and long side wings close the view up Osmeña Boulevard.',
        highlights:
          'Stand on a public sidewalk and compare the scale of the central bay with the two wings. The historical marker connects this site with the province’s earlier headquarters near Plaza Independencia.',
        address: 'Osmeña Boulevard, Capitol Site, Cebu City',
        manager: 'Provincial Government of Cebu',
        hours: 'Plan an exterior visit. Ask security about interior access.',
        transport:
          'Take a taxi from the fort or walk up Osmeña Boulevard from Fuente Circle using marked crossings.',
        route: [
          'Approach on the boulevard sidewalk.',
          'Study the dome and wings from the front.',
          'Read the historical marker where accessible before continuing to the library.'
        ],
        photoTip:
          'A centered frame shows the building’s symmetry. Stay on the sidewalk when lining up the photo.',
        advice:
          'This is a working government building. Follow the guards’ directions around the perimeter.',
        faq: [
          {
            q: 'Who designed the Capitol?',
            a: 'Filipino architect Juan Arellano.'
          },
          {
            q: 'Can I turn up for a tour inside?',
            a: 'Plan on seeing the exterior. Ask the provincial office before relying on indoor access.'
          }
        ]
      },
      fil: {
        name: 'Kapitolyo ng Cebu',
        intro:
          'Dinisenyo ni Juan Arellano ang kasalukuyang luklukan ng pamahalaang panlalawigan at pinasinayaan ito noong 1938. Nasa dulo ng tanawin sa Osmeña Boulevard ang simboryo at mahahabang pakpak nito.',
        highlights:
          'Mula sa bangketa, ihambing ang gitna at magkabilang pakpak. Iniuugnay ng panandang pangkasaysayan ang gusali sa dating kapitolyo malapit sa Plaza Independencia.',
        address: 'Osmeña Boulevard, Capitol Site, Lungsod ng Cebu',
        manager: 'Pamahalaang Panlalawigan ng Cebu',
        hours:
          'Planuhing tingnan ang labas. Magtanong sa guwardiya tungkol sa pagpasok.',
        transport:
          'Mag-taxi mula sa kuta o lakarin ang Osmeña Boulevard mula sa Fuente Circle gamit ang mga tawiran.',
        route: [
          'Lumapit sa bangketa ng boulevard.',
          'Tingnan ang simboryo at magkabilang pakpak mula sa harap.',
          'Basahin ang pananda kung bukas ang daan bago magpatuloy sa aklatan.'
        ],
        photoTip:
          'Nasa gitna dapat ang simboryo para makita ang simetriya. Manatili sa bangketa habang kumukuha.',
        advice:
          'Gumaganang tanggapan ito ng pamahalaan. Sundin ang tagubilin ng guwardiya.',
        faq: [
          {
            q: 'Sino ang nagdisenyo ng kapitolyo?',
            a: 'Ang arkitektong Pilipino na si Juan Arellano.'
          },
          {
            q: 'Puwede bang basta maglibot sa loob?',
            a: 'Planuhing tingnan ang labas at magtanong muna sa opisina ng lalawigan kung nais pumasok.'
          }
        ]
      },
      ja: {
        name: 'セブ州庁舎',
        intro:
          '現庁舎は建築家フアン・アレリャーノの設計で、1938年に開庁しました。中央のドームと長い両翼がオスメニャ大通りの眺めを締めくくります。',
        highlights:
          '歩道から中央部と両翼の大きさを比べましょう。史跡銘板には、独立広場付近にあった旧庁舎とのつながりも記されています。',
        address: 'セブ市キャピトル・サイト、オスメニャ大通り',
        manager: 'セブ州政府',
        hours: '外観見学を基本に、内部の見学は警備員に確認してください。',
        transport:
          '要塞からタクシーで向かうか、フエンテ・サークルから横断歩道を使ってオスメニャ大通りを歩きます。',
        route: [
          '大通りの歩道から近づく。',
          '正面からドームと両翼を見る。',
          '通行できる範囲で史跡銘板を読み、図書館へ向かう。'
        ],
        photoTip:
          'ドームを中央に置くと左右対称の形がよく分かります。歩道から撮影してください。',
        advice: '現役の行政庁舎です。敷地周辺では警備員の指示に従いましょう。',
        faq: [
          {
            q: '設計者は誰ですか？',
            a: 'フィリピンの建築家フアン・アレリャーノです。'
          },
          {
            q: '予約せずに内部を見学できますか？',
            a: '外観見学を基本に、内部を希望する場合は州の担当窓口に事前確認してください。'
          }
        ]
      },
      zh: {
        name: '宿霧省議會大樓',
        intro:
          '現今的省政府辦公大樓由胡安・阿雷亞諾設計，1938 年啟用。中央圓頂與兩側長翼，正好收住奧斯梅尼亞大道的遠景。',
        highlights:
          '在人行道上看中央的高聳主體如何連接兩翼。歷史牌也提及獨立廣場附近的舊省政府位置。',
        address: '宿霧市 Capitol Site，奧斯梅尼亞大道',
        manager: '宿霧省政府',
        hours: '以外觀參觀為主，入內請詢問警衛。',
        transport:
          '從堡壘搭計程車，也可由富恩特圓環沿奧斯梅尼亞大道步行，使用行人穿越道。',
        route: [
          '沿大道的人行道接近。',
          '從正面觀察圓頂和兩翼。',
          '可通行時閱讀歷史牌，再去圖書館。'
        ],
        photoTip: '將圓頂置中，較能看出整棟樓的對稱。拍攝時留在人行道。',
        advice: '大樓仍在辦公，請遵從警衛的現場指引。',
        faq: [
          { q: '大樓是誰設計的？', a: '菲律賓建築師胡安・阿雷亞諾。' },
          {
            q: '到場就能進去參觀嗎？',
            a: '建議先安排看外觀，若想入內，請事先詢問省政府。'
          }
        ]
      }
    }
  },
  {
    slug: 'rizal-memorial-library-and-museum',
    mapQuery: 'Rizal Memorial Library and Museum, Osmeña Boulevard, Cebu City',
    source: 'https://www.cebucity.gov.ph/ccgwp/about.php',
    image: {
      src: '/images/nearby/rizal-memorial-library-and-museum.jpg',
      credit: 'Verbosmithie · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Rizal_Memorial_Library_and_Museum_in_Cebu_City%2C_Cebu%2C_Philippines.jpg'
    },
    translations: {
      en: {
        name: 'Rizal Memorial Library and Museum',
        intro:
          'The 1939 neoclassical building on Osmeña Boulevard houses the Cebu City Public Library. It offers a glimpse of the civic architecture between the bustling Fuente circle and the provincial Capitol.',
        highlights:
          'Look for the balanced arrangement of windows and the central entrance. Reading rooms and exhibition areas are distinct, so ask which sections are welcoming visitors that day.',
        address: 'Osmeña Boulevard, Capitol Site, Cebu City',
        manager: 'Cebu City Government',
        hours: 'Check the library’s current schedule ahead of an indoor visit.',
        transport:
          'Walk toward the Capitol from Fuente Circle or give your taxi driver the full library name.',
        route: [
          'Start with the building’s front from the boulevard.',
          'Ask at the entrance which rooms are open.',
          'Return to the boulevard and continue toward the Capitol.'
        ],
        photoTip:
          'Photograph from the public sidewalk. Indoors, get staff permission before including readers or exhibits.',
        advice:
          'Keep conversation quiet in the library and allow extra time if you plan to read or browse.',
        faq: [
          {
            q: 'Is this the Rizal shrine in Manila?',
            a: 'No. This library is a Cebu City landmark on Osmeña Boulevard.'
          },
          {
            q: 'Can I visit the library and Capitol on foot?',
            a: 'Yes. They are on the same street in the Capitol Site area.'
          }
        ]
      },
      fil: {
        name: 'Aklatan at Museo ng Rizal sa Cebu',
        intro:
          'Nasa gusaling neoklasiko noong 1939 sa Osmeña Boulevard ang Pampublikong Aklatan ng Cebu. Makikita rito ang arkitekturang pampubliko sa pagitan ng Fuente Circle at Kapitolyo.',
        highlights:
          'Pansinin ang pantay na hanay ng mga bintana at ang gitnang pasukan. Magkahiwalay ang silid-basahan at eksibit, kaya itanong kung alin ang bukas sa araw ng pagbisita.',
        address: 'Osmeña Boulevard, Capitol Site, Lungsod ng Cebu',
        manager: 'Pamahalaang Lungsod ng Cebu',
        hours:
          'Tingnan muna ang kasalukuyang iskedyul ng aklatan kung papasok.',
        transport:
          'Lakarin mula Fuente Circle patungong Kapitolyo o ibigay sa drayber ang buong pangalan ng aklatan.',
        route: [
          'Tingnan ang harapan mula sa boulevard.',
          'Itanong sa pasukan kung aling mga silid ang bukas.',
          'Bumalik sa boulevard at magpatuloy sa Kapitolyo.'
        ],
        photoTip:
          'Kumuha mula sa pampublikong bangketa. Sa loob, magpaalam bago kunan ang mga mambabasa o eksibit.',
        advice:
          'Hinaan ang boses at maglaan ng dagdag na oras kung magbabasa o maghahanap ng libro.',
        faq: [
          {
            q: 'Ito ba ang Rizal shrine sa Maynila?',
            a: 'Ang aklatang ito ay nasa Osmeña Boulevard sa Lungsod ng Cebu.'
          },
          {
            q: 'Malalakad ba mula rito ang Kapitolyo?',
            a: 'Oo. Nasa iisang kalye ang dalawang gusali sa Capitol Site.'
          }
        ]
      },
      ja: {
        name: 'リサール記念図書館・博物館',
        intro:
          'オスメニャ大通り沿いの1939年の新古典主義建築にセブ市立図書館が入っています。フエンテ・サークルと州庁舎の間でセブの公共建築を見られる場所です。',
        highlights:
          '窓の均整と中央入口に注目しましょう。閲覧室と展示室は分かれているため、当日に入れる場所を受付で確認してください。',
        address: 'セブ市キャピトル・サイト、オスメニャ大通り',
        manager: 'セブ市政府',
        hours: '内部を訪ねる前に市立図書館の開館日程をご確認ください。',
        transport:
          'フエンテ・サークルから州庁舎方面へ歩くか、タクシーの運転手に図書館の正式名称を示してください。',
        route: [
          '大通り側から建物の正面を見る。',
          '開いている部屋を入口で聞く。',
          '大通りに戻り、州庁舎方面へ向かう。'
        ],
        photoTip:
          '外観は歩道から撮影しましょう。館内で人や展示を写す前に職員の許可を得てください。',
        advice:
          '図書館では静かにし、本を読みたい場合は時間に余裕を持って訪ねましょう。',
        faq: [
          {
            q: 'マニラのリサール記念施設ですか？',
            a: 'ここはセブ市のオスメニャ大通りにある図書館です。'
          },
          {
            q: '州庁舎まで歩けますか？',
            a: 'はい。どちらもキャピトル・サイトの同じ大通り沿いです。'
          }
        ]
      },
      zh: {
        name: '黎剎紀念圖書館與博物館',
        intro:
          '這座 1939 年的新古典式建築位於奧斯梅尼亞大道，內設宿霧市立圖書館。它介於熱鬧的富恩特圓環與宿霧省政府之間。',
        highlights:
          '留意對稱的窗列與中央入口。閱覽室和展區分開，到訪當天可問入口人員開放哪些區域。',
        address: '宿霧市 Capitol Site，奧斯梅尼亞大道',
        manager: '宿霧市政府',
        hours: '計畫入內前，請查看圖書館當期開館公告。',
        transport:
          '從富恩特圓環朝省政府方向步行，搭車時可向司機出示圖書館全名。',
        route: [
          '從大道側看正門和窗列。',
          '在入口問當天開放哪些房間。',
          '回到大道，繼續前往省政府。'
        ],
        photoTip: '在人行道上拍外觀。館內拍攝讀者或展品前請先徵詢同意。',
        advice: '館內請保持安靜，若想閱讀或翻找資料可多留一些時間。',
        faq: [
          {
            q: '這是馬尼拉的黎剎紀念館嗎？',
            a: '這座圖書館位於宿霧市的奧斯梅尼亞大道。'
          },
          {
            q: '可以走去省政府大樓嗎？',
            a: '可以，兩座建築都在 Capitol Site 一帶的同一條大道上。'
          }
        ]
      }
    }
  },
  {
    slug: 'fuente-osmena-circle',
    mapQuery: 'Fuente Osmeña Circle, Cebu City',
    source: 'https://suroy.ph/fuente-osmena-circle-cebu-city/',
    image: {
      src: '/images/nearby/fuente-osmena-circle.jpg',
      credit: 'Patrickroque01 · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Fuente_Osmena_Circle%2C_Osme%C3%B1a_Boulevard_%28Cebu_City%3B_09-05-2022%29.jpg'
    },
    translations: {
      en: {
        name: 'Fuente Osmeña Circle',
        intro:
          'The fountain at this traffic circle marks the opening of Cebu’s Osmeña Waterworks in 1912. The park in the middle gives this busy junction a recognizable center.',
        highlights:
          'The fountain is the focal point. Compare its pedestrian scale to the streams of traffic on Osmeña Boulevard, General Maxilom Avenue and B. Rodriguez Street.',
        address: 'Osmeña Boulevard at General Maxilom Avenue, Cebu City',
        manager: 'Cebu City Government',
        hours: 'Follow the park gate and event notices.',
        transport:
          'From the fort, use a taxi to Fuente or walk up Osmeña Boulevard with normal city crossing precautions.',
        route: [
          'Identify a marked crossing near the circle.',
          'See the fountain and garden paths when the gates are open.',
          'Exit toward Osmeña Boulevard for the library and Capitol.'
        ],
        photoTip:
          'From a safe pavement position, frame the fountain against the newer buildings around it.',
        advice:
          'If barriers or crowds limit access, enjoy the view from outside the circle.',
        faq: [
          {
            q: 'What does the fountain commemorate?',
            a: 'The opening of Cebu’s Osmeña Waterworks in 1912.'
          },
          {
            q: 'Is it easy to reach the park in the middle?',
            a: 'Traffic is busy. Use a legal crossing and follow on-site barriers.'
          }
        ]
      },
      fil: {
        name: 'Fuente Osmeña Circle',
        intro:
          'Ginugunita ng fountain sa rotonda ang pagbubukas ng Osmeña Waterworks noong 1912. Ang maliit na parke sa gitna ang palatandaan ng abalang sangandaang ito.',
        highlights:
          'Tingnan ang fountain sa gitna at ihambing ang sukat nito sa malalaking daloy ng trapiko sa Osmeña Boulevard, General Maxilom Avenue at B. Rodriguez Street.',
        address:
          'Osmeña Boulevard kanto ng General Maxilom Avenue, Lungsod ng Cebu',
        manager: 'Pamahalaang Lungsod ng Cebu',
        hours:
          'Sundin ang mga abiso sa tarangkahan at tungkol sa mga kaganapan.',
        transport:
          'Mula sa kuta, mag-taxi sa Fuente o lakarin ang Osmeña Boulevard gamit ang mga wastong tawiran.',
        route: [
          'Hanapin ang markadong tawiran malapit sa rotonda.',
          'Tingnan ang fountain at mga daanan sa parke kapag bukas ang tarangkahan.',
          'Lumabas patungong Osmeña Boulevard para sa aklatan at Kapitolyo.'
        ],
        photoTip:
          'Mula sa ligtas na bangketa, isama sa kuha ang fountain at mga bagong gusali sa palibot.',
        advice:
          'Kapag mahigpit ang harang o siksikan, tingnan ang fountain mula sa labas ng rotonda.',
        faq: [
          {
            q: 'Ano ang ginugunita ng fountain?',
            a: 'Ang pagbubukas ng Osmeña Waterworks noong 1912.'
          },
          {
            q: 'Madali bang tumawid papunta sa parke?',
            a: 'Mabigat ang trapiko. Gamitin ang wastong tawiran at sundin ang mga harang.'
          }
        ]
      },
      ja: {
        name: 'フエンテ・オスメニャ・サークル',
        intro:
          'ロータリー中央の噴水は、1912年にセブのオスメニャ水道が開業したことを記念しています。公園は交通量の多い交差点の目印です。',
        highlights:
          '噴水を中心に、オスメニャ大通り、ヘネラル・マキシロム通り、B・ロドリゲス通りの車の流れを見比べると、歩行者の空間がよく分かります。',
        address: 'セブ市オスメニャ大通り・ヘネラル・マキシロム通り交差点',
        manager: 'セブ市政府',
        hours: '門やイベント時の掲示に従ってください。',
        transport:
          '要塞からタクシーで向かうか、安全に横断できるところを選んでオスメニャ大通りを歩きます。',
        route: [
          'ロータリー付近の横断歩道を確認する。',
          '門が開いていれば噴水と園路を見る。',
          'オスメニャ大通り側に戻って図書館と州庁舎へ向かう。'
        ],
        photoTip: '安全な歩道に立ち、新しいビルを背景に噴水を撮りましょう。',
        advice: '混雑や柵で入れない日は、ロータリーの外から眺めてください。',
        faq: [
          {
            q: '噴水は何を記念したものですか？',
            a: '1912年のオスメニャ水道の開業です。'
          },
          {
            q: '中央の公園には渡りやすいですか？',
            a: '交通量が多いため、横断歩道を使い、柵や誘導に従ってください。'
          }
        ]
      },
      zh: {
        name: '富恩特・奧斯梅尼亞圓環',
        intro:
          '圓環中的噴泉紀念 1912 年宿霧奧斯梅尼亞供水系統啟用。中央的小公園也成了繁忙路口的地標。',
        highlights:
          '以噴泉為中心，看看奧斯梅尼亞大道、General Maxilom Avenue 與 B. Rodriguez Street 的車流如何繞著公園行進。',
        address: '宿霧市奧斯梅尼亞大道與 General Maxilom Avenue 交會處',
        manager: '宿霧市政府',
        hours: '請依公園入口與活動公告。',
        transport:
          '從堡壘可搭車到圓環，也可沿奧斯梅尼亞大道步行，記得走行人穿越道。',
        route: [
          '先找圓環旁的行人穿越道。',
          '入口開放時參觀噴泉與花園步道。',
          '從奧斯梅尼亞大道側離開，可繼續往圖書館和省政府。'
        ],
        photoTip: '站在人行道安全處，以新建築為背景拍噴泉。',
        advice: '遇到人潮或活動圍欄時，在圓環外看噴泉即可。',
        faq: [
          {
            q: '噴泉是為了紀念什麼？',
            a: '紀念 1912 年奧斯梅尼亞供水系統啟用。'
          },
          {
            q: '中央公園容易走進去嗎？',
            a: '附近車流大，請使用行人穿越道並依照現場圍欄指示。'
          }
        ]
      }
    }
  },
  {
    slug: 'jumalon-butterfly-sanctuary',
    mapQuery:
      'Jumalon Butterfly Sanctuary and Art Gallery, Julian Jumalon Street, Cebu City',
    source:
      'https://www.esquiremag.ph/long-reads/profiles/today-i-learned-cebu-jumalon-sanctuary-gallery-a7991-20260703-bsc',
    image: {
      src: '/images/nearby/jumalon-butterfly-sanctuary.jpg',
      credit: 'William Cho · CC BY-SA 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:Butterfly_Sanctuary%2C_Cebu_-_Philippines_%281185107511%29.jpg'
    },
    translations: {
      en: {
        name: 'Jumalon Butterfly Sanctuary and Art Gallery',
        intro:
          'Julian Jumalon established a garden for butterflies in Basak–Pardo in 1974. Today its host plants, preserved specimens and wing mosaics let you compare living habitat with the work of a Cebuano artist.',
        highlights:
          'Watch for leaf undersides and flower clusters instead of chasing insects. In the gallery, inspect how the artist arranged discarded wings into mosaics.',
        address: 'Julian N. Jumalon Street, Basak–Pardo, Cebu City',
        manager: 'Julian N. Jumalon Foundation',
        hours: 'Check with the sanctuary before visiting.',
        transport:
          'Take a taxi to Julian Jumalon Street. If taking a jeepney to Basak, use a local ride for the residential last leg if needed.',
        route: [
          'Check in and ask about garden and gallery access.',
          'Follow the garden path and watch the host plants.',
          'Finish with the collection and the mosaics if available.'
        ],
        photoTip:
          'Hold still near flowers and let a butterfly settle into the frame. Ask before taking pictures indoors.',
        advice:
          'Butterfly activity varies with weather. Stay on paths and avoid touching leaves or insects.',
        faq: [
          {
            q: 'What are the mosaics made from?',
            a: 'They use butterfly wings that would otherwise be discarded.'
          },
          {
            q: 'Can I always see many flying butterflies?',
            a: 'The garden is a living habitat. Weather and season affect how many insects are active.'
          }
        ]
      },
      fil: {
        name: 'Santuwaryo ng Paruparo at Galeriya ng Jumalon',
        intro:
          'Nagtatag si Julian Jumalon ng hardin para sa mga paruparo sa Basak–Pardo noong 1974. Makikita rito ang mga halamang pinangingitlugan, iningatang insekto at mga mosaikong ginawa mula sa pakpak.',
        highlights:
          'Tingnan ang ilalim ng dahon at kumpol ng bulaklak nang hindi hinahabol ang mga insekto. Sa galeriya, pansinin ang pagsasaayos ng mga natirang pakpak sa mga mosaiko.',
        address: 'Julian N. Jumalon Street, Basak–Pardo, Lungsod ng Cebu',
        manager: 'Julian N. Jumalon Foundation',
        hours: 'Magtanong muna sa santuwaryo bago bumisita.',
        transport:
          'Mag-taxi sa Julian Jumalon Street. Kapag nag-jeepney hanggang Basak, sumakay muli para sa huling bahagi sa loob ng pamayanan kung kailangan.',
        route: [
          'Magpakilala sa pasukan at itanong kung bukas ang hardin at galeriya.',
          'Sundan ang daan at tingnan ang mga halamang pinangingitlugan.',
          'Tapusin sa koleksiyon at mga mosaiko kung bukas ang mga silid.'
        ],
        photoTip:
          'Manatiling tahimik sa tabi ng bulaklak at hintaying dumapo ang paruparo. Magpaalam muna bago kumuha sa loob.',
        advice:
          'Nag-iiba ang kilos ng paruparo ayon sa panahon. Manatili sa daanan at huwag humawak ng dahon o insekto.',
        faq: [
          {
            q: 'Ano ang gamit sa mga mosaiko?',
            a: 'Mga pakpak ng paruparo na itatapon na sana.'
          },
          {
            q: 'Laging marami bang lumilipad na paruparo?',
            a: 'Buhay na tirahan ang hardin. Naaapektuhan ng panahon at klima kung gaano karami ang aktibong insekto.'
          }
        ]
      },
      ja: {
        name: 'フマロン蝶保護園・美術館',
        intro:
          'フリアン・フマロンが1974年にバサク・パルドに開いた蝶の庭です。食草や標本、蝶の羽のモザイクを通して、蝶のすみかとセブの芸術家の作品を見比べられます。',
        highlights:
          '蝶を追いかけず、葉の裏や花の房を観察しましょう。展示室では、不要になった羽をどのようにモザイクに組み合わせたかに注目します。',
        address: 'セブ市バサク・パルド、フリアン・N・フマロン通り',
        manager: 'フリアン・N・フマロン財団',
        hours: '訪問前に保護園へお問い合わせください。',
        transport:
          'タクシーでフリアン・フマロン通りへ。バサクまではジプニーでも行けますが、住宅街の最後の区間は必要に応じて乗り換えてください。',
        route: [
          '受付で庭園と展示室の利用を確認する。',
          '園路を歩きながら蝶の食草を見る。',
          '開いていれば標本とモザイクを見る。'
        ],
        photoTip:
          '花のそばで動かずに、蝶が止まるのを待って撮影しましょう。館内撮影は先に許可を得てください。',
        advice:
          '蝶の活動は天候によって変わります。通路から外れず、葉や虫に触らないでください。',
        faq: [
          {
            q: 'モザイクの材料は何ですか？',
            a: 'そのままなら廃棄される蝶の羽です。'
          },
          {
            q: 'いつでもたくさんの蝶が飛んでいますか？',
            a: '生きた庭なので、蝶の活動は天候や季節で変わります。'
          }
        ]
      },
      zh: {
        name: '胡馬隆蝴蝶保護園與藝術館',
        intro:
          '胡利安・胡馬隆於 1974 年在巴薩克－帕爾多創建這座蝴蝶花園。從寄主植物、蝴蝶標本到蝶翼拼畫，同時看得到昆蟲的棲地與宿霧藝術家的作品。',
        highlights:
          '別追著蝴蝶跑，可留意葉背與花叢。進到展區後，再觀察藝術家如何把淘汰的蝶翼拼成圖案。',
        address: '宿霧市巴薩克－帕爾多，Julian N. Jumalon Street',
        manager: '胡利安・N・胡馬隆基金會',
        hours: '出發前請向園方詢問參觀安排。',
        transport:
          '搭計程車到 Julian Jumalon Street。搭吉普尼到巴薩克後，進入住宅區的最後一段可視需要轉車。',
        route: [
          '在入口詢問花園與展區的開放情況。',
          '沿步道觀察供蝴蝶產卵或幼蟲取食的植物。',
          '如有開放，最後看標本和拼畫。'
        ],
        photoTip: '靜候蝴蝶停在花上再拍，館內拍攝請先徵詢同意。',
        advice: '蝴蝶的活動受天候影響。留在步道，別碰觸植物或昆蟲。',
        faq: [
          { q: '拼畫是用什麼做成的？', a: '用原本會被丟棄的蝶翼拼成。' },
          {
            q: '每次都能看到很多蝴蝶嗎？',
            a: '花園是活的棲地，蝴蝶活動取決於天氣與季節。'
          }
        ]
      }
    }
  },
  {
    slug: 'bradford-memorial-church',
    mapQuery: 'Bradford Memorial Church, 85 Osmeña Boulevard, Cebu City',
    source:
      'https://philhistoricsites.nhcp.gov.ph/registry_database/bradford-memorial-church/',
    image: {
      src: '/images/nearby/bradford-memorial-church.jpg',
      credit: 'Carlo Joseph Moskito · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Bradford_Memorial_Church.jpg'
    },
    translations: {
      en: {
        name: 'Bradford Memorial Church',
        intro:
          'This historic church grew from a Presbyterian mission in Cebu that began in 1902 and joined the United Church of Christ in the Philippines in 1948. Its façade offers a different chapter of church history on the Osmeña Boulevard walk.',
        highlights:
          'Pause at the front to look above the entrance and compare the upper windows and their spacing with the openings at street level. The historical marker gives dates for the congregation’s early years.',
        address: '85 Osmeña Boulevard, Cebu City',
        manager: 'United Church of Christ in the Philippines',
        hours:
          'Ask the congregation about access before visiting the interior.',
        transport:
          'Approach along Osmeña Boulevard using the sidewalks. If riding from the fort, tell the driver the church name and street number.',
        route: [
          'Stop where the façade is visible from the sidewalk.',
          'Read the historical marker if accessible.',
          'Ask about access before entering, then continue along the boulevard.'
        ],
        photoTip:
          'Take a straight-on exterior photo from the sidewalk. Keep paths to the entrance clear.',
        advice: 'Plan a short exterior stop if a service is underway.',
        faq: [
          {
            q: 'Which congregation is associated with the church?',
            a: 'It belongs to the United Church of Christ in the Philippines.'
          },
          {
            q: 'What does the historical marker cover?',
            a: 'It documents the Presbyterian mission and the congregation’s later history.'
          }
        ]
      },
      fil: {
        name: 'Simbahang Pang-alaala ng Bradford',
        intro:
          'Nagsimula ang makasaysayang simbahang ito sa misyong Presbiteryano noong 1902. Naging bahagi ito ng United Church of Christ in the Philippines noong 1948. Makikita sa harapan nito ang isa pang yugto ng kasaysayan ng mga simbahan sa Cebu.',
        highlights:
          'Tingnan ang pagkakaayos ng mga bintana sa itaas ng pasukan kumpara sa mga bukana sa ibaba. Nasa pananda ang mahahalagang petsa ng unang panahon ng kongregasyon.',
        address: '85 Osmeña Boulevard, Lungsod ng Cebu',
        manager: 'United Church of Christ in the Philippines',
        hours: 'Magtanong muna sa kongregasyon bago pumasok sa loob.',
        transport:
          'Lumapit sa bangketa ng Osmeña Boulevard. Kung sasakay mula sa kuta, sabihin ang pangalan at numero ng simbahan.',
        route: [
          'Huminto sa bangketa kung saan kita ang harapan.',
          'Basahin ang pananda kung mararating.',
          'Magtanong bago pumasok, pagkatapos ay bumalik sa boulevard.'
        ],
        photoTip:
          'Tuwirang kunan ang harapan mula sa bangketa. Huwag harangan ang pasukan.',
        advice: 'Kung may pagsamba, maglaan lamang ng maikling oras sa labas.',
        faq: [
          {
            q: 'Anong kongregasyon ang kaugnay nito?',
            a: 'Bahagi ito ng United Church of Christ in the Philippines.'
          },
          {
            q: 'Ano ang nasa panandang pangkasaysayan?',
            a: 'Ang kasaysayan ng misyong Presbiteryano at ng kongregasyon.'
          }
        ]
      },
      ja: {
        name: 'ブラッドフォード記念教会',
        intro:
          '1902年に始まったセブの長老派の宣教が起源で、1948年にフィリピン合同キリスト教会の一部になりました。オスメニャ大通り沿いでセブの教会史の一面に触れられます。',
        highlights:
          '入口上部の窓の間隔を、通りに面した下部の開口部と比べてみましょう。史跡銘板には教会の初期の記録が載っています。',
        address: 'セブ市オスメニャ大通り85番地',
        manager: 'フィリピン合同キリスト教会',
        hours: '内部見学を希望する場合は事前に教会へ確認してください。',
        transport:
          'オスメニャ大通りの歩道から向かいます。要塞から車に乗る場合は教会名と番地を伝えましょう。',
        route: [
          '正面が見える歩道に立つ。',
          '近づける場合は史跡銘板を読む。',
          '中へ入る前に確認し、見学後は大通りに戻る。'
        ],
        photoTip: '歩道から外観を正面向きに撮り、入口の通路を空けてください。',
        advice: '礼拝中であれば外観を短時間見学しましょう。',
        faq: [
          {
            q: 'どの教会組織に属していますか？',
            a: 'フィリピン合同キリスト教会に属します。'
          },
          {
            q: '史跡銘板には何が書かれていますか？',
            a: '長老派の宣教と、その後の教会の歴史が記されています。'
          }
        ]
      },
      zh: {
        name: '布拉德福德紀念教堂',
        intro:
          '這座教堂始於 1902 年在宿霧開展的長老會宣教，1948 年成為菲律賓聯合基督教會一員。走奧斯梅尼亞大道時，可在此了解宿霧教會史的另一段。',
        highlights:
          '比較入口上方窗戶的間距與下方開口的排列，再讀歷史牌上的早期會眾紀錄。',
        address: '宿霧市奧斯梅尼亞大道 85 號',
        manager: '菲律賓聯合基督教會',
        hours: '欲入內參觀，請先向教會詢問。',
        transport:
          '沿奧斯梅尼亞大道的人行道前往。從堡壘搭車時，可向司機提供教堂名稱與門牌。',
        route: [
          '在人行道找看得到正門的位置。',
          '可接近時，閱讀歷史牌。',
          '入內前先詢問，參觀後回到大道。'
        ],
        photoTip: '在人行道正面拍外觀，讓出入口通道。',
        advice: '禮拜正在進行時，只在外面短暫停留。',
        faq: [
          { q: '教堂隸屬哪個教會？', a: '菲律賓聯合基督教會。' },
          {
            q: '歷史牌寫了哪些事？',
            a: '記載長老會在宿霧展開的宣教，以及會眾後來的歷史。'
          }
        ]
      }
    }
  },
  {
    slug: 'st-therese-shrine-lahug',
    mapQuery:
      'Archdiocesan Shrine of St. Therese of the Child Jesus, Lahug, Cebu City',
    source:
      'https://thearchdioceseofcebu.com/parish/archdiocesan-shrine-of-st-therese-of-the-child-jesus/',
    image: {
      src: '/images/nearby/st-therese-shrine-lahug.jpg',
      credit: 'PaulGorduiz106 · CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Archdiocesan_Shrine_of_St._Therese_of_the_Child_Jesus_%2802%29_%282023-10-29%29.jpg'
    },
    translations: {
      en: {
        name: 'St. Therese Shrine in Lahug',
        intro:
          'This Cebu archdiocesan shrine is dedicated to St. Therese of the Child Jesus, also known as Thérèse of Lisieux. The working Catholic parish offers a quieter stop in Lahug before heading to the highlands.',
        highlights:
          'Look at the entrance as parishioners arrive. Once inside where access is allowed, take in the view toward the sanctuary without blocking the main aisle.',
        address: 'Pasteur Street, Lahug, Cebu City',
        manager: 'St. Therese Parish, Roman Catholic Archdiocese of Cebu',
        hours: 'Check the parish’s current service schedule.',
        transport:
          'Give your driver the full name with Lahug. Link it with Cebu IT Park for the onward trip on the TOPS shuttle.',
        route: [
          'Find the entrance off Pasteur Street.',
          'Pause outside to see whether a service is underway.',
          'Enter quietly when permitted, then return toward Lahug’s main roads.'
        ],
        photoTip:
          'Photograph the exterior from a spot clear of arriving parishioners. Ask before photography indoors.',
        advice:
          'Wear clothing suitable for a Catholic place of worship and leave the aisles clear.',
        faq: [
          {
            q: 'Which St. Therese is honored here?',
            a: 'St. Therese of the Child Jesus, also known as Thérèse of Lisieux.'
          },
          {
            q: 'Where do I check Mass times?',
            a: 'Follow the parish page linked in the archdiocese directory.'
          }
        ]
      },
      fil: {
        name: 'Dambana ni Santa Teresita sa Lahug',
        intro:
          'Iniaalay ang dambanang ito kay Santa Teresita ng Batang Hesus, na kilala rin bilang Santa Teresita ng Lisieux. Isa itong aktibong parokyang Katoliko sa Lahug na maaaring dalawin bago umakyat sa kabundukan.',
        highlights:
          'Tingnan ang pasukan habang dumarating ang mga parokyano. Kapag pinahihintulutang pumasok, tumingin patungo sa santuwaryo nang hindi nakaharang sa gitnang daanan.',
        address: 'Pasteur Street, Lahug, Lungsod ng Cebu',
        manager: 'Parokya ni Santa Teresita, Arkidiyosesis ng Cebu',
        hours: 'Tingnan ang kasalukuyang iskedyul ng mga misa ng parokya.',
        transport:
          'Ibigay sa drayber ang buong pangalan kasama ang Lahug. Mula rito maaari kang tumuloy sa Cebu IT Park para sa shuttle ng TOPS.',
        route: [
          'Hanapin ang pasukan mula sa Pasteur Street.',
          'Huminto sa labas at tingnan kung may misa.',
          'Pumasok nang tahimik kung maaari, saka bumalik sa pangunahing daan ng Lahug.'
        ],
        photoTip:
          'Kunan ang harapan mula sa puwestong hindi nakaharang. Magpaalam bago kumuha sa loob.',
        advice:
          'Magsuot ng angkop na damit sa simbahang Katoliko at huwag harangan ang daanan.',
        faq: [
          {
            q: 'Aling Santa Teresita ang pinararangalan dito?',
            a: 'Si Santa Teresita ng Batang Hesus, na kilala rin bilang Santa Teresita ng Lisieux.'
          },
          {
            q: 'Saan makikita ang oras ng misa?',
            a: 'Sundan ang pahina ng parokya na nakaugnay sa direktoryo ng arkidiyosesis.'
          }
        ]
      },
      ja: {
        name: 'ラフグの聖テレーズ大司教区聖堂',
        intro:
          '幼きイエスの聖テレーズ、別名リジューのテレーズにささげられた大司教区聖堂です。ラフグで今も使われているカトリック教会で、山間部へ向かう前に立ち寄れます。',
        highlights:
          '入口から信者が集まる様子を見て、入場できる場合は中央通路を空けて祭壇の方を眺めましょう。',
        address: 'セブ市ラフグ、パスツール通り',
        manager: 'セブ・カトリック大司教区、聖テレーズ小教区',
        hours: '教会の最新のミサ日程をご確認ください。',
        transport:
          '運転手にはラフグと聖堂の正式名称を伝えましょう。この後、セブITパークからTOPSのシャトルへ乗り継げます。',
        route: [
          'パスツール通り側から入口を探す。',
          '外からミサが行われているか確認する。',
          '許可されていれば静かに入り、その後ラフグの幹線道路へ戻る。'
        ],
        photoTip:
          '信者の出入りを妨げない場所から外観を撮ります。内部では撮影の許可を取ってください。',
        advice: '礼拝施設にふさわしい服装で訪れ、通路を空けましょう。',
        faq: [
          {
            q: 'どの聖テレーズにささげられていますか？',
            a: '幼きイエスの聖テレーズ、別名リジューのテレーズです。'
          },
          {
            q: 'ミサの時間はどこで確認できますか？',
            a: '大司教区名簿からリンクされている小教区のページをご覧ください。'
          }
        ]
      },
      zh: {
        name: '拉胡格聖德蘭總教區朝聖堂',
        intro:
          '教堂主保為聖嬰耶穌德蘭，也稱里修的德蘭。這座位於拉胡格的天主教堂區仍舉行禮拜，可在往山區前順道拜訪。',
        highlights:
          '可先在入口看堂區的動線。允許入內時，留意通往祭壇的視線，也請讓出中央走道。',
        address: '宿霧市拉胡格，Pasteur Street',
        manager: '宿霧天主教總教區聖德蘭堂區',
        hours: '請查看堂區當期彌撒安排。',
        transport:
          '請向司機提供含 Lahug 的教堂全名。若接著到 TOPS，可先去宿霧 IT Park 轉搭接駁車。',
        route: [
          '從 Pasteur Street 找到入口。',
          '在教堂外確認彌撒是否正在進行。',
          '允許時輕聲入內，最後返回拉胡格的主要道路。'
        ],
        photoTip: '在不妨礙教友進出的地方拍攝外觀，室內拍攝先徵詢同意。',
        advice: '穿著適合禮拜場所的衣服，並讓出走道。',
        faq: [
          { q: '這裡奉哪一位聖德蘭？', a: '聖嬰耶穌德蘭，也稱里修的德蘭。' },
          { q: '去哪裡看彌撒時間？', a: '可從總教區名錄前往堂區公告頁。' }
        ]
      }
    }
  }
];
