import type { LessonGuide, LessonSection, SectionKind, Story, Unit, VocabItem } from '@/types';
import { phrase } from './factory';

// Second batch of N4 vocabulary: plans and promises, study and exams, and housing and bills.

export const n4Units2: Unit[] = [
  { id: 'n4-yotei', levelId: 'n4', order: 5, title: 'Plano at Pangako', theme: 'Schedule, paghahanda, at pagsabi kung hindi makakapunta' },
  { id: 'n4-pagaaral', levelId: 'n4', order: 6, title: 'Pag-aaral at Pagsusulit', theme: 'Exam, grades, review, at diksyunaryo' },
  { id: 'n4-bahay', levelId: 'n4', order: 7, title: 'Bahay at Pagbabayad', theme: 'Upa, kuryente, kontrata, at paglipat ng bahay' },
];

const YT = 'n4-yotei';
const PA = 'n4-pagaaral';
const BH = 'n4-bahay';

export const n4Vocab2: VocabItem[] = [
  phrase(YT, 'yt-yakusoku', 'やくそく', 'yakusoku', ['promise / appointment'], '約束'),
  phrase(YT, 'yt-yotei', 'よてい', 'yotei', ['schedule / plan'], '予定'),
  phrase(YT, 'yt-junbi', 'じゅんび', 'junbi', ['preparation'], '準備'),
  phrase(YT, 'yt-chikoku', 'ちこく', 'chikoku', ['being late'], '遅刻'),
  phrase(YT, 'yt-keikaku', 'けいかく', 'keikaku', ['plan (a project or long-term plan)'], '計画'),
  phrase(YT, 'yt-kondo', 'こんど', 'kondo', ['next time / this time'], '今度'),
  phrase(YT, 'yt-konya', 'こんや', 'konya', ['tonight'], '今夜'),
  phrase(YT, 'yt-saikin', 'さいきん', 'saikin', ['recently / these days'], '最近'),
  phrase(YT, 'yt-betsuni', 'べつに', 'betsu ni', ['not particularly (with a negative)'], '別に'),
  phrase(YT, 'yt-tabun', 'たぶん', 'tabun', ['probably / maybe']),

  phrase(PA, 'st-shiken', 'しけん', 'shiken', ['exam / test'], '試験'),
  phrase(PA, 'st-shukudai', 'しゅくだい', 'shukudai', ['homework'], '宿題'),
  phrase(PA, 'st-seiseki', 'せいせき', 'seiseki', ['grades / academic results'], '成績'),
  phrase(PA, 'st-goukaku', 'ごうかく', 'goukaku', ['passing (an exam)'], '合格'),
  phrase(PA, 'st-fugoukaku', 'ふごうかく', 'fugoukaku', ['failing (an exam)'], '不合格'),
  phrase(PA, 'st-fukushuu', 'ふくしゅう', 'fukushuu', ['review (of lessons)'], '復習'),
  phrase(PA, 'st-yoshuu', 'よしゅう', 'yoshuu', ['preview / prepare the next lesson'], '予習'),
  phrase(PA, 'st-jisho', 'じしょ', 'jisho', ['dictionary'], '辞書'),
  phrase(PA, 'st-moushikomi', 'もうしこみ', 'moushikomi', ['application / registration'], '申し込み'),
  phrase(PA, 'st-ryuugaku', 'りゅうがく', 'ryuugaku', ['studying abroad'], '留学'),

  phrase(BH, 'bh-yachin', 'やちん', 'yachin', ['rent (monthly payment for a place)'], '家賃'),
  phrase(BH, 'bh-denkidai', 'でんきだい', 'denkidai', ['electricity bill'], '電気代'),
  phrase(BH, 'bh-keiyaku', 'けいやく', 'keiyaku', ['contract'], '契約'),
  phrase(BH, 'bh-hikkoshi', 'ひっこし', 'hikkoshi', ['moving house'], '引っ越し'),
  phrase(BH, 'bh-yuubinkyoku', 'ゆうびんきょく', 'yuubinkyoku', ['post office'], '郵便局'),
  phrase(BH, 'bh-fudousanya', 'ふどうさんや', 'fudousanya', ['real estate agency'], '不動産屋'),
  phrase(BH, 'bh-madoguchi', 'まどぐち', 'madoguchi', ['service counter / window'], '窓口'),
  phrase(BH, 'bh-shiharau', 'しはらいます', 'shiharaimasu', ['to pay (money)'], '支払います'),
  phrase(BH, 'bh-mondai', 'もんだい', 'mondai', ['problem / question'], '問題'),
  phrase(BH, 'bh-sumu', 'すみます', 'sumimasu', ['to live (in a place)'], '住みます'),
];

export const vocabTaglishN42: Record<string, string> = {
  'vocab-yt-yakusoku': 'Pangako, o usapang may oras at lugar. Sa 約束, ang 約 ay pangako at 束 ay pagtali.',
  'vocab-yt-yotei': 'Mga naka-iskedyul na gawain. Kapag may 予定, hindi ka pwede sa ibang bagay sa oras na iyon.',
  'vocab-yt-junbi': 'Paghahanda bago ang isang gawain. Sa 準備, ang 準 ay handa at 備 ay ilaan.',
  'vocab-yt-chikoku': 'Pagdating nang huli. Sa 遅刻, ang 遅 ay late at 刻 ay oras. Sabihing 遅刻してすみません.',
  'vocab-yt-keikaku': 'Plano na may hakbang, tulad ng trip o proyekto. Iba sa 予定, na mas simpleng iskedyul.',
  'vocab-yt-kondo': 'Sa susunod na pagkakataon, o ngayon. Sa 今度, ang 今 ay ngayon at 度 ay beses.',
  'vocab-yt-konya': 'Mamaya sa gabi o ngayong gabi. Sa 今夜, ang 夜 ay gabi.',
  'vocab-yt-saikin': 'Kamakailan lang, o nitong mga nakaraang araw. Sa 最近, ang 最 ay pinakamalapit.',
  'vocab-yt-betsuni': 'Kapag may negatibo sa kasunod: 別に ~ない ay "hindi naman" o "wala lang". Madalas sa sagot: 別に、なにもありません (wala naman).',
  'vocab-yt-tabun': 'Tingin ko, malamang. Ginagamit kapag hindi pa sigurado.',

  'vocab-st-shiken': 'Pagsusulit. Sa 試験, ang 試 ay subukan at 験 ay pagsusuri.',
  'vocab-st-shukudai': 'Takdang-aralin. Sa 宿題, ang 宿 ay tahanan at 題 ay paksa.',
  'vocab-st-seiseki': 'Marka sa pag-aaral. Sa 成績, ang 成 ay tagumpay at 績 ay resulta.',
  'vocab-st-goukaku': 'Pumasa sa exam o sa klase. Sa 合格, ang 合 ay tugma at 格 ay pamantayan.',
  'vocab-st-fugoukaku': 'Hindi pumasa. Sa 不合格, ang 不 ay hindi.',
  'vocab-st-fukushuu': 'Pag-ulit ng aralin. Sa 復習, ang 復 ay bumalik at 習 ay pag-aaral.',
  'vocab-st-yoshuu': 'Pag-aaral ng aralin bago ito ituro. Kabaligtaran ng 復習.',
  'vocab-st-jisho': 'Diksyunaryo. Sa 辞書, ang 辞 ay salita at 書 ay libro.',
  'vocab-st-moushikomi': 'Pag-aplay o pagpapalista. Sa 申し込み, makikita mo ito sa mga form at sign-up.',
  'vocab-st-ryuugaku': 'Pag-aaral sa ibang bansa. Sa 留学, ang 留 ay manatili at 学 ay pag-aaral.',

  'vocab-bh-yachin': 'Buwanang bayad sa inuupahang bahay o apartment. Sa 家賃, ang 家 ay bahay at 賃 ay upa.',
  'vocab-bh-denkidai': 'Bayad sa kuryente bawat buwan. Sa 電気代, ang 代 ay bayad.',
  'vocab-bh-keiyaku': 'Kasunduan na nakasulat at pinirmahan. Sa 契約, ang 契 ay kasunduan at 約 ay pangako.',
  'vocab-bh-hikkoshi': 'Paglipat sa ibang bahay. Sa 引っ越し, ang pandiwa ay 引っ越します.',
  'vocab-bh-yuubinkyoku': 'Post office. Sa 郵便局, ang 郵 ay sulat at 便 ay serbisyo.',
  'vocab-bh-fudousanya': 'Ahensya na tumutulong maghanap at magkontrata ng bahay. Sa 不動産屋, ang 不動産 ay real estate.',
  'vocab-bh-madoguchi': 'Counter sa opisina o bangko kung saan ka aasikasuhin. Sa 窓口, ang 窓 ay bintana at 口 ay bukana.',
  'vocab-bh-shiharau': 'Magbayad ng pera. Sa 支払う, ang 支 ay suporta at 払 ay bayad.',
  'vocab-bh-mondai': 'Problema, o tanong sa pagsusulit. Sa 問題, ang 問 ay magtanong at 題 ay paksa.',
  'vocab-bh-sumu': 'Tumira sa isang lugar. Ginagamit ito kapag sinasabi kung saan ka nakatira: 東京に住んでいます.',
};

const L = (kind: SectionKind, title: string, body: string): LessonSection => ({ kind, title, body });

export const n4Guides2: Record<string, LessonGuide> = {
  'n4-yotei': {
    intro: 'Makipag-usap tungkol sa mga plano. Kapag hindi ka makakapunta, kailangan mong sabihin ito nang magalang at may dahilan.',
    pronunciation: "Ang 'yotei' ay 'yoh-tay'. Ang 'yakusoku' ay 'yah-koo-soh-koo', na may maikling 'ku' sa dulo.",
    proTip: "Kapag hindi makakapunta, sabihing 'yotei ga atte ikemasen' at magmungkahi ng ibang oras: 'kondo wa dou desu ka?'.",
  },
  'n4-pagaaral': {
    intro: 'Mga salitang lumalabas sa paaralan at sa pag-aaral ng Japanese. Kapag may exam ka, kailangan mong malaman kung paano pag-usapan ito.',
    pronunciation: "Ang 'shiken' ay 'shee-ken'. Ang 'goukaku' ay 'goh-oo-kah-koo', na may mahabang 'oo' sa gitna.",
    proTip: "Itanong 'shiken wa itsu desu ka?' (kailan ang exam?) para malaman ang petsa. Mas maayos ito kaysa manghula.",
  },
  'n4-bahay': {
    intro: 'Kapag lilipat ka ng bahay sa Japan, may upa, kontrata, at bayarin. Itong mga salita ang kailangan mo sa opisina ng real estate at sa bangko.',
    pronunciation: "Ang 'hikkoshi' ay 'heek-koh-shee', at ang maliit na 'tsu' ay nagbibigay ng pause bago ang 'k'. Ang 'fudousanya' ay 'foo-doh-sahn-yah'.",
    proTip: "Itanong 'ikura desu ka?' (magkano?) at 'shiharai wa dou shimasu ka?' (paano ang bayad?) para malinaw ang bayarin.",
  },
};

export const n4Stories2: Record<string, Story> = {
  'n4-yotei': {
    title: 'Pagkakita sa Kaibigan',
    lines: [
      { japanese: 'あした、あそぶ やくそくを しましたね。', romaji: 'Ashita, asobu yakusoku o shimashita ne.', english: 'We made a promise to hang out tomorrow, right?', tl: 'Nag-usap tayo na magkikita bukas, di ba?' },
      { japanese: 'すみません、よていが あって いけません。', romaji: 'Sumimasen, yotei ga atte ikemasen.', english: "Sorry, I have plans, so I can't go.", tl: 'Pasensya na, may naka-iskedyul ako kaya hindi ako makakapunta.' },
      { japanese: 'そうですか。じゃ、こんどの しゅうまつは どうですか。', romaji: 'Sou desu ka. Ja, kondo no shuumatsu wa dou desu ka?', english: 'I see. How about next weekend, then?', tl: 'Ganoon ba. Paano kung sa susunod na weekend?' },
      { japanese: 'いいですね。じゃあ、じゅんびを して おきます。', romaji: 'Ii desu ne. Jaa, junbi o shite okimasu.', english: "Sounds good. I'll get things ready.", tl: 'Mabuti. Maghahanda na ako.' },
      { japanese: 'ちこくしないで くださいね。', romaji: 'Chikoku shinai de kudasai ne.', english: "Please don't be late, okay?", tl: 'Huwag kang ma-late, ha.' },
    ],
  },
  'n4-pagaaral': {
    title: 'Bago ang Exam',
    lines: [
      { japanese: 'あしたは しけんですね。べんきょうは できましたか。', romaji: 'Ashita wa shiken desu ne. Benkyou wa dekimashita ka?', english: 'The exam is tomorrow, right? Did you finish studying?', tl: 'Bukas na ang exam. Natapos mo na ba ang pag-aaral?' },
      { japanese: 'まだです。じしょで ことばを しらべて います。', romaji: 'Mada desu. Jisho de kotoba o shirabete imasu.', english: "Not yet. I'm looking up words in the dictionary.", tl: 'Hindi pa. Hinahanap ko ang mga salita sa diksyunaryo.' },
      { japanese: 'ふくしゅうは だいじですよ。', romaji: 'Fukushuu wa daiji desu yo.', english: 'Review is important, you know.', tl: 'Mahalaga ang review.' },
      { japanese: 'せいせきは どうでしたか。', romaji: 'Seiseki wa dou deshita ka?', english: 'How were your grades?', tl: 'Kumusta ang grades mo?' },
      { japanese: 'ごうかくしました!うれしいです。', romaji: 'Goukaku shimashita! Ureshii desu.', english: 'I passed! I am happy.', tl: 'Pumasa ako! Masaya ako.' },
    ],
  },
  'n4-bahay': {
    title: 'Paghahanap ng Bahay',
    lines: [
      { japanese: 'らいげつ、ひっこしを する つもりです。', romaji: 'Raigetsu, hikkoshi o suru tsumori desu.', english: 'Next month, I plan to move house.', tl: 'Sa susunod na buwan, plano kong lumipat ng bahay.' },
      { japanese: 'ふどうさんやで けいやくしましたか。', romaji: 'Fudousanya de keiyaku shimashita ka?', english: 'Did you sign the contract at the real estate agency?', tl: 'Pumirma ka na ba ng kontrata sa real estate?' },
      { japanese: 'はい。やちんは いくらですか。', romaji: 'Hai. Yachin wa ikura desu ka?', english: 'Yes. How much is the rent?', tl: 'Oo. Magkano ang upa?' },
      { japanese: 'つきに ろくまんえんです。でんきだいは べつです。', romaji: 'Tsuki ni rokuman en desu. Denkidai wa betsu desu.', english: 'It is 60,000 yen a month. The electricity bill is separate.', tl: 'Animnapung libong yen kada buwan. Hiwalay ang bayad sa kuryente.' },
      { japanese: 'おかねは まどぐちで しはらって ください。', romaji: 'Okane wa madoguchi de shiharatte kudasai.', english: 'Please pay the money at the counter.', tl: 'Bayaran mo ang pera sa counter.' },
    ],
  },
};

export const n4Sections2: Record<string, LessonSection[]> = {
  'n4-yotei': [
    L('explain', 'Paliwanag', "Ang 'yakusoku' ay pangako o itinakdang oras. Ang 'yotei' ay mga gawain sa iskedyul. Halimbawa: 'yotei ga arimasu' (may naka-iskedyul ako)."),
    L('tip', 'Tip & trick', "Sa pagtanggi ng imbitasyon, sabihing 'zannen desu ga' (sa kasamaang palad) at saka ang dahilan. Hindi kailangang maging mahaba."),
    L('remember', 'Tandaan natin', '遅刻 (chikoku): 遅 ay late, 刻 ay oras. Kapag nahuli ka, sabihing 遅れてすみません.'),
    L('local', 'Sabi ng mga lokal', 'Sa Japan, mahalaga ang pagdating sa oras, lalo na sa trabaho. Kapag mahuhuli ng kahit ilang minuto, karaniwang tinatawagan o ina-update ang kasama bago pa dumating.'),
  ],
  'n4-pagaaral': [
    L('explain', 'Paliwanag', "Ang 'fukushuu' ay pag-uulit ng aralin, at ang 'yoshuu' ay paghahanda bago ang klase. Pareho silang mahalaga sa pag-aaral."),
    L('tip', 'Tip & trick', "Magtanong ng 'shukudai wa nan desu ka?' (ano ang takdang-aralin?) para malinaw ang gagawin. Mas mabilis ito kaysa manghula."),
    L('remember', 'Tandaan natin', '合格 (goukaku): 合 ay tugma, 格 ay pamantayan. 不合格 ay kabaligtaran, na may 不 para sa hindi.'),
    L('local', 'Sabi ng mga lokal', 'Maraming Hapon ang gumagamit ng 辞書 at electronic dictionary sa pag-aaral. Sa maraming exam, bawal ang dictionary, kaya mahalaga ang kabisaduhin.'),
  ],
  'n4-bahay': [
    L('explain', 'Paliwanag', "Ang 'yachin' ay buwanang upa, at ang 'denkidai' ay bayad sa kuryente. Sa Japan, madalas na hiwalay ang bayad sa kuryente, tubig, at gas sa upa."),
    L('tip', 'Tip & trick', "Bago pumirma, itanong 'sono ta no hiyou wa?' (ano pa ang ibang gastos?). Maaaring may dagdag na bayad na hindi halata."),
    L('remember', 'Tandaan natin', '契約 (keiyaku): 契 ay kasunduan, 約 ay pangako. 引っ越し ay pagbabago ng tirahan.'),
    L('local', 'Sabi ng mga lokal', 'Madalas hinihingan ng guarantor o guarantee company ang nangungupahan, at may paunang bayad sa pagpasok. Basahin muna ang kontrata at itanong ang lahat ng hindi malinaw.'),
  ],
};
