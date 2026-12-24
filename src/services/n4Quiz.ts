import { n4Vocab } from '@/db/seeds/lessons-n4';
import { n4Vocab2 } from '@/db/seeds/lessons-n4-2';

// N4 practice: vocabulary meaning questions drawn from the N4 units, plus grammar questions for the
// N4 patterns in the Gramatika tab. Each session picks a random mix and shuffles the answer order.

export interface QuizQuestion {
  id: string;
  kind: 'vocab' | 'grammar';
  prompt: string;
  sub?: string;
  options: string[];
  answer: string; // the correct option text
  explain: string;
}

interface GrammarItem {
  id: string;
  prompt: string;
  sub: string;
  options: string[];
  answer: string;
  explain: string;
}

// Each grammar question has exactly one correct option. Distractors are either wrong conjugations or
// the wrong pattern for the situation.
const GRAMMAR_BANK: GrammarItem[] = [
  {
    id: 'g-potential-yomu',
    prompt: 'かんじが ___。',
    sub: 'Nakakabasa ako ng kanji.',
    options: ['よめます', 'よみます', 'よまれます', 'よんでいます'],
    answer: 'よめます',
    explain: 'Ang potential ng よむ ay よめる, kaya よめます ang "kaya kong basahin". Ang bagay ay may が.',
  },
  {
    id: 'g-tabako-suwanai',
    prompt: 'ここで たばこを ___。',
    sub: 'Huwag manigarilyo dito.',
    options: ['すわないでください', 'すってください', 'すいないでください', 'すわります'],
    answer: 'すわないでください',
    explain: 'Ang 吸う (manigarilyo) ay nagiging すわない sa negatibo. Ang ないでください ay "pakiusap, huwag mo".',
  },
  {
    id: 'g-sushi-koto',
    prompt: 'すしを ___ ことが あります。',
    sub: 'Nakakain na ako ng sushi.',
    options: ['たべた', 'たべる', 'たべて', 'たべない'],
    answer: 'たべた',
    explain: 'Ang ta-form + ことが あります ay "nakagawa na ako kahit minsan". Hindi ginagamit ang て-form dito.',
  },
  {
    id: 'g-lunch-mashou',
    prompt: 'ひるごはんを ___。',
    sub: 'Mag-lunch tayo.',
    options: ['たべましょう', 'たべません', 'たべました', 'たべたい'],
    answer: 'たべましょう',
    explain: 'ましょう ay "tayo na". Ang ~たい ay "gusto ko", hindi "tayo na".',
  },
  {
    id: 'g-oyogu-koto',
    prompt: 'およぐ ___ が できます。',
    sub: 'Marunong akong lumangoy.',
    options: ['こと', 'の', 'よう', 'とき'],
    answer: 'こと',
    explain: 'Ang V-plain + ことが できます ay "kaya kong gawin ang ___". Ang "こと" ang nagpapalit ng pandiwa sa pangngalan.',
  },
  {
    id: 'g-jikan-tara',
    prompt: 'じかんが ___、てつだってください。',
    sub: 'Kung may oras ka, pakitulungan ako.',
    options: ['あったら', 'あります', 'あかった', 'ありません'],
    answer: 'あったら',
    explain: 'Ang ta-form + ら ay "kung / kapag". Ang "あります" ay simpleng pahayag, hindi kondisyon.',
  },
  {
    id: 'g-button-to',
    prompt: 'このボタンを おすと、ドアが ___。',
    sub: 'Kapag pinindot ang button, bumubukas ang pinto.',
    options: ['あきます', 'あけます', 'あけて', 'あけない'],
    answer: 'あきます',
    explain: 'Ang と ay para sa natural na resulta. Ang ドアが あきます (bumubukas ang pinto) ay walang taong gumagalaw, kaya ang intransitive na 開きます ang tama.',
  },
  {
    id: 'g-taberu-ha',
    prompt: 'ここで たべて ___。',
    sub: 'Bawal kumain dito.',
    options: ['は いけません', 'も いいです', 'ください', 'です'],
    answer: 'は いけません',
    explain: 'Ang 〜てはいけません ay "bawal". Ang 〜てもいいです ay "puwede".',
  },
  {
    id: 'g-suwatte-mo',
    prompt: 'ここに すわって ___？',
    sub: 'Puwede ba akong umupo dito?',
    options: ['もいいですか', 'はいけませんか', 'ますか', 'ください'],
    answer: 'もいいですか',
    explain: 'Ang 〜てもいいですか ay humihingi ng pahintulot. Ang はいけません ay pagbabawal, kaya mali ito sa tanong na ito.',
  },
  {
    id: 'g-imagohan-teiru',
    prompt: 'いま ごはんを ___。',
    sub: 'Kumakain ako ngayon.',
    options: ['たべています', 'たべます', 'たべました', 'たべたい'],
    answer: 'たべています',
    explain: 'Ang ~ています ay ginagawa ngayon. Ang たべます ay pangkalahatan, at ang たべました ay tapos na.',
  },
  {
    id: 'g-nomu-nai',
    prompt: 'のむ → ない-form: ___',
    sub: 'Ano ang ない-form ng のむ?',
    options: ['のまない', 'のみない', 'のんない', 'のむない'],
    answer: 'のまない',
    explain: 'Sa Group 1, palitan ang u ng a + ない: の-む → の-ま-ない.',
  },
];

// Meaning questions: show the Japanese, ask for the meaning.
function vocabQuestions(): QuizQuestion[] {
  const pool = [...n4Vocab, ...n4Vocab2].filter((v) => v.meanings.length > 0);
  return pool.map((item) => {
    const meaning = item.meanings[0];
    const distractors = shuffle(pool.filter((v) => v.meanings[0] !== meaning).map((v) => v.meanings[0]))
      .filter((m, i, arr) => arr.indexOf(m) === i)
      .slice(0, 3);
    return {
      id: `v-${item.id}`,
      kind: 'vocab',
      prompt: item.kanji ? `${item.kanji}` : item.kana,
      sub: `${item.kana} · ${item.romaji}`,
      options: shuffle([meaning, ...distractors]),
      answer: meaning,
      explain: `${item.kana} = ${meaning}.`,
    };
  });
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildN4Quiz(total = 12): QuizQuestion[] {
  const grammarCount = Math.floor(total / 2);
  const vocabCount = total - grammarCount;
  const grammar: QuizQuestion[] = shuffle(GRAMMAR_BANK)
    .slice(0, grammarCount)
    .map((g) => ({
      id: g.id,
      kind: 'grammar',
      prompt: g.prompt,
      sub: g.sub,
      options: shuffle(g.options),
      answer: g.answer,
      explain: g.explain,
    }));
  const vocab = shuffle(vocabQuestions()).slice(0, vocabCount);
  return shuffle([...grammar, ...vocab]);
}
