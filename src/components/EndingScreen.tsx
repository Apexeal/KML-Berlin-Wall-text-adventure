import React, { useCallback, useState } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import { getEndingById } from '../data/endings';
import { UI_STRINGS } from '../data/registries';
import {
  formatDisplayDate,
  getLocationName,
  localize,
} from '../engine/storyEngine';
import {
  EndingId,
  GameState,
  Language,
  TextSize,
  TextSpeed,
} from '../types/game';
import { DialogueBlock } from './DialogueBlock';
import { TypewriterPassage } from './TypewriterPassage';

interface EndingScreenProps {
  state: GameState;
  endingId: EndingId;
  language: Language;
  audioEnabled: boolean;
  textSpeed: TextSpeed;
  textSize: TextSize;
  reducedMotion: boolean;
  typewriterSound: boolean;
  onOpenFinalJournal: () => void;
  onStartNewGame: () => void;
  onReturnToTitle: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  state,
  endingId,
  language,
  audioEnabled,
  textSpeed,
  textSize,
  reducedMotion,
  typewriterSound,
  onOpenFinalJournal,
  onStartNewGame,
  onReturnToTitle,
}) => {
  const [confirmNew, setConfirmNew] = useState(false);
  const [typingComplete, setTypingComplete] = useState(reducedMotion);
  const ending = getEndingById(endingId);
  const localizedParagraphs = ending
    .paragraphs(state)
    .map((p) => localize(p, language, state));
  const voiceLines = ending.voiceLines(state);
  const outcomeLabel = localize(
    UI_STRINGS.ending.outcomes[ending.outcome],
    language
  );
  const dateDisplay = formatDisplayDate(state.currentDate, language);
  const locationText = localize(getLocationName(state.locationId), language, state);

  const handleTypingComplete = useCallback(() => {
    setTypingComplete(true);
  }, []);

  const outcomeTone =
    ending.outcome === 'caught' ? 'text-[#873F3B]' : 'text-[#758477]';

  return (
    <main className="flex-1 w-full typewriter-desk px-2 sm:px-6 pt-3 pb-8 flex flex-col">
      <div className="w-full max-w-5xl mx-auto flex-1 typewriter-paper-sheet text-[#34332E] flex flex-col">
        {/* Top Typewriter Paper-Bail Scale Strip */}
        <div
          aria-hidden="true"
          className="h-6 bg-[#20272B] border-b border-[#3D484C] px-6 sm:px-14 flex items-center justify-between text-[10px] font-archival text-[#A69A7C]/75 select-none shrink-0"
        >
          <span className="w-3 h-2 border border-[#A69A7C]/60 bg-[#3D484C]" />
          <span className="tracking-[0.26em] hidden md:inline">
            0 · · · · 10 · · · · 20 · · · · 30 · · · · 40 · · · · 50 · · · · 60 · · · · 70 · · · · 80
          </span>
          <span className="tracking-[0.18em] md:hidden">
            0 · · 10 · · 20 · · 30 · · 40 · · 50
          </span>
          <span className="w-3 h-2 border border-[#A69A7C]/60 bg-[#3D484C]" />
        </div>

        <div className="relative flex-1 pl-10 pr-6 sm:pl-16 sm:pr-12 lg:pl-20 lg:pr-16 py-8 sm:py-11">
          <div aria-hidden="true" className="typewriter-margin-rule left-6 sm:left-11 lg:left-14" />

          {/* Masthead */}
          <div className="border-b border-[#3D484C]/35 pb-5 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-2 font-archival text-xs text-[#777164]">
              <span>
                {localize(UI_STRINGS.ending.badgePrefix, language)} {ending.id} ·{' '}
                <span className={outcomeTone}>{outcomeLabel}</span>
              </span>
              <span>
                {dateDisplay} · {locationText}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-[36px] font-semibold text-[#34332E] mt-2">
              {localize(ending.title, language, state)}
            </h1>

            <p className="font-archival text-xs uppercase tracking-wider text-[#873F3B] mt-1.5">
              {localize(ending.subtitle, language, state)}
            </p>
          </div>

        {/* Typewriter Ending Prose */}
        <TypewriterPassage
          key={`ending:${ending.id}:${language}`}
          paragraphs={localizedParagraphs}
          passageKey={`ending:${ending.id}:${language}`}
          language={language}
          textSpeed={textSpeed}
          textSize={textSize}
          reducedMotion={reducedMotion}
          soundEnabled={typewriterSound}
          isComplete={typingComplete}
          onComplete={handleTypingComplete}
        />

        {/* Voice Recording Slots & Historical Context once passage completes */}
        {typingComplete && (
          <>
            {voiceLines.length > 0 && (
              <section
                aria-label={localize(UI_STRINGS.ending.voiceHeading, language)}
                className="mt-7 pt-5 border-t border-[#3D484C]/30 w-full"
              >
                <h2 className="font-archival text-xs uppercase tracking-wider text-[#777164] mb-2">
                  {localize(UI_STRINGS.ending.voiceHeading, language)}
                </h2>
                {voiceLines.map((line) => (
                  <DialogueBlock
                    key={line.id}
                    line={line}
                    language={language}
                    state={state}
                    audioEnabled={audioEnabled}
                  />
                ))}
              </section>
            )}

            {/* Historical Context */}
            <section className="mt-7 p-4 sm:p-5 bg-[#A69A7C]/20 border border-[#3D484C]/40 w-full">
              <h2 className="font-archival text-xs uppercase tracking-wider text-[#777164] mb-2">
                {localize(UI_STRINGS.ending.historicalHeading, language)}
              </h2>
              <p className="font-typewriter text-sm leading-relaxed text-[#34332E]">
                {localize(ending.historicalContext, language, state)}
              </p>
            </section>

            {/* Final Actions */}
            <section className="mt-8 pt-6 border-t border-[#3D484C]/35 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenFinalJournal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#20272B] text-[#D5D0C2] text-sm font-medium hover:bg-[#3D484C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{localize(UI_STRINGS.ending.viewFinalJournal, language)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmNew((v) => !v)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#873F3B] text-[#D5D0C2] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{localize(UI_STRINGS.ending.newStory, language)}</span>
                </button>

                <button
                  type="button"
                  onClick={onReturnToTitle}
                  className="px-4 py-2.5 border border-[#3D484C] text-[#34332E] text-sm hover:bg-[#A69A7C]/30 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {localize(UI_STRINGS.ending.returnTitle, language)}
                </button>
              </div>

              {confirmNew && (
                <div className="p-4 bg-[#A69A7C]/25 border border-[#873F3B] space-y-3 w-full">
                  <p className="text-sm text-[#34332E]">
                    {localize(UI_STRINGS.ending.confirmNewTitle, language)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmNew(false);
                        onStartNewGame();
                      }}
                      className="px-4 py-2 bg-[#873F3B] text-[#D5D0C2] text-xs font-medium hover:opacity-90 cursor-pointer"
                    >
                      {localize(UI_STRINGS.saves.confirmOverwrite, language)}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmNew(false)}
                      className="px-3 py-2 border border-[#3D484C] text-xs text-[#34332E] hover:bg-[#A69A7C]/25 cursor-pointer"
                    >
                      {localize(UI_STRINGS.saves.cancel, language)}
                    </button>
                  </div>
                </div>
              )}
            </section>
          </>
        )}
        </div>
      </div>
    </main>
  );
};
