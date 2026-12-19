import React, { useCallback, useEffect, useRef, useState } from 'react';
import { soundtrackManager, typewriterAudio } from '../engine/soundtrackManager';
import { Language, TextSize, TextSpeed } from '../types/game';

interface TypewriterPassageProps {
  paragraphs: string[];
  passageKey: string;
  language: Language;
  textSpeed: TextSpeed;
  textSize: TextSize;
  reducedMotion: boolean;
  soundEnabled: boolean;
  isComplete: boolean;
  onComplete: () => void;
  onAdvanceAfterComplete?: () => void;
  onTypingProgress?: (ratio: number) => void;
  keyboardDisabled?: boolean;
}

interface TypewriterChoiceLineProps {
  text: string;
  choiceKey: string;
  language: Language;
  textSpeed: TextSpeed;
  textSize: TextSize;
  reducedMotion: boolean;
  soundEnabled: boolean;
  onComplete: () => void;
}

const BASE_DELAY_MS: Record<TextSpeed, number> = {
  slow: 36,
  normal: 19,
  fast: 8,
};

const SPEED_MULTIPLIER: Record<TextSpeed, number> = {
  slow: 1.45,
  normal: 1.0,
  fast: 0.45,
};

const TEXT_SIZE_CLASS: Record<TextSize, string> = {
  sm: 'text-[15.5px] leading-[1.72]',
  md: 'text-[17.5px] leading-[1.78]',
  lg: 'text-[19.5px] leading-[1.82]',
};

let sharedAudioCtx: AudioContext | null = null;

function playSubtleKeystroke(isSpace: boolean, isLineBreak: boolean): void {
  if (typeof window === 'undefined' || typewriterAudio.isFileReady()) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      return;
    }

    const now = sharedAudioCtx.currentTime;
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();

    osc.type = 'triangle';
    const baseFreq = isLineBreak ? 160 : isSpace ? 210 : 320 + Math.random() * 90;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.018);

    const peak = isSpace ? 0.012 : 0.022;
    gain.gain.setValueAtTime(peak, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);

    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.022);
  } catch {
    // Graceful silent fallback
  }
}

function resumeAudioOnInteraction(): void {
  soundtrackManager.unlock();
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
}

export const TypewriterPassage: React.FC<TypewriterPassageProps> = ({
  paragraphs,
  passageKey,
  language,
  textSpeed,
  textSize,
  reducedMotion,
  soundEnabled,
  isComplete,
  onComplete,
  onAdvanceAfterComplete,
  onTypingProgress,
  keyboardDisabled = false,
}) => {
  const [paraIdx, setParaIdx] = useState<number>(0);
  const [charIdx, setCharIdx] = useState<number>(0);
  const timerRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);
  const paragraphsRef = useRef<string[]>(paragraphs);
  const onCompleteRef = useRef<() => void>(onComplete);
  const onAdvanceRef = useRef<(() => void) | undefined>(onAdvanceAfterComplete);
  const onProgressRef = useRef<((ratio: number) => void) | undefined>(
    onTypingProgress
  );

  paragraphsRef.current = paragraphs;
  onCompleteRef.current = onComplete;
  onAdvanceRef.current = onAdvanceAfterComplete;
  onProgressRef.current = onTypingProgress;

  const clearScheduled = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finishImmediately = useCallback(() => {
    clearScheduled();
    typewriterAudio.stop(`passage:${passageKey}`);
    const list = paragraphsRef.current;
    const lastIdx = Math.max(0, list.length - 1);
    setParaIdx(lastIdx);
    setCharIdx(list[lastIdx]?.length ?? 0);
    if (!completedRef.current) {
      completedRef.current = true;
      onCompleteRef.current();
    }
  }, [clearScheduled, passageKey]);

  // Reset strictly when passageKey or reducedMotion changes (never on parent re-render)
  useEffect(() => {
    clearScheduled();
    const audioToken = `passage:${passageKey}`;
    const list = paragraphsRef.current;
    if (list.length === 0 || reducedMotion) {
      typewriterAudio.stop(audioToken);
      const lastIdx = Math.max(0, list.length - 1);
      setParaIdx(lastIdx);
      setCharIdx(list[lastIdx]?.length ?? 0);
      completedRef.current = true;
      onCompleteRef.current();
      return;
    }

    completedRef.current = false;
    setParaIdx(0);
    setCharIdx(0);

    return () => {
      typewriterAudio.stop(audioToken);
    };
  }, [passageKey, reducedMotion, clearScheduled]);

  // Schedule character-by-character typing & drive mechanical typewriter sound effect
  useEffect(() => {
    const audioToken = `passage:${passageKey}`;
    if (reducedMotion || isComplete || completedRef.current) {
      typewriterAudio.stop(audioToken);
      return;
    }
    const list = paragraphsRef.current;
    if (list.length === 0) {
      typewriterAudio.stop(audioToken);
      return;
    }

    const currentText = list[paraIdx] ?? '';
    if (charIdx >= currentText.length) {
      if (paraIdx < list.length - 1) {
        typewriterAudio.pauseForBreak(audioToken);
        onProgressRef.current?.(0);
        const paragraphPause = Math.round(330 * SPEED_MULTIPLIER[textSpeed]);
        timerRef.current = window.setTimeout(() => {
          if (soundEnabled) playSubtleKeystroke(false, true);
          setParaIdx((p) => p + 1);
          setCharIdx(0);
        }, paragraphPause);
      } else {
        typewriterAudio.stop(audioToken);
        onProgressRef.current?.(0);
        completedRef.current = true;
        onCompleteRef.current();
      }
      return clearScheduled;
    }

    // Approximate carriage column sweep (wraps cleanly every ~66 characters)
    onProgressRef.current?.((charIdx % 66) / 66);

    if (soundEnabled) {
      typewriterAudio.start(audioToken, textSpeed);
    } else {
      typewriterAudio.stop(audioToken);
    }

    const ch = currentText[charIdx];
    const nextCh = currentText[charIdx + 1] ?? '';
    const jitter = 0.78 + Math.random() * 0.44;
    let delay = BASE_DELAY_MS[textSpeed] * jitter;

    if (ch === '.' || ch === '!' || ch === '?') {
      if (!(ch === '.' && /\d/.test(nextCh))) {
        delay += 220 * SPEED_MULTIPLIER[textSpeed];
      }
    } else if (ch === ',' || ch === ';' || ch === ':' || ch === '—' || ch === '–') {
      delay += 105 * SPEED_MULTIPLIER[textSpeed];
    }

    timerRef.current = window.setTimeout(() => {
      if (soundEnabled && charIdx % 2 === 0) {
        playSubtleKeystroke(ch === ' ', false);
      }
      setCharIdx((c) => c + 1);
    }, Math.max(4, Math.round(delay)));

    return clearScheduled;
  }, [
    paraIdx,
    charIdx,
    passageKey,
    textSpeed,
    reducedMotion,
    soundEnabled,
    isComplete,
    clearScheduled,
  ]);

  // Space / Enter keyboard control to finish animation (or advance when done)
  useEffect(() => {
    if (keyboardDisabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLButtonElement
      ) {
        return;
      }
      if (e.code === 'Space' || e.key === 'Enter') {
        resumeAudioOnInteraction();
        if (!isComplete) {
          e.preventDefault();
          finishImmediately();
        } else if (e.key === 'Enter' && onAdvanceRef.current) {
          e.preventDefault();
          onAdvanceRef.current();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isComplete, finishImmediately, keyboardDisabled]);

  const sizeClass = TEXT_SIZE_CLASS[textSize];

  return (
    <div
      key={passageKey}
      onClick={() => {
        resumeAudioOnInteraction();
        if (!isComplete) {
          finishImmediately();
        }
      }}
      role="region"
      aria-live="polite"
      aria-label={language === 'de' ? 'Erzähltext' : 'Narrative Passage'}
      className={`passage-enter font-typewriter ${sizeClass} text-[#34332E] w-full space-y-5 ${
        !isComplete ? 'cursor-pointer select-text' : ''
      }`}
    >
      {paragraphs.map((fullParagraph, idx) => {
        if (!isComplete && idx > paraIdx) {
          return null;
        }
        const isCurrentlyTyping = !isComplete && idx === paraIdx;
        const visibleText =
          isComplete || idx < paraIdx
            ? fullParagraph
            : fullParagraph.slice(0, charIdx);

        return (
          <p key={idx} className="whitespace-pre-line">
            {visibleText}
            {isCurrentlyTyping && (
              <span className="typewriter-cursor" aria-hidden="true" />
            )}
          </p>
        );
      })}

      {!isComplete && (
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#777164]/25">
          <span className="font-archival text-[11px] text-[#777164]">
            {language === 'de'
              ? 'Klicken oder Leertaste / Eingabetaste drücken, um den Text abzuschließen'
              : 'Click passage or press Space / Enter to finish typing'}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              resumeAudioOnInteraction();
              finishImmediately();
            }}
            className="font-archival text-[11px] uppercase tracking-wider text-[#873F3B] hover:text-[#34332E] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            {language === 'de' ? 'Überspringen' : 'Finish Passage'}
          </button>
        </div>
      )}
    </div>
  );
};

export const TypewriterChoiceLine: React.FC<TypewriterChoiceLineProps> = ({
  text,
  choiceKey,
  language,
  textSpeed,
  textSize,
  reducedMotion,
  soundEnabled,
  onComplete,
}) => {
  const [charIdx, setCharIdx] = useState<number>(0);
  const timerRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);
  const textRef = useRef<string>(text);
  const onCompleteRef = useRef<() => void>(onComplete);

  textRef.current = text;
  onCompleteRef.current = onComplete;

  const clearScheduled = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const finishImmediately = useCallback(() => {
    clearScheduled();
    typewriterAudio.stop(`choice:${choiceKey}`);
    setCharIdx(textRef.current.length);
    if (!completedRef.current) {
      completedRef.current = true;
      onCompleteRef.current();
    }
  }, [clearScheduled, choiceKey]);

  // Reset strictly when choiceKey changes
  useEffect(() => {
    resumeAudioOnInteraction();
    clearScheduled();
    const audioToken = `choice:${choiceKey}`;
    if (reducedMotion || textRef.current.length === 0) {
      typewriterAudio.stop(audioToken);
      setCharIdx(textRef.current.length);
      completedRef.current = true;
      onCompleteRef.current();
      return;
    }
    completedRef.current = false;
    setCharIdx(0);

    return () => {
      typewriterAudio.stop(audioToken);
    };
  }, [choiceKey, reducedMotion, clearScheduled]);

  // Schedule character typing and final completion beat without self-cancelling
  useEffect(() => {
    const audioToken = `choice:${choiceKey}`;
    if (reducedMotion || completedRef.current) {
      typewriterAudio.stop(audioToken);
      return;
    }
    const target = textRef.current;

    if (charIdx >= target.length) {
      typewriterAudio.stop(audioToken);
      const beatMs = Math.round(220 * SPEED_MULTIPLIER[textSpeed]);
      timerRef.current = window.setTimeout(() => {
        if (!completedRef.current) {
          completedRef.current = true;
          onCompleteRef.current();
        }
      }, beatMs);
      return clearScheduled;
    }

    if (soundEnabled) {
      typewriterAudio.start(audioToken, textSpeed);
    } else {
      typewriterAudio.stop(audioToken);
    }

    const ch = target[charIdx];
    const jitter = 0.8 + Math.random() * 0.4;
    let delay = Math.max(6, BASE_DELAY_MS[textSpeed] * 0.85 * jitter);
    if (ch === '.' || ch === '!' || ch === '?') {
      delay += 120 * SPEED_MULTIPLIER[textSpeed];
    } else if (ch === ',' || ch === ';' || ch === '—') {
      delay += 60 * SPEED_MULTIPLIER[textSpeed];
    }

    timerRef.current = window.setTimeout(() => {
      if (soundEnabled && charIdx % 2 === 0) {
        playSubtleKeystroke(ch === ' ', false);
      }
      setCharIdx((c) => c + 1);
    }, Math.round(delay));

    return clearScheduled;
  }, [charIdx, choiceKey, textSpeed, reducedMotion, soundEnabled, clearScheduled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        resumeAudioOnInteraction();
        finishImmediately();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishImmediately]);

  const sizeClass = TEXT_SIZE_CLASS[textSize];

  return (
    <div
      key={choiceKey}
      onClick={() => {
        resumeAudioOnInteraction();
        finishImmediately();
      }}
      role="status"
      aria-live="polite"
      aria-label={language === 'de' ? 'Gewählte Entscheidung' : 'Selected decision'}
      className="mt-6 pt-5 border-t border-dashed border-[#3D484C]/40 w-full cursor-pointer"
    >
      <span className="block font-archival text-[10.5px] uppercase tracking-[0.18em] text-[#777164] mb-1.5">
        {language === 'de' ? 'Gewählt' : 'Recorded Decision'}
      </span>
      <p className={`font-typewriter ${sizeClass} font-bold text-[#873F3B]`}>
        <span className="mr-2" aria-hidden="true">
          &rsaquo;
        </span>
        <span>{text.slice(0, charIdx)}</span>
        <span className="typewriter-cursor" aria-hidden="true" />
      </p>
    </div>
  );
};
