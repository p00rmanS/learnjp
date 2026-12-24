import type { LessonGuide, LessonSection, SectionKind, Story, Unit, VocabItem } from '@/types';
import { phrase } from './factory';

// First batch of N4 vocabulary: work, hospital, transport, and feelings.
// Each unit has a short dialogue, a guide, and deeper sections.

export const n4Units: Unit[] = [
  { id: 'n4-shigoto', levelId: 'n4', order: 1, title: 'Sa Trabaho', theme: 'Pulong, ulat, deadline, at pag-konsulta sa boss' },
  { id: 'n4-byoin', levelId: 'n4', order: 2, title: 'Sa Ospital', theme: 'Sintomas, gamot, at ang sinasabi sa doktor' },
  { id: 'n4-kotsu', levelId: 'n4', order: 3, title: 'Sa Biyahe', theme: 'Tiket, paglipat ng tren, at mga pagkaantala' },
  { id: 'n4-kanjou', levelId: 'n4', order: 4, title: 'Damdamin', theme: 'Masaya, malungkot, nag-aalala, at nagulat' },
];

const SH = 'n4-shigoto';
const BY = 'n4-byoin';
const KT = 'n4-kotsu';
const KJ = 'n4-kanjou';

export const n4Vocab: VocabItem[] = [
  phrase(SH, 'wk-tetsuzuki', 'てつづき', 'tetsuzuki', ['procedure / paperwork'], '手続き'),
  phrase(SH, 'wk-houkoku', 'ほうこく', 'houkoku', ['report (given to a superior)'], '報告'),
  phrase(SH, 'wk-zangyou', 'ざんぎょう', 'zangyou', ['overtime work'], '残業'),
  phrase(SH, 'wk-kyuuka', 'きゅうか', 'kyuuka', ['vacation / leave from work'], '休暇'),
  phrase(SH, 'wk-shimekiri', 'しめきり', 'shimekiri', ['deadline'], '締め切り'),
  phrase(SH, 'wk-soudan', 'そうだん', 'soudan', ['consultation / to consult'], '相談'),
  phrase(SH, 'wk-shucchou', 'しゅっちょう', 'shucchou', ['business trip'], '出張'),
  phrase(SH, 'wk-joushi', 'じょうし', 'joushi', ['boss / superior'], '上司'),
  phrase(SH, 'wk-shain', 'しゃいん', 'shain', ['company employee'], '社員'),
  phrase(SH, 'wk-owarimasu', 'おわります', 'owarimasu', ['to finish'], '終わります'),

  phrase(BY, 'hp-byouin', 'びょういん', 'byouin', ['hospital'], '病院'),
  phrase(BY, 'hp-kusuri', 'くすり', 'kusuri', ['medicine'], '薬'),
  phrase(BY, 'hp-netsu', 'ねつ', 'netsu', ['fever'], '熱'),
  phrase(BY, 'hp-zutsuu', 'ずつう', 'zutsuu', ['headache'], '頭痛'),
  phrase(BY, 'hp-kaze', 'かぜ', 'kaze', ['cold (the illness)'], '風邪'),
  phrase(BY, 'hp-shinsatsu', 'しんさつ', 'shinsatsu', ['medical examination'], '診察'),
  phrase(BY, 'hp-yakkyoku', 'やっきょく', 'yakkyoku', ['pharmacy'], '薬局'),
  phrase(BY, 'hp-chuusha', 'ちゅうしゃ', 'chuusha', ['injection / shot'], '注射'),
  phrase(BY, 'hp-seki', 'せき', 'seki', ['cough'], '咳'),
  phrase(BY, 'hp-taionkei', 'たいおんけい', 'taionkei', ['thermometer'], '体温計'),
  phrase(BY, 'hp-itai', 'いたい', 'itai', ['painful / it hurts'], '痛い'),

  phrase(KT, 'kt-norikae', 'のりかえ', 'norikae', ['transfer (between trains or lines)'], '乗り換え'),
  phrase(KT, 'kt-kippu', 'きっぷ', 'kippu', ['ticket'], '切符'),
  phrase(KT, 'kt-kaisatsu', 'かいさつ', 'kaisatsu', ['ticket gate'], '改札'),
  phrase(KT, 'kt-shuuden', 'しゅうでん', 'shuuden', ['last train'], '終電'),
  phrase(KT, 'kt-chien', 'ちえん', 'chien', ['delay'], '遅延'),
  phrase(KT, 'kt-kuukou', 'くうこう', 'kuukou', ['airport'], '空港'),
  phrase(KT, 'kt-shuppatsu', 'しゅっぱつ', 'shuppatsu', ['departure'], '出発'),
  phrase(KT, 'kt-touchaku', 'とうちゃく', 'touchaku', ['arrival'], '到着'),
  phrase(KT, 'kt-yoyaku', 'よやく', 'yoyaku', ['reservation / booking'], '予約'),
  phrase(KT, 'kt-zaseki', 'ざせき', 'zaseki', ['seat'], '座席'),

  phrase(KJ, 'kj-ureshii', 'うれしい', 'ureshii', ['happy / glad'], '嬉しい'),
  phrase(KJ, 'kj-kanashii', 'かなしい', 'kanashii', ['sad'], '悲しい'),
  phrase(KJ, 'kj-shinpai', 'しんぱい', 'shinpai', ['worry / to worry'], '心配'),
  phrase(KJ, 'kj-zannen', 'ざんねん', 'zannen', ['disappointing / too bad'], '残念'),
  phrase(KJ, 'kj-kinchou', 'きんちょう', 'kinchou', ['nervous / tension'], '緊張'),
  phrase(KJ, 'kj-anshin', 'あんしん', 'anshin', ['relief / peace of mind'], '安心'),
  phrase(KJ, 'kj-okoru', 'おこる', 'okoru', ['to get angry'], '怒る'),
  phrase(KJ, 'kj-tsukareru', 'つかれる', 'tsukareru', ['to get tired'], '疲れる'),
  phrase(KJ, 'kj-taikutsu', 'たいくつ', 'taikutsu', ['boring / bored'], '退屈'),
  phrase(KJ, 'kj-odoroku', 'おどろく', 'odoroku', ['to be surprised'], '驚く'),
];

// Taglish notes, keyed by item id. Each note says what the word means in use, not just a translation.
export const vocabTaglishN4: Record<string, string> = {
  'vocab-wk-tetsuzuki': 'Mga hakbang at papeles na kailangan para matapos ang isang bagay, tulad ng pag-apply ng visa o pagpapalit ng address. Sa 手続き, ang 手 ay kamay at 続 ay tuloy-tuloy.',
  'vocab-wk-houkoku': 'Ulat na ibinibigay mo sa boss tungkol sa ginawa mo. Madalas kasunod ng 報告します.',
  'vocab-wk-zangyou': 'Trabaho lampas sa oras. Karaniwan sa maraming kumpanya sa Japan, pero hindi ito dapat gawing gawi.',
  'vocab-wk-kyuuka': 'Bakasyon o leave sa trabaho. Sa 休暇, ang 休 ay pahinga.',
  'vocab-wk-shimekiri': 'Petsa ng pagtatapos ng trabaho. Madalas itong ginagamit sa mga email: 締め切りは明日です.',
  'vocab-wk-soudan': 'Pagkonsulta sa kapwa o sa boss bago magdesisyon. Sa 相談, ang 談 ay usapan.',
  'vocab-wk-shucchou': 'Pagpunta sa ibang lugar para sa trabaho. Sa 出張, ang 張 ay umabot o lumawak, kaya ang ibig sabihin ay pag-alis para sa opisina.',
  'vocab-wk-joushi': 'Taong mas mataas ang posisyon sa iyo. Sa 上司, ang 上 ay taas at 司 ay namamahala.',
  'vocab-wk-shain': 'Miyembro ng kumpanya. Sa 社員, ang 社 ay kumpanya at 員 ay miyembro.',
  'vocab-wk-owarimasu': 'Natapos, o nagtapos. Sa tanong, gamitin ang 終わりましたか (tapos na ba?).',

  'vocab-hp-byouin': 'Ospital o klinika kung saan ka magpapatingin. Sa 病院, ang 病 ay sakit.',
  'vocab-hp-kusuri': 'Gamot na iniinom. Sa 薬, may kaugnay itong salita na 薬局 (parmasya).',
  'vocab-hp-netsu': 'Lagnat. Kapag sinabi mong 熱があります, may lagnat ka.',
  'vocab-hp-zutsuu': 'Sakit ng ulo. Sa 頭, ang ibig sabihin ay ulo, at sa 痛 ay sakit.',
  'vocab-hp-kaze': 'Sipon o trangkaso sa karaniwang tawag. Sa Japan, kapag may 風邪, pahinga at maraming tubig ang payo.',
  'vocab-hp-shinsatsu': 'Pagsusuri ng doktor sa iyo. Sa 診察, ang 診 ay tingin at 察 ay pagsusuri.',
  'vocab-hp-yakkyoku': 'Parmasya kung saan kinukuha ang gamot pagkatapos magpatingin. Sa 薬局, ang 局 ay tanggapan.',
  'vocab-hp-chuusha': 'Turok o injection. Sa 注射, ang 注 ay ituro at 射 ay tumama.',
  'vocab-hp-seki': 'Ubo. Magkapareho ang bigkas ng 咳 (ubo) at 席 (upuan), kaya tingnan ang konteksto.',
  'vocab-hp-taionkei': 'Panukat ng temperatura ng katawan. Sa 体温, ang 体 ay katawan at 温 ay init.',
  'vocab-hp-itai': 'Masakit. Sa sinasabi mong masakit ang bahagi ng katawan, gamitin ang ~が痛いです: 頭が痛いです.',

  'vocab-kt-norikae': 'Paglipat mula sa isang tren o linya papunta sa isa pa. Sa 乗り換え, ang 乗 ay sumakay at 換 ay magpalit.',
  'vocab-kt-kippu': 'Tiket para sa tren o bus. Madalas binibili sa 券売機, ang vending machine.',
  'vocab-kt-kaisatsu': 'Gate sa istasyon na dinadaanan mo gamit ang tiket o card. Sa 改札, ang 改 ay suriin at 札 ay tiket.',
  'vocab-kt-shuuden': 'Huling tren ng gabi. Kapag hindi ka nakasakay dito, maaaring kailanganin mo ng taxi.',
  'vocab-kt-chien': 'Pagkaantala ng tren o bus. Kapag may 遅延, asahan na mahuhuli ka.',
  'vocab-kt-kuukou': 'Paliparan. Sa 空港, ang 空 ay himpapawid at 港 ay daungan.',
  'vocab-kt-shuppatsu': 'Pag-alis mula sa isang lugar. Makikita mo ito sa display ng tren at eroplano.',
  'vocab-kt-touchaku': 'Pagdating sa destinasyon. Kabaligtaran ng 出発.',
  'vocab-kt-yoyaku': 'Naka-reserbang upuan o kuwarto. Sa 予約, ang 予 ay nauna at 約 ay usapan o pangako.',
  'vocab-kt-zaseki': 'Upuan sa tren, eroplano, o sinehan. Sa 座席, ang 座 ay upuan at 席 ay pwesto.',

  'vocab-kj-ureshii': 'Masaya o natuwa ka. Pang-uri ito (i-adj): うれしいです, うれしかったです (natuwa ako).',
  'vocab-kj-kanashii': 'Malungkot. Pang-uri ito: かなしいです.',
  'vocab-kj-shinpai': 'Pag-aalala tungkol sa isang tao o bagay. Maaaring pandiwa at pangngalan: 心配です, 心配しています.',
  'vocab-kj-zannen': 'Nakakadismaya o nakakalungkot na pangyayari. Sinasabi mo ito para makiramay: ざんねんですね.',
  'vocab-kj-kinchou': 'Kaba bago ang isang bagay, tulad ng exam o pagsasalita sa harap ng marami.',
  'vocab-kj-anshin': 'Kapanatagan ng loob, na parang nawala ang alalahanin. Pangngalan ito, at 安心な ang anyong pang-uri.',
  'vocab-kj-okoru': 'Magalit. Sa 怒る, ang 怒 ay galit sa kanji.',
  'vocab-kj-tsukareru': 'Mapagod. Pandiwa ito: 疲れました (napagod ako).',
  'vocab-kj-taikutsu': 'Walang ginagawa at naiinip. Pang-uri ito, at may な kapag sinusundan ng pangngalan: 退屈な話.',
  'vocab-kj-odoroku': 'Magulat. Pandiwa ito: 驚きました (nagulat ako).',
};

export const n4Guides: Record<string, LessonGuide> = {
  'n4-shigoto': {
    intro: 'Sa opisina, madalas magkakasunod ang pulong, ulat, at deadline. Ang mga salitang ito ang lumalabas sa usapan at email.',
    pronunciation: "Ang 'shucchou' ay may maikling pause bago ang 'chou', kaya 'shuc-chou'. Ang 'shimekiri' ay 'shee-meh-kee-ree'.",
    proTip: "Bago magdesisyon ng malaki, sabihing 'soudan shitemo ii desu ka?' sa boss. Mas magalang ito kaysa kumilos nang mag-isa.",
  },
  'n4-byoin': {
    intro: 'Kapag may sakit ka sa Japan, kailangan mong sabihin kung ano ang nararamdaman mo. Ito ang mga salitang pinakakailangan.',
    pronunciation: "Ang 'byouin' ay 'byoh-een'. Ang 'seki' ay 'seh-kee', maikli.",
    proTip: "Ituro ang bahagi ng katawan at sabihin ang 'ga itai desu'. Halimbawa: 'nodo ga itai desu' (masakit ang lalamunan).",
  },
  'n4-kotsu': {
    intro: 'Sa biyahe, madalas kang magtanong tungkol sa tiket, paglipat ng tren, at oras. Ang mga salitang ito ay nakatulong sa istasyon at paliparan.',
    pronunciation: "Ang 'norikae' ay 'noh-ree-kah-eh'. Ang 'chien' ay 'chee-en', mahaba ang 'ee'.",
    proTip: "Itanong ang 'norikae wa doko desu ka?' (saan ang paglilipatan?) sa staff. Maikli, malinaw, at madaling maintindihan.",
  },
  'n4-kanjou': {
    intro: 'Paano sabihin kung ano ang nararamdaman mo. Mahalaga ito para hindi ka magmukhang walang pakialam sa kausap.',
    pronunciation: "Ang 'ureshii' ay 'oo-reh-shee'. Ang 'tsukareru' ay 'tsoo-kah-reh-roo', na may bahagyang 'ts' sa simula.",
    proTip: "Sa sagot sa masamang balita, sabihing 'zannen desu ne'. Ito ang katumbas ng 'too bad naman' sa Tagalog.",
  },
};

const L = (kind: SectionKind, title: string, body: string): LessonSection => ({ kind, title, body });

export const n4Stories: Record<string, Story> = {
  'n4-shigoto': {
    title: 'Umaga sa Opisina',
    lines: [
      { japanese: 'おつかれさまです。きょう、かいぎは ありますか。', romaji: 'Otsukaresama desu. Kyou, kaigi wa arimasu ka?', english: 'Good work. Is there a meeting today?', tl: 'Pagbating pang-opisina. Ang "otsukaresama" ay sinasabi sa katrabaho bilang pagkilala sa pagod nila.' },
      { japanese: 'はい、じゅうじから かいぎです。そのまえに ほうこくしょを おねがいします。', romaji: 'Hai, juuji kara kaigi desu. Sono mae ni houkokusho o onegaishimasu.', english: 'Yes, the meeting starts at ten. Before that, please prepare the report.', tl: 'Oo, alas diyes ang pulong. Bago iyon, pakiayos ang ulat.' },
      { japanese: 'わかりました。じょうしに そうだんしても いいですか。', romaji: 'Wakarimashita. Joushi ni soudan shitemo ii desu ka?', english: 'Understood. May I consult with my boss?', tl: 'Sige. Puwede ba akong kumonsulta sa boss?' },
      { japanese: 'ええ、いいですよ。しめきりは あしたです。', romaji: 'Ee, ii desu yo. Shimekiri wa ashita desu.', english: 'Sure. The deadline is tomorrow.', tl: 'Sige lang. Bukas ang deadline.' },
      { japanese: 'ざんぎょうが おおくて、つかれました。', romaji: 'Zangyou ga ookute, tsukaremashita.', english: 'I had a lot of overtime, so I got tired.', tl: 'Maraming overtime, kaya napagod ako.' },
    ],
  },
  'n4-byoin': {
    title: 'Sa Klinika',
    lines: [
      { japanese: 'のどが いたくて、せきが でます。', romaji: 'Nodo ga itakute, seki ga demasu.', english: 'My throat hurts, and I have a cough.', tl: 'Masakit ang lalamunan ko, at may ubo ako.' },
      { japanese: 'ねつは ありますか。', romaji: 'Netsu wa arimasu ka?', english: 'Do you have a fever?', tl: 'May lagnat ka ba?' },
      { japanese: 'はい。さんじゅうはちど はんです。', romaji: 'Hai. Sanjuuhachi-do han desu.', english: "Yes. It's 38.5 degrees.", tl: 'Oo, 38.5 degrees.' },
      { japanese: 'かぜですね。くすりを だします。やっきょくで かって ください。', romaji: 'Kaze desu ne. Kusuri o dashimasu. Yakkyoku de katte kudasai.', english: 'It is a cold. I will give you medicine. Please buy it at the pharmacy.', tl: 'Sipon ito. Bibigyan kita ng gamot. Bilhin mo sa parmasya.' },
      { japanese: 'おだいじに。', romaji: 'Odaiji ni.', english: 'Take care.', tl: 'Ingat ka. Sinasabi ito sa taong may sakit.' },
    ],
  },
  'n4-kotsu': {
    title: 'Sa Istasyon',
    lines: [
      { japanese: 'すみません。しんじゅくへ いきたいです。どこで のりかえますか。', romaji: 'Sumimasen. Shinjuku e ikitai desu. Doko de norikaemasu ka?', english: 'Excuse me. I want to go to Shinjuku. Where do I transfer?', tl: 'Excuse me. Gusto kong pumunta sa Shinjuku. Saan ako magpapalit ng tren?' },
      { japanese: 'ここで のりかえて、さんばんせんに のって ください。', romaji: 'Koko de norikaete, sanbansen ni notte kudasai.', english: 'Transfer here, and please take Line 3.', tl: 'Dito ka magpalit, at sumakay ka sa linya 3.' },
      { japanese: 'きっぷは どこで かいますか。', romaji: 'Kippu wa doko de kaimasu ka?', english: 'Where can I buy a ticket?', tl: 'Saan ako bibili ng tiket?' },
      { japanese: 'じどうはんばいきで かえます。', romaji: 'Jidou hanbaiki de kaemasu.', english: 'You can buy it at the vending machine.', tl: 'Sa vending machine ka makabibili.' },
      { japanese: 'でんしゃが ちえん しています。しゅうでんは なんじですか。', romaji: 'Densha ga chien shite imasu. Shuuden wa nanji desu ka?', english: 'The train is delayed. What time is the last train?', tl: 'May delay ang tren. Anong oras ang huling tren?' },
    ],
  },
  'n4-kanjou': {
    title: 'Isang Mahabang Araw',
    lines: [
      { japanese: 'きょう、ともだちに あいました。とても うれしかったです。', romaji: 'Kyou, tomodachi ni aimashita. Totemo ureshikatta desu.', english: 'Today I met a friend. I was very happy.', tl: 'Nakita ko ang kaibigan ko ngayon. Sobrang saya ko.' },
      { japanese: 'でも、あしたは テストです。すこし しんぱいです。', romaji: 'Demo, ashita wa tesuto desu. Sukoshi shinpai desu.', english: "But tomorrow is a test. I'm a little worried.", tl: 'Pero bukas ang test. Medyo nag-aalala ako.' },
      { japanese: 'あんしんして ください。きっと だいじょうぶですよ。', romaji: 'Anshin shite kudasai. Kitto daijoubu desu yo.', english: "Don't worry. I'm sure it will be fine.", tl: 'Huwag kang mag-alala. Siguradong magiging maayos ang lahat.' },
      { japanese: 'きのうの しけんは ざんねんでした。でも、また がんばります。', romaji: 'Kinou no shiken wa zannen deshita. Demo, mata ganbarimasu.', english: "Yesterday's exam was disappointing. But I will do my best again.", tl: 'Nakakadismaya ang exam kahapon. Pero magsisikap ulit ako.' },
      { japanese: 'ちょっと つかれましたね。やすみましょう。', romaji: 'Chotto tsukaremashita ne. Yasumimashou.', english: "We're a little tired. Let's rest.", tl: 'Medyo pagod na tayo. Magpahinga tayo.' },
    ],
  },
};

export const n4Sections: Record<string, LessonSection[]> = {
  'n4-shigoto': [
    L('explain', 'Paliwanag', "Ang 'kaigi' ay pulong, at ang 'houkoku' ay ulat na ibinibigay mo sa nakatataas. Ang 'shimekiri' ay petsa ng pagtatapos. Halimbawa: 'shimekiri wa ashita desu' (bukas ang deadline)."),
    L('tip', 'Tip & trick', "Kung hindi pa tapos ang trabaho, sabihin 'mada owatte imasen' (hindi pa tapos). Mas maayos ito kaysa tahimik lang at mag-alala ang boss."),
    L('remember', 'Tandaan natin', '上司 (joushi): 上 ay taas, 司 ay namamahala. 社員 (shain): 社 ay kumpanya, 員 ay miyembro.'),
    L('local', 'Sabi ng mga lokal', 'Maraming kumpanya sa Japan ang may mahabang oras ng trabaho. Kapag aabot ka sa oras, ipaalam agad sa boss. Mas inaasahan ang maagang pagsabi kaysa biglang pagliban.'),
  ],
  'n4-byoin': [
    L('explain', 'Paliwanag', "Ang 'netsu' ay lagnat, at ang 'kaze' ay sipon. Para sabihing may masakit: 'bahagi ng katawan ga itai desu'. Halimbawa: 'zutsuu ga itai desu' (masakit ang ulo)."),
    L('tip', 'Tip & trick', "Ituro ang bahagi ng katawan kung hindi mo maalala ang salita. Ang 'nodo' ay lalamunan, at ang 'onaka' ay tiyan."),
    L('remember', 'Tandaan natin', '薬局 (yakkyoku): 局 ay tanggapan, kaya ito ang tanggapan ng gamot. 病院 (byouin): 病 ay sakit.'),
    L('local', 'Sabi ng mga lokal', 'Karaniwan sa Japan na bumili ng gamot sa 薬局 pagkatapos magpatingin sa doktor. Itanong kung saan ang pinakamalapit na parmasya bago umalis ng klinika.'),
  ],
  'n4-kotsu': [
    L('explain', 'Paliwanag', "Ang 'norikae' ay pagpalit ng tren. Ang 'kippu' ay tiket, at dumadaan ka sa 'kaisatsu' bago sumakay. Ang 'shuuden' ang huling tren ng gabi."),
    L('tip', 'Tip & trick', "Sa staff, sabihing 'norikae wa doko desu ka?' (nasaan ang paglilipatan?). Kapag hindi mo naintindihan ang sagot, ituro ang mapa at itanong ulit."),
    L('remember', 'Tandaan natin', '乗り換え: 乗 ay sumakay, 換 ay magpalit. 改札: 改 ay suriin, 札 ay tiket.'),
    L('local', 'Sabi ng mga lokal', 'Sa malalaking istasyon, maraming linya at minsan iba-ibang kumpanya ng tren ang nagbabahagi ng iisang gusali. Tingnan ang mapa bago sumakay, para hindi mapalayo ang lakad.'),
  ],
  'n4-kanjou': [
    L('explain', 'Paliwanag', "Ang 'ureshii' at 'kanashii' ay pang-uri. Sa nakaraan: 'ureshikatta desu' (masaya ako). Ang 'tsukareru' ay pandiwa: 'tsukaremashita' (napagod ako)."),
    L('tip', 'Tip & trick', "Gamitin ang 'zannen desu ne' bilang sagot sa masamang balita. Ang 'anshin shite kudasai' ay pampakalma: huwag kang mag-alala."),
    L('remember', 'Tandaan natin', '心 ay puso at isip. Maraming salitang damdamin ang may 心: 安心 (anshin, kapanatagan) at 心配 (shinpai, pag-aalala).'),
    L('local', 'Sabi ng mga lokal', 'Maraming Hapon ang mas pipiliing magpahiwatig kaysa diretsong sabihin ang hindi nila gusto. Kaya madalas maririnig ang "zannen desu ne" bago ang tahasang "hindi".'),
  ],
};
