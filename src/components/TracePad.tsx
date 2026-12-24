import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';

// Stroke practice: trace over a faint copy of the character with a mouse, trackpad, pen, or finger.
// The check compares where you drew with where the character is. It does not check stroke order.

const SIZE = 560; // internal resolution; the canvas scales to fit its container
const INK_WIDTH = 26;
const GUIDE_COLOR = '#d6d0c4';
const FONT = `${SIZE * 0.78}px "Zen Kaku Gothic New", "Hiragino Sans", sans-serif`;

type Point = [number, number];

interface Score {
  covered: number; // share of the character that you traced over
  stray: number; // share of your ink that landed outside the character
}

function drawCharacter(ctx: CanvasRenderingContext2D, character: string, color: string) {
  ctx.font = FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(character, SIZE / 2, SIZE / 2 + SIZE * 0.02);
}

function drawStrokes(ctx: CanvasRenderingContext2D, strokes: Point[][], color: string) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = INK_WIDTH;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const stroke of strokes) {
    if (stroke.length === 0) continue;
    ctx.beginPath();
    ctx.moveTo(stroke[0][0], stroke[0][1]);
    for (const [x, y] of stroke.slice(1)) ctx.lineTo(x, y);
    if (stroke.length === 1) ctx.lineTo(stroke[0][0] + 0.01, stroke[0][1]);
    ctx.stroke();
  }
}

export default function TracePad({ character }: { character: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<Point[][]>([]);
  const drawingRef = useRef(false);
  const [showGuide, setShowGuide] = useState(true);
  const [score, setScore] = useState<Score | null>(null);
  const [hasInk, setHasInk] = useState(false);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, SIZE, SIZE);
    if (showGuide) drawCharacter(ctx, character, GUIDE_COLOR);
    drawStrokes(ctx, strokesRef.current, '#151515');
  }, [character, showGuide]);

  useEffect(() => {
    redraw();
    // The Japanese font may load after the first paint, so draw again once fonts are ready.
    document.fonts?.ready.then(redraw);
  }, [redraw]);

  // Reset when the character changes.
  useEffect(() => {
    strokesRef.current = [];
    setScore(null);
    setHasInk(false);
  }, [character]);

  function toCanvasPoint(e: ReactPointerEvent<HTMLCanvasElement>): Point {
    const rect = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - rect.left) / rect.width) * SIZE, ((e.clientY - rect.top) / rect.height) * SIZE];
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    strokesRef.current = [...strokesRef.current, [toCanvasPoint(e)]];
    setScore(null);
    setHasInk(true);
    redraw();
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return;
    const strokes = strokesRef.current;
    const current = strokes[strokes.length - 1];
    current.push(toCanvasPoint(e));
    redraw();
  }

  function endStroke() {
    drawingRef.current = false;
  }

  function clearAll() {
    strokesRef.current = [];
    setScore(null);
    setHasInk(false);
    redraw();
  }

  // Compare the drawn ink with the character, using an offscreen canvas for each.
  function checkTrace() {
    const guide = document.createElement('canvas');
    guide.width = SIZE;
    guide.height = SIZE;
    const gctx = guide.getContext('2d');
    const ink = document.createElement('canvas');
    ink.width = SIZE;
    ink.height = SIZE;
    const ictx = ink.getContext('2d');
    if (!gctx || !ictx) return;

    drawCharacter(gctx, character, '#000');
    drawStrokes(ictx, strokesRef.current, '#000');

    const g = gctx.getImageData(0, 0, SIZE, SIZE).data;
    const i = ictx.getImageData(0, 0, SIZE, SIZE).data;

    // Stray: share of your ink pixels that fall outside the character.
    let inkTotal = 0;
    let stray = 0;
    for (let p = 3; p < g.length; p += 4) {
      if (i[p] > 0) {
        inkTotal++;
        if (g[p] === 0) stray++;
      }
    }

    // Covered: the character is split into cells. A cell counts as covered when your ink
    // is within about two cells of it, so a clean trace along the strokes scores high.
    const CELL = 14;
    const REACH = 2;
    const cells = SIZE / CELL;
    const sample = (data: Uint8ClampedArray, cx: number, cy: number) =>
      data[(cy * CELL + CELL / 2) * SIZE * 4 + (cx * CELL + CELL / 2) * 4 + 3] > 0;
    const inkCells: boolean[][] = [];
    for (let cy = 0; cy < cells; cy++) {
      inkCells.push([]);
      for (let cx = 0; cx < cells; cx++) inkCells[cy].push(sample(i, cx, cy));
    }
    let guideCells = 0;
    let coveredCells = 0;
    for (let cy = 0; cy < cells; cy++) {
      for (let cx = 0; cx < cells; cx++) {
        if (!sample(g, cx, cy)) continue;
        guideCells++;
        let near = false;
        for (let dy = -REACH; dy <= REACH && !near; dy++) {
          for (let dx = -REACH; dx <= REACH && !near; dx++) {
            const y = cy + dy;
            const x = cx + dx;
            if (y >= 0 && y < cells && x >= 0 && x < cells && inkCells[y][x]) near = true;
          }
        }
        if (near) coveredCells++;
      }
    }

    setScore({
      covered: guideCells === 0 ? 0 : coveredCells / guideCells,
      stray: inkTotal === 0 ? 0 : stray / inkTotal,
    });
  }

  return (
    <div className="space-y-4">
      <div className="mx-auto w-full max-w-[320px] select-none">
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          role="img"
          aria-label={`Pagsasanay na isulat ang ${character}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endStroke}
          onPointerCancel={endStroke}
          onPointerLeave={endStroke}
          className="aspect-square w-full touch-none rounded-md border border-ink-line bg-paper-card"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button onClick={() => setShowGuide((v) => !v)} className="btn-quiet">
          {showGuide ? 'Itago ang gabay' : 'Ipakita ang gabay'}
        </button>
        <button onClick={clearAll} className="btn-quiet" disabled={!hasInk}>
          Burahin
        </button>
        <button onClick={checkTrace} className="btn-ink" disabled={!hasInk}>
          Tingnan
        </button>
      </div>

      {score && (
        <p className="text-center text-sm leading-relaxed text-ink-2">
          Nasaklaw ng guhit mo ang <span className="font-bold text-ink">{Math.round(score.covered * 100)}%</span> ng
          karakter. Lumabas sa karakter ang <span className="font-bold text-ink">{Math.round(score.stray * 100)}%</span>{' '}
          ng guhit mo.
        </p>
      )}
      <p className="text-center text-xs text-ink-3">
        Gumamit ng mouse, trackpad, pen, o daliri. Hindi tinitingnan dito ang tamang pagkakasunod ng guhit (stroke order).
      </p>
    </div>
  );
}
