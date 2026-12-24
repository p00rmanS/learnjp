import { useEffect, useState } from 'react';
import ConceptLessons from './ConceptLessons';
import N4Quiz from './N4Quiz';
import { loadJlptProgress, type JlptPhaseProgress } from '@/services/jlptPath';
import { conceptLessons } from '@/db/seeds/concepts';
import { n5Lessons, n4Lessons } from '@/db/seeds/grammarN5N4';
import { n3Lessons, n2Lessons, n1Lessons } from '@/db/seeds/grammarN3N1';
import type { ConceptLesson } from '@/db/seeds/concepts';

interface GrammarLevel {
  id: string;
  label: string;
  intro: string;
  lessons: ConceptLesson[];
}

// Ordered from zero knowledge up to N1. Each level keeps its own "read" progress.
const LEVELS: GrammarLevel[] = [
  {
    id: 'konsepto',
    label: 'Konsepto',
    intro: 'Para sa baguhan: paano tumunog ang Japanese, paano bumuo ng simpleng pangungusap, at ang mga salitang araw-araw.',
    lessons: conceptLessons,
  },
  {
    id: 'n5',
    label: 'N5',
    intro: 'Pundasyon ng grammar: です, は, の, at ang mga pattern na unang maririnig mo sa kalye at sa klase.',
    lessons: n5Lessons,
  },
  {
    id: 'n4',
    label: 'N4',
    intro: 'Mas maraming paraan para magsalita: ている, nai form, potential, at mga pattern ng "kung" at "kahit".',
    lessons: n4Lessons,
  },
  {
    id: 'n3',
    label: 'N3',
    intro: 'Mga pattern na ginagamit sa totoong usapan: pagpapahayag ng dahilan, damdamin, at pagbabago ng kalagayan.',
    lessons: n3Lessons,
  },
  {
    id: 'n2',
    label: 'N2',
    intro: 'Mas maayos at natural na pagsasalita: mga pattern ng opinyon, pagpapasya, at malalim na paliwanag.',
    lessons: n2Lessons,
  },
  {
    id: 'n1',
    label: 'N1',
    intro: 'Advanced na grammar para sa balita, akademya, at mahahabang talakayan. Basahin nang dahan-dahan at ulitin.',
    lessons: n1Lessons,
  },
];

function JlptPanel({ onOpenLevel, refreshKey }: { onOpenLevel: (levelId: string) => void; refreshKey: string }) {
  const [phases, setPhases] = useState<JlptPhaseProgress[] | null>(null);

  // Re-read progress whenever the active level changes, so marks made in a lesson show up here.
  useEffect(() => {
    const totals = Object.fromEntries(LEVELS.map((l) => [l.id, l.lessons.map((x) => x.id)]));
    loadJlptProgress(totals)
      .then(setPhases)
      .catch((error) => console.error('Failed to load JLPT progress:', error));
  }, [refreshKey]);

  const doneCount = phases?.filter((p) => p.done).length ?? 0;
  const currentId = phases?.find((p) => !p.done)?.id;

  return (
    <section className="surface space-y-6 p-5 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <p className="eyebrow">Landas papuntang JLPT</p>
          <h3 className="display mt-2 text-2xl sm:text-3xl">Mula zero hanggang N2</h3>
        </div>
        {phases && (
          <p className="text-sm tabular-nums text-ink-2">
            {doneCount} / {phases.length} yugto tapos
          </p>
        )}
      </div>
      <p className="max-w-2xl text-[15px] leading-relaxed text-ink-2">
        Sundin ang apat na yugto nang sunod-sunod. Bawat yugto ay natatapos kapag nabasa mo na ang lahat ng aralin ng
        grammar at natapos ang mga unit ng bokabularyo (sa N5 pa lang).
      </p>

      {!phases && <p className="text-ink-3">Nilo-load ang progreso…</p>}

      {phases && (
        <ol className="grid gap-3 sm:grid-cols-2">
          {phases.map((phase) => {
            const isCurrent = phase.id === currentId;
            return (
              <li key={phase.id}>
                <button
                  onClick={() => onOpenLevel(phase.grammarLevels[phase.grammarLevels.length - 1])}
                  className={`group block w-full rounded-md bg-paper-card p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:shadow-pop ${
                    isCurrent ? 'ring-2 ring-ai-600' : ''
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs tabular-nums text-ink-3">{phase.months}</span>
                    <span
                      className={`text-xs font-semibold ${
                        phase.done ? 'text-matcha-500' : isCurrent ? 'text-ai-600' : 'text-ink-3'
                      }`}
                    >
                      {phase.done ? '✓ Tapos' : isCurrent ? 'Ngayon' : 'Susunod'}
                    </span>
                  </div>
                  <span className="display mt-1 block text-xl group-hover:text-ai-600">{phase.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-2">{phase.goal}</span>
                  <span className="mt-4 block space-y-1 text-xs tabular-nums text-ink-3">
                    <span className="block">
                      Grammar: {phase.grammarRead} / {phase.grammarTotal} nabasa
                    </span>
                    {phase.vocabTotal > 0 && (
                      <span className="block">
                        Bokabularyo: {phase.vocabDone} / {phase.vocabTotal} unit
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

export default function GrammarHub() {
  const [activeId, setActiveId] = useState(LEVELS[0].id);
  const [quizOpen, setQuizOpen] = useState(false);
  const level = LEVELS.find((l) => l.id === activeId) ?? LEVELS[0];

  if (quizOpen) return <N4Quiz onExit={() => setQuizOpen(false)} />;

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="eyebrow">Gramatika</p>
        <h2 className="display mt-3 text-4xl sm:text-5xl">Mula sa simula hanggang N1</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
          Isa-isang aralin ang grammar. Bawat aralin ay may paliwanag, halimbawa, paano tandaan, pro tip, at maikling
          check.
        </p>
      </div>

      <JlptPanel onOpenLevel={setActiveId} refreshKey={activeId} />

      <div className="surface flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="eyebrow">Pagsasanay · N4</p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
            12 tanong: bokabularyo at grammar ng N4. Bawat sagot ay may paliwanag.
          </p>
        </div>
        <button onClick={() => setQuizOpen(true)} className="btn-ink shrink-0">
          Simulan ang quiz
        </button>
      </div>

      <div role="tablist" aria-label="Antas ng grammar" className="flex flex-wrap gap-2">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            role="tab"
            aria-selected={l.id === activeId}
            onClick={() => setActiveId(l.id)}
            className={`rounded-sm px-4 py-2 text-sm font-bold transition duration-200 ${
              l.id === activeId
                ? 'bg-ink text-paper-card'
                : 'bg-paper-card text-ink-2 shadow-soft hover:text-ink'
            }`}
          >
            {l.label} <span className="ml-1 tabular-nums opacity-70">{l.lessons.length}</span>
          </button>
        ))}
      </div>

      <ConceptLessons
        key={level.id}
        lessons={level.lessons}
        storageKey={`michi-grammar-read-${level.id}`}
        intro={level.intro}
        noun={level.label === 'Konsepto' ? 'Konsepto' : `Grammar ${level.label}`}
      />
    </div>
  );
}
