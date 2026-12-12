import { db } from '@/db';

// The JLPT roadmap: four phases from zero to N2, built from the grammar tab and the N5 vocabulary units.
// Grammar progress comes from the "read" marks in the Gramatika tab; vocabulary progress from finished units.
// N4 to N2 vocabulary units are not written yet, so those phases are grammar-only for now.

export interface JlptPhase {
  id: string;
  title: string;
  goal: string;
  months: string;
  grammarLevels: string[]; // ids of the Gramatika levels that belong to this phase
  vocabLevel?: string; // unit levelId whose units must be finished, e.g. 'n5'
}

export const JLPT_PHASES: JlptPhase[] = [
  {
    id: 'p1',
    title: 'Pundasyon: N5',
    goal: 'Bumati, magtanong, magsabi ng oras at dami, at basahin ang kana nang walang tulong.',
    months: 'Buwan 1–3',
    grammarLevels: ['konsepto', 'n5'],
    vocabLevel: 'n5',
  },
  {
    id: 'p2',
    title: 'Pagsasalita: N4',
    goal: 'Ilarawan ang ginagawa, magsabi ng dahilan at plano, at humingi o magbigay ng pahintulot.',
    months: 'Buwan 4–6',
    grammarLevels: ['n4'],
  },
  {
    id: 'p3',
    title: 'Totoong usapan: N3',
    goal: 'Magpaliwanag ng damdamin, desisyon, at kondisyon. Ito ang antas na madalas hinihingi sa trabaho sa Japan.',
    months: 'Buwan 7–12',
    grammarLevels: ['n3'],
  },
  {
    id: 'p4',
    title: 'Mas malalim: N2',
    goal: 'Magbasa ng balita at sumulat ng pormal na email. Ang pinakamataas na antas na sakop ng app ngayon bago ang N1.',
    months: 'Buwan 13–18',
    grammarLevels: ['n2'],
  },
];

export interface JlptPhaseProgress extends JlptPhase {
  grammarRead: number;
  grammarTotal: number;
  vocabDone: number;
  vocabTotal: number;
  done: boolean;
}

export function readGrammarIds(levelId: string): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(`michi-grammar-read-${levelId}`) ?? '[]'));
  } catch {
    return new Set();
  }
}

export async function loadJlptProgress(grammarTotals: Record<string, string[]>): Promise<JlptPhaseProgress[]> {
  const units = await db.units.toArray();
  const completed = new Set((await db.unitProgress.toArray()).map((c) => c.unitId));

  return JLPT_PHASES.map((phase) => {
    let grammarRead = 0;
    let grammarTotal = 0;
    for (const levelId of phase.grammarLevels) {
      const ids = grammarTotals[levelId] ?? [];
      const read = readGrammarIds(levelId);
      grammarTotal += ids.length;
      grammarRead += ids.filter((id) => read.has(id)).length;
    }

    const vocabUnits = phase.vocabLevel ? units.filter((u) => u.levelId === phase.vocabLevel) : [];
    const vocabDone = vocabUnits.filter((u) => completed.has(u.id)).length;
    const vocabTotal = vocabUnits.length;

    const grammarDone = grammarTotal > 0 && grammarRead === grammarTotal;
    const vocabOk = vocabTotal === 0 || vocabDone === vocabTotal;
    return { ...phase, grammarRead, grammarTotal, vocabDone, vocabTotal, done: grammarDone && vocabOk };
  });
}
