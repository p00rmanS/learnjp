import { useState } from 'react';
import { buildN4Quiz, type QuizQuestion } from '@/services/n4Quiz';

interface Props {
  onExit: () => void;
}

export default function N4Quiz({ onExit }: Props) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => buildN4Quiz());
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = questions[index];
  const total = questions.length;

  function restart() {
    setQuestions(buildN4Quiz());
    setIndex(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  function choose(option: string) {
    if (picked !== null || !current) return;
    setPicked(option);
    if (option === current.answer) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 >= total) {
      setDone(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  }

  if (done) {
    return (
      <div className="surface space-y-6 p-6 sm:p-8">
        <p className="eyebrow">Resulta · N4</p>
        <h3 className="display text-3xl sm:text-4xl">
          {score} / {total} tama
        </h3>
        <p className="text-[15px] leading-relaxed text-ink-2">
          {score === total
            ? 'Lahat tama. Subukan ang susunod na set para sa mas mahirap na tanong.'
            : score >= Math.ceil(total * 0.7)
              ? 'Malapit ka na sa N4 na antas. Balikan ang mga mali, tapos subukan ulit.'
              : 'Okay lang ito. Balikan ang mga aralin ng N4 at subukan ulit. Ang mga mali ang pinakamagandang aralan.'}
        </p>
        <div className="flex flex-wrap gap-3">
          <button onClick={restart} className="btn-ink">
            Bagong set
          </button>
          <button onClick={onExit} className="btn-quiet">
            Bumalik
          </button>
        </div>
      </div>
    );
  }

  if (!current) return null;

  const correct = picked !== null && picked === current.answer;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="eyebrow">Pagsasanay · N4</p>
        <span className="text-sm tabular-nums text-ink-3">
          {index + 1} / {total}
        </span>
      </div>

      <div className="surface p-6 sm:p-8">
        <p className="eyebrow mb-3">{current.kind === 'vocab' ? 'Ano ang ibig sabihin?' : 'Piliin ang tamang anyo'}</p>
        <p className="jp-text text-4xl sm:text-5xl">{current.prompt}</p>
        {current.sub && <p className="mt-3 text-sm text-ink-2">{current.sub}</p>}

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {current.options.map((option) => {
            const isAnswer = option === current.answer;
            const style =
              picked === null
                ? 'bg-paper-card border-ink-line hover:border-ink'
                : isAnswer
                  ? 'bg-paper-card border-matcha-500'
                  : option === picked
                    ? 'bg-paper-card border-ai-600'
                    : 'bg-paper-card border-ink-line opacity-50';
            return (
              <button
                key={option}
                disabled={picked !== null}
                onClick={() => choose(option)}
                className={`jp-text rounded-md border-2 px-4 py-3 text-left text-[15px] font-bold transition-colors ${style}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="mt-6 space-y-3">
            <p className={`text-sm font-bold ${correct ? 'text-matcha-500' : 'text-ai-600'}`}>
              {correct ? 'Tama!' : `Hindi tama. Ang tamang sagot: ${current.answer}`}
            </p>
            <p className="text-sm leading-relaxed text-ink-2">{current.explain}</p>
            <button onClick={next} className="btn-ink">
              {index + 1 >= total ? 'Tingnan ang resulta' : 'Susunod'}
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-sm text-ink-3">
        <button onClick={onExit} className="link-back">
          ← Bumalik sa Gramatika
        </button>
        <span className="tabular-nums">Tama: {score}</span>
      </div>
    </div>
  );
}
