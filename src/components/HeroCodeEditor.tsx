import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Code2, Cpu, Layers, Save, Sparkles } from 'lucide-react';

interface CodeToken {
  text: string;
  className: string;
}

interface CodeLine {
  indent?: boolean;
  tokens: CodeToken[];
}

const CODE_LINES: CodeLine[] = [
  {
    tokens: [
      { text: 'const', className: 'text-primary' },
      { text: ' dhrumil = {', className: 'text-on-surface' },
    ],
  },
  {
    indent: true,
    tokens: [
      { text: 'role: ', className: 'text-on-surface' },
      { text: '"Creative Developer"', className: 'text-on-primary-soft' },
      { text: ',', className: 'text-on-surface' },
    ],
  },
  {
    indent: true,
    tokens: [
      { text: 'craft: [', className: 'text-on-surface' },
      { text: '"Web"', className: 'text-on-primary-soft' },
      { text: ', ', className: 'text-on-surface' },
      { text: '"Software"', className: 'text-on-primary-soft' },
      { text: ', ', className: 'text-on-surface' },
      { text: '"AI"', className: 'text-on-primary-soft' },
      { text: '],', className: 'text-on-surface' },
    ],
  },
  {
    indent: true,
    tokens: [
      { text: 'mindset: ', className: 'text-on-surface' },
      { text: '"Build & Explore"', className: 'text-on-primary-soft' },
    ],
  },
  {
    tokens: [{ text: '};', className: 'text-on-surface' }],
  },
];

// Flat character lookup for computing natural typing cadence
const LINE_STRINGS = CODE_LINES.map((line) => line.tokens.map((t) => t.text).join(''));
const TOTAL_CHARS = LINE_STRINGS.reduce((sum, s) => sum + s.length, 0);

function getTypingDelay(prevChar: string, isLineEnd: boolean, charIndex: number): number {
  if (isLineEnd) return 240;
  if (prevChar === '{' || prevChar === '[') return 115;
  if (prevChar === ',' || prevChar === ':') return 105;
  if (prevChar === '"') return 68;
  if (prevChar === ' ') return 56;
  // Subtle deterministic human-like cadence variation
  const wobble = ((charIndex * 17) % 5) * 6;
  return 38 + wobble;
}

type EditorPhase =
  | 'idle'
  | 'typing'
  | 'pause-end'
  | 'pointer-enter'
  | 'pointer-move'
  | 'hover'
  | 'click'
  | 'saved'
  | 'resetting';

interface PointerPos {
  x: number;
  y: number;
}

export function HeroCodeEditor() {
  const cardRef = useRef<HTMLDivElement>(null);
  const codeBoxRef = useRef<HTMLDivElement>(null);
  const saveBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);
  const runIdRef = useRef(0);
  const manualSavedRef = useRef(false);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phase, setPhase] = useState<EditorPhase>('idle');
  const [charCount, setCharCount] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [manualSaved, setManualSaved] = useState(false);
  const [pointerPos, setPointerPos] = useState<PointerPos>({ x: 0, y: 0 });
  const [pointerVisible, setPointerVisible] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [showRipple, setShowRipple] = useState(false);

  const clearScheduled = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Detect prefers-reduced-motion live
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setPrefersReducedMotion(mq.matches);
      if (mq.matches) {
        clearScheduled();
        runIdRef.current += 1;
        setCharCount(TOTAL_CHARS);
        setPhase('saved');
        setPointerVisible(false);
        setShowRipple(false);
      }
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [clearScheduled]);

  const measurePositions = useCallback((): { start: PointerPos; target: PointerPos } | null => {
    const card = cardRef.current;
    const codeBox = codeBoxRef.current;
    const saveBtn = saveBtnRef.current;
    if (!card || !codeBox || !saveBtn) return null;

    const cardRect = card.getBoundingClientRect();
    const codeRect = codeBox.getBoundingClientRect();
    const btnRect = saveBtn.getBoundingClientRect();

    return {
      start: {
        x: Math.round(codeRect.right - cardRect.left - 34),
        y: Math.round(codeRect.bottom - cardRect.top - 26),
      },
      target: {
        x: Math.round(btnRect.left - cardRect.left + btnRect.width * 0.52),
        y: Math.round(btnRect.top - cardRect.top + btnRect.height * 0.58),
      },
    };
  }, []);

  // Main choreographed animation sequence
  useEffect(() => {
    if (prefersReducedMotion || isUserPaused) {
      clearScheduled();
      return;
    }

    const currentRun = ++runIdRef.current;
    let cancelled = false;

    const schedule = (fn: () => void, ms: number) => {
      clearScheduled();
      timerRef.current = window.setTimeout(() => {
        if (cancelled || runIdRef.current !== currentRun) return;
        fn();
      }, ms);
    };

    const runCycle = () => {
      manualSavedRef.current = false;
      setManualSaved(false);
      setShowRipple(false);
      setPointerVisible(false);
      setCharCount(0);
      setPhase('idle');

      // 0–0.85s: Caret blinks at start before typing begins
      schedule(() => {
        setPhase('typing');

        let typed = 0;
        let lineIdx = 0;
        let lineCharIdx = 0;

        const typeNextChar = () => {
          typed += 1;
          lineCharIdx += 1;
          const currentLineLen = LINE_STRINGS[lineIdx].length;
          const prevChar = LINE_STRINGS[lineIdx][lineCharIdx - 1] ?? '';
          const isLineEnd = lineCharIdx >= currentLineLen;

          if (isLineEnd && lineIdx < LINE_STRINGS.length - 1) {
            lineIdx += 1;
            lineCharIdx = 0;
          }

          setCharCount(typed);

          if (typed < TOTAL_CHARS) {
            schedule(typeNextChar, getTypingDelay(prevChar, isLineEnd, typed));
          } else {
            // 6–7s: Pause and blink caret at end of completed code
            setPhase('pause-end');
            schedule(() => {
              const positions = measurePositions();
              if (!positions) {
                schedule(runCycle, 1200);
                return;
              }

              // Appear subtly inside the code block
              setPointerPos(positions.start);
              setPointerVisible(true);
              setPhase('pointer-enter');

              // Glide smoothly to the Save button center
              schedule(() => {
                setPointerPos(positions.target);
                setPhase('pointer-move');

                // Brief natural pause hovering over Save
                schedule(() => {
                  setPhase('hover');

                  // Press & click feedback with subtle ripple
                  schedule(() => {
                    setPhase('click');
                    setRippleKey((k) => k + 1);
                    setShowRipple(true);

                    // Release into Saved state
                    schedule(() => {
                      setPhase('saved');

                      // Let pointer fade gently after saving so it stays calm
                      schedule(() => {
                        setPointerVisible(false);
                        setShowRipple(false);

                        // Hold completed Saved state briefly before smooth seamless reset
                        schedule(() => {
                          setPhase('resetting');
                          schedule(() => {
                            runCycle();
                          }, 380);
                        }, 2400);
                      }, 700);
                    }, 220);
                  }, 320);
                }, 860);
              }, 160);
            }, 950);
          }
        };

        typeNextChar();
      }, 850);
    };

    if (manualSavedRef.current) {
      schedule(() => {
        setPhase('resetting');
        schedule(runCycle, 380);
      }, 1600);
    } else {
      runCycle();
    }

    return () => {
      cancelled = true;
      clearScheduled();
    };
  }, [prefersReducedMotion, isUserPaused, clearScheduled, measurePositions]);

  // Compute rendered lines + exact active caret line based on charCount
  const renderedLines = useMemo(() => {
    let remaining = charCount;
    let activeLine = 0;

    const lines = CODE_LINES.map((line, lIdx) => {
      const lineLength = LINE_STRINGS[lIdx].length;
      if (remaining <= 0) {
        return { indent: line.indent, segments: [] as CodeToken[] };
      }

      const take = Math.min(remaining, lineLength);
      activeLine = lIdx;
      remaining -= take;

      let tokenRemaining = take;
      const segments: CodeToken[] = [];
      for (const token of line.tokens) {
        if (tokenRemaining <= 0) break;
        const sliceLen = Math.min(tokenRemaining, token.text.length);
        segments.push({
          text: token.text.slice(0, sliceLen),
          className: token.className,
        });
        tokenRemaining -= sliceLen;
      }

      return { indent: line.indent, segments };
    });

    if (charCount === 0) activeLine = 0;
    return { lines, activeLine };
  }, [charCount]);

  const handleManualSave = () => {
    clearScheduled();
    runIdRef.current += 1;
    setCharCount(TOTAL_CHARS);
    setPointerVisible(false);
    setShowRipple(false);
    manualSavedRef.current = true;
    setManualSaved(true);
    setPhase('saved');
    setIsUserPaused(true);
  };

  const handleSaveHoverStart = () => {
    if (prefersReducedMotion) return;
    setIsUserPaused(true);
    setPointerVisible(false);
    setShowRipple(false);
    setCharCount(TOTAL_CHARS);
    manualSavedRef.current = true;
    if (phase !== 'saved') {
      setPhase('pause-end');
    }
  };

  const handleSaveHoverEnd = () => {
    if (prefersReducedMotion) return;
    setIsUserPaused(false);
  };

  const isHoverState = phase === 'hover';
  const isClickState = phase === 'click';
  const isSavedState = phase === 'saved' || manualSaved;
  const isResetting = phase === 'resetting';
  const showCaret =
    !prefersReducedMotion &&
    !isResetting &&
    (phase === 'idle' || phase === 'typing' || phase === 'pause-end' || phase === 'pointer-enter' || phase === 'pointer-move');
  const caretShouldBlink = phase !== 'typing';

  const pointerTransitionClass =
    phase === 'pointer-move' || phase === 'hover'
      ? 'editor-pointer-move'
      : phase === 'click'
        ? 'editor-pointer-click'
        : phase === 'saved'
          ? 'editor-pointer-saved'
          : 'editor-pointer-enter';

  return (
    <div className="lg:col-span-5">
      <div
        ref={cardRef}
        className="relative rounded-lg border border-outline bg-surface-elevated p-5 shadow-sm arch-grid overflow-hidden"
      >
        {/* Top Window Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-outline pb-3 mb-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-outline-strong" aria-hidden="true" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
          </div>

          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-mono-sm text-on-surface truncate">
              developer.profile.ts
            </span>

            <button
              ref={saveBtnRef}
              type="button"
              onClick={handleManualSave}
              onMouseEnter={handleSaveHoverStart}
              onMouseLeave={handleSaveHoverEnd}
              onFocus={handleSaveHoverStart}
              onBlur={handleSaveHoverEnd}
              aria-label={isSavedState ? 'Code preview saved' : 'Save code snippet preview'}
              className={`inline-flex items-center gap-1 rounded border px-2 py-1 font-mono text-[11px] leading-none whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isSavedState
                  ? 'border-success/35 bg-success-soft text-success'
                  : isClickState
                    ? 'border-primary/60 bg-primary-soft text-primary scale-[0.93] shadow-inner'
                    : isHoverState
                      ? 'border-primary/45 bg-primary-soft/60 text-primary shadow-xs'
                      : 'border-outline bg-surface text-on-surface-muted hover:border-primary/45 hover:bg-primary-soft/50 hover:text-primary'
              }`}
            >
              {isSavedState ? (
                <>
                  <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Saved</span>
                </>
              ) : (
                <>
                  <Save className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Save</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Block Module (Fixed dimensions via invisible ghost layer) */}
        <div
          ref={codeBoxRef}
          className="relative rounded border border-outline bg-surface p-4 font-mono text-mono-sm text-on-surface overflow-x-auto"
        >
          {/* Accessible static code for screen readers */}
          <pre className="sr-only">{`const dhrumil = {\n  role: "Creative Developer",\n  craft: ["Web", "Software", "AI"],\n  mindset: "Build & Explore"\n};`}</pre>

          <div className="relative">
            {/* Invisible sizing blueprint prevents any layout shift while typing */}
            <div className="invisible select-none pointer-events-none space-y-1.5" aria-hidden="true">
              {CODE_LINES.map((line, lIdx) => (
                <div key={lIdx} className={line.indent ? 'pl-4 whitespace-pre' : 'whitespace-pre'}>
                  {line.tokens.map((token, tIdx) => (
                    <span key={tIdx}>{token.text}</span>
                  ))}
                  <span className="inline-block w-[3px]" />
                </div>
              ))}
            </div>

            {/* Live animated typed code overlay */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 space-y-1.5 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isResetting ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {renderedLines.lines.map((line, lIdx) => {
                const isCaretLine = showCaret && lIdx === renderedLines.activeLine;
                return (
                  <div
                    key={lIdx}
                    className={line.indent ? 'pl-4 whitespace-pre' : 'whitespace-pre'}
                  >
                    {line.segments.map((seg, sIdx) => (
                      <span key={sIdx} className={seg.className}>
                        {seg.text}
                      </span>
                    ))}
                    {isCaretLine && (
                      <span
                        className={`inline-block w-[1.5px] h-[1.08em] align-[-0.17em] ml-[1px] rounded-[1px] bg-primary ${
                          caretShouldBlink ? 'editor-caret-blink' : ''
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Subtle Saved confirmation caption tucked inside code box (zero layout shift) */}
          <span
            aria-hidden={!isSavedState}
            className={`pointer-events-none absolute bottom-2 right-3 inline-flex items-center gap-1 font-mono text-[10px] leading-none text-success transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isSavedState && !isResetting
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-1'
            }`}
          >
            <Check className="w-2.5 h-2.5" aria-hidden="true" />
            <span>Saved successfully</span>
          </span>
        </div>

        {/* Architecture Node Diagram */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="tag-motion rounded border border-outline bg-surface-elevated p-3 hover:border-primary/40 hover:bg-primary-soft/20">
            <div className="flex items-center gap-1.5 text-primary mb-1">
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono text-mono-sm tabular-nums">01</span>
            </div>
            <p className="font-label text-label-md text-on-surface">Web Systems</p>
          </div>
          <div className="tag-motion rounded border border-outline bg-surface-elevated p-3 hover:border-primary/40 hover:bg-primary-soft/20">
            <div className="flex items-center gap-1.5 text-primary mb-1">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono text-mono-sm tabular-nums">02</span>
            </div>
            <p className="font-label text-label-md text-on-surface">AI Agents</p>
          </div>
          <div className="tag-motion rounded border border-outline bg-surface-elevated p-3 hover:border-primary/40 hover:bg-primary-soft/20">
            <div className="flex items-center gap-1.5 text-primary mb-1">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono text-mono-sm tabular-nums">03</span>
            </div>
            <p className="font-label text-label-md text-on-surface">Product UX</p>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded bg-primary-soft px-3.5 py-2">
          <span className="font-mono text-mono-sm text-on-primary-soft">
            Developer | Builder | AI Explorer
          </span>
          <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
        </div>

        {/* Animated Click Ripple */}
        {showRipple && !prefersReducedMotion && (
          <span
            key={rippleKey}
            aria-hidden="true"
            style={{ left: pointerPos.x, top: pointerPos.y }}
            className="editor-click-ripple pointer-events-none absolute z-20 h-6 w-6 rounded-full border border-primary bg-primary/15"
          />
        )}

        {/* Animated Mouse Pointer (non-interactive overlay) */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${pointerPos.x}px, ${pointerPos.y}px, 0) scale(${
                isClickState ? 0.86 : 1
              })`,
            }}
            className={`pointer-events-none absolute top-0 left-0 z-30 origin-top-left will-change-transform ${pointerTransitionClass} ${
              pointerVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <svg
              width="18"
              height="20"
              viewBox="0 0 18 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_2px_4px_rgba(16,24,40,0.22)] -ml-[2px] -mt-[1px]"
            >
              <path
                d="M2.2 1.8L15.1 9.6L9.1 10.9L6.4 16.5L2.2 1.8Z"
                fill="#101828"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
