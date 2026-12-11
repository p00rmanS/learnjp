import { db } from '@/db';
import { COURSES, MASTERY_STREAK } from '@/services/courses';

// A 12-week plan that takes a true beginner from zero to reading all hiragana and katakana.
// Pace: about 10 minutes a day, with a review week at the end.

export interface PathWeek {
  week: number;
  title: string;
  tip: string;
  unitIds: string[];
}

export const KANA_PATH: PathWeek[] = [
  {
    week: 1,
    title: 'あ行 at か行',
    tip: 'Simulan sa vowels: あ い う え お. Bigkasin nang malakas bawat letra.',
    unitIds: ['stage0-u1'],
  },
  {
    week: 2,
    title: 'さ行 at た行',
    tip: 'Kapag nakakabasa ka na ng isang row, subukang basahin ang mga letra nang hindi tumitingin sa romaji.',
    unitIds: ['stage0-u2'],
  },
  {
    week: 3,
    title: 'な行 at は行',
    tip: 'Ang は ay binabasang "wa" kapag particle, pero "ha" sa ibang salita. Tandaan ito.',
    unitIds: ['stage0-u3'],
  },
  {
    week: 4,
    title: 'ま行, や行, ら行, わ行',
    tip: 'Ito ang huling pangunahing row. Pagkatapos nito, kaya mo nang basahin ang buong hiragana nang walang dakuten.',
    unitIds: ['stage0-u4'],
  },
  {
    week: 5,
    title: 'Dakuten: が, ざ',
    tip: 'Ang dakuten (゛) ay nagpapalambot ng tunog. か → が, さ → ざ.',
    unitIds: ['stage0-u5'],
  },
  {
    week: 6,
    title: 'Dakuten: だ, ば, ぱ',
    tip: 'Ang handakuten (゜) sa ぱ ay ginagamit sa mga hiram na salita tulad ng パン (tinapay).',
    unitIds: ['stage0-u6'],
  },
  {
    week: 7,
    title: 'Hiragana yoon (kya, sha, cha...)',
    tip: 'Ang maliit na ゃ ゅ ょ ay isinasama sa letrang i-row. Basahin ang dalawang letra bilang iisang tunog.',
    unitIds: ['stage0-u13', 'stage0-u14', 'stage0-u15'],
  },
  {
    week: 8,
    title: 'Katakana: ア行, カ行, サ行, タ行',
    tip: 'Katakana ang ginagamit sa mga banyagang salita. Pagsamahin ang magkakahawig na letra tulad ng シ/ツ/ソ.',
    unitIds: ['stage0-u7', 'stage0-u8'],
  },
  {
    week: 9,
    title: 'Katakana: ナ行, ハ行, マ行, ヤ行, ラ行, ワ行',
    tip: 'Mag-drill ng maikling batch. Ang ヌ at メ ay madalas malito, kaya tingnan silang magkatabi.',
    unitIds: ['stage0-u9', 'stage0-u10'],
  },
  {
    week: 10,
    title: 'Katakana dakuten at handakuten',
    tip: 'Pareho ang dakuten sa hiragana. Kapag nakita mo ang ゛ o ゜, sundan ng tunog ng base letra.',
    unitIds: ['stage0-u11', 'stage0-u12'],
  },
  {
    week: 11,
    title: 'Katakana yoon',
    tip: 'Ang maliit na ャ ュ ョ ay nasa kanang ibaba ng letra: キャ (kya), ショ (sho).',
    unitIds: ['stage0-u16', 'stage0-u17', 'stage0-u18'],
  },
  {
    week: 12,
    title: 'Balik-aral: buong kana',
    tip: 'Lahat ng unit ay muling babalikan. Kung may hindi pa natatandaan, bumalik sa unit nito at mag-drill ulit.',
    unitIds: [
      'stage0-u1',
      'stage0-u2',
      'stage0-u3',
      'stage0-u4',
      'stage0-u5',
      'stage0-u6',
      'stage0-u7',
      'stage0-u8',
      'stage0-u9',
      'stage0-u10',
      'stage0-u11',
      'stage0-u12',
      'stage0-u13',
      'stage0-u14',
      'stage0-u15',
      'stage0-u16',
      'stage0-u17',
      'stage0-u18',
    ],
  },
];

export function courseIdForUnit(unitId: string): 'hiragana' | 'katakana' {
  const course = COURSES.find((c) => c.unitIds.includes(unitId));
  return course?.id === 'katakana' ? 'katakana' : 'hiragana';
}

export interface PathWeekProgress extends PathWeek {
  total: number;
  mastered: number;
  done: boolean;
  unitTitles: Record<string, string>;
}

export async function loadKanaPath(): Promise<PathWeekProgress[]> {
  const allUnitIds = [...new Set(KANA_PATH.flatMap((w) => w.unitIds))];
  const [items, units] = await Promise.all([
    db.items.where('unitId').anyOf(allUnitIds).toArray(),
    db.units.bulkGet(allUnitIds),
  ]);
  const unitTitles = Object.fromEntries(
    units.filter((u): u is NonNullable<typeof u> => Boolean(u)).map((u) => [u.id, u.title]),
  );
  const masteryRows = await db.mastery.bulkGet(items.map((i) => i.id));
  const streakById = new Map(
    masteryRows.filter((m): m is NonNullable<typeof m> => Boolean(m)).map((m) => [m.itemId, m.streak]),
  );

  // Same script filter as the courses: hiragana units skip katakana ids, katakana units keep them.
  const countable = (unitId: string, itemId: string) =>
    courseIdForUnit(unitId) === 'katakana' ? itemId.endsWith('-katakana') : !itemId.endsWith('-katakana');

  return KANA_PATH.map((week) => {
    const weekItems = items.filter((i) => week.unitIds.includes(i.unitId) && countable(i.unitId, i.id));
    const mastered = weekItems.filter((i) => (streakById.get(i.id) ?? 0) >= MASTERY_STREAK).length;
    const total = weekItems.length;
    return { ...week, total, mastered, done: total > 0 && mastered === total, unitTitles };
  });
}
