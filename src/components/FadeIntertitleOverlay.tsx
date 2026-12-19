import React, { useCallback, useEffect, useRef, useState } from 'react';
import { IntertitleSequence } from '../data/cinematicTexts';

interface FadeIntertitleOverlayProps {
  sequence: IntertitleSequence;
  reducedMotion: boolean;
  onComplete: () => void;
}

type OverlayPhase = 'entering' | 'showing' | 'switching' | 'exiting';

const FADE_IN_BG_MS = 700;
const CHUNK_OUT_MS = 380;
const FADE_OUT_BG_MS = 650;

export const FadeIntertitleOverlay: React.FC<FadeIntertitleOverlayProps> = ({
  sequence,
  reducedMotion,
  onComplete,
}) => {
  const [phase, setPhase] = useState<OverlayPhase>(
    reducedMotion ? 'showing' : 'entering'
  );
  const [bgVisible, setBgVisible] = useState<boolean>(reducedMotion);
  const [textVisible, setTextVisible] = useState<boolean>(reducedMotion);
  const [chunkIndex, setChunkIndex] = useState<number>(0);

  const timerRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finishImmediately = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTimer();
    onComplete();
  }, [clearTimer, onComplete]);

  // Initial fade to black, then fade first chunk in
  useEffect(() => {
    if (reducedMotion) {
      setBgVisible(true);
      setTextVisible(true);
      setPhase('showing');
      return () => clearTimer();
    }

    const rafId = window.requestAnimationFrame(() => {
      setBgVisible(true);
    });

    timerRef.current = window.setTimeout(() => {
      setPhase('showing');
      setTextVisible(true);
    }, FADE_IN_BG_MS);

    return () => {
      window.cancelAnimationFrame(rafId);
      clearTimer();
    };
  }, [reducedMotion, clearTimer]);

  const isLastChunk = chunkIndex >= sequence.chunks.length - 1;

  const beginExit = useCallback(() => {
    if (completedRef.current || phase === 'exiting') return;
    clearTimer();
    if (reducedMotion) {
      finishImmediately();
      return;
    }
    setPhase('exiting');
    setTextVisible(false);
    setBgVisible(false);
    timerRef.current = window.setTimeout(() => {
      finishImmediately();
    }, FADE_OUT_BG_MS);
  }, [phase, reducedMotion, clearTimer, finishImmediately]);

  const handleAdvance = useCallback(() => {
    if (phase === 'exiting' || phase === 'switching') return;
    if (phase === 'entering') {
      clearTimer();
      setBgVisible(true);
      setPhase('showing');
      setTextVisible(true);
      return;
    }
    if (isLastChunk) {
      beginExit();
      return;
    }
    if (reducedMotion) {
      setChunkIndex((prev) => Math.min(prev + 1, sequence.chunks.length - 1));
      return;
    }
    clearTimer();
    setPhase('switching');
    setTextVisible(false);
    timerRef.current = window.setTimeout(() => {
      setChunkIndex((prev) => Math.min(prev + 1, sequence.chunks.length - 1));
      setPhase('showing');
      window.requestAnimationFrame(() => {
        setTextVisible(true);
      });
    }, CHUNK_OUT_MS);
  }, [
    phase,
    isLastChunk,
    reducedMotion,
    sequence.chunks.length,
    clearTimer,
    beginExit,
  ]);

  const handlePrevious = useCallback(() => {
    if (phase !== 'showing' || chunkIndex === 0) return;
    if (reducedMotion) {
      setChunkIndex((prev) => Math.max(0, prev - 1));
      return;
    }
    clearTimer();
    setPhase('switching');
    setTextVisible(false);
    timerRef.current = window.setTimeout(() => {
      setChunkIndex((prev) => Math.max(0, prev - 1));
      setPhase('showing');
      window.requestAnimationFrame(() => {
        setTextVisible(true);
      });
    }, CHUNK_OUT_MS);
  }, [phase, chunkIndex, reducedMotion, clearTimer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleAdvance();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevious();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        beginExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAdvance, handlePrevious, beginExit]);

  const currentChunk = sequence.chunks[chunkIndex] ?? '';
  const accentClass =
    sequence.tone === 'loss'
      ? 'text-[#B56560]'
      : sequence.tone === 'escape'
        ? 'text-[#9DB09F]'
        : 'text-[#A69A7C]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={sequence.label}
      onClick={handleAdvance}
      className={`fixed inset-0 z-[100] bg-black flex flex-col justify-between px-6 sm:px-12 py-8 sm:py-10 select-none cursor-pointer ${
        reducedMotion
          ? 'opacity-100'
          : `transition-opacity duration-700 ease-in-out ${
              bgVisible ? 'opacity-100' : 'opacity-0'
            }`
      }`}
    >
      {/* Top quiet label + skip */}
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between gap-4">
        <div
          className={`font-archival text-[11px] uppercase tracking-[0.22em] ${accentClass} ${
            reducedMotion
              ? 'opacity-90'
              : `transition-opacity duration-700 ${
                  phase === 'showing' ? 'opacity-90' : 'opacity-0'
                }`
          }`}
        >
          <span>{sequence.label}</span>
          {sequence.outcomeLabel && (
            <>
              <span className="mx-2 opacity-60">·</span>
              <span>{sequence.outcomeLabel}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            beginExit();
          }}
          className={`font-archival text-[11px] uppercase tracking-[0.18em] text-[#A69A7C]/70 hover:text-[#EAE6DB] transition-colors cursor-pointer px-2 py-1 ${
            phase === 'exiting' ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          Skip
        </button>
      </div>

      {/* Centered intertitle chunk */}
      <div className="w-full max-w-2xl mx-auto my-auto py-8 flex items-center justify-center min-h-[160px]">
        <p
          className={`font-display text-xl sm:text-2xl md:text-[28px] leading-[1.6] text-center text-[#EAE6DB] tracking-[0.01em] ${
            reducedMotion
              ? 'opacity-100 translate-y-0'
              : `transition-all duration-500 ease-out ${
                  textVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-2'
                }`
          }`}
        >
          {currentChunk}
        </p>
      </div>

      {/* Bottom progress & navigation */}
      <div
        className={`w-full max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 ${
          reducedMotion
            ? 'opacity-100'
            : `transition-opacity duration-500 ${
                phase === 'showing' ? 'opacity-100' : 'opacity-0'
              }`
        }`}
      >
        {/* Discrete chunk markers */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {sequence.chunks.map((_, idx) => (
              <span
                key={idx}
                className={`block h-[2px] transition-all duration-300 ${
                  idx === chunkIndex
                    ? 'w-6 bg-[#EAE6DB]'
                    : idx < chunkIndex
                      ? 'w-3 bg-[#A69A7C]/70'
                      : 'w-3 bg-[#3D484C]/80'
                }`}
              />
            ))}
          </div>
          <span className="font-archival text-[11px] text-[#A69A7C]/80 tabular-nums">
            {chunkIndex + 1} / {sequence.chunks.length}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {chunkIndex > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
              className="font-archival text-[11px] uppercase tracking-[0.16em] text-[#A69A7C]/80 hover:text-[#EAE6DB] transition-colors cursor-pointer px-2 py-1"
            >
              Previous
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleAdvance();
            }}
            className="font-archival text-[11px] uppercase tracking-[0.2em] text-[#EAE6DB] border border-[#A69A7C]/50 hover:border-[#EAE6DB] hover:bg-white/5 px-4 py-2 transition-colors cursor-pointer"
          >
            {isLastChunk ? sequence.finalActionLabel : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};
