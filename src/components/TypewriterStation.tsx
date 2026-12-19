import React from 'react';

export type SheetTransitionPhase =
  | 'idle'
  | 'advance'
  | 'eject'
  | 'pause'
  | 'insert';

interface TypewriterStationProps {
  /** Current mechanical phase of the sheet inside the carriage. */
  phase: SheetTransitionPhase;
  /** True while characters are actively striking the paper. */
  isTyping?: boolean;
  /** Normalized 0..1 carriage horizontal position along the column scale. */
  carriageProgress?: number;
  /** Optional ref to the inner writing area. */
  writingAreaRef?: React.Ref<HTMLDivElement>;
  /** Key identifying the currently mounted sheet content. */
  sheetKey?: string;
  children: React.ReactNode;
}

const PHASE_CLASS: Record<SheetTransitionPhase, string> = {
  idle: 'sheet-phase-idle',
  advance: 'sheet-phase-advance',
  eject: 'sheet-phase-eject',
  pause: 'sheet-phase-pause',
  insert: 'sheet-phase-insert',
};

export const TypewriterStation: React.FC<TypewriterStationProps> = ({
  phase,
  isTyping = false,
  carriageProgress = 0,
  writingAreaRef,
  sheetKey,
  children,
}) => {
  // Carriage marker sits between 10% and 88% along the engraved bail bar scale
  const clamped = Math.max(0, Math.min(1, carriageProgress));
  const markerLeftPercent = 10 + clamped * 78;
  const isReturning = phase === 'pause' || phase === 'eject';

  return (
    <div className="w-full max-w-[920px] mx-auto flex flex-col items-center">
      {/* Stationary Typewriter Platen & Carriage Assembly */}
      <div
        aria-hidden="true"
        className="relative z-30 w-full flex items-center select-none pointer-events-none"
      >
        {/* Left knurled steel platen knob */}
        <div className="hidden sm:flex items-center shrink-0">
          <div className="typewriter-platen-knob w-4 h-9 rounded-l-[3px]" />
          <div className="w-2.5 h-3.5 bg-gradient-to-b from-[#66635B] via-[#3A3D3E] to-[#1D2022] border-y border-black/60" />
        </div>

        {/* Main stationary enamel housing & rubber platen roller */}
        <div className="relative flex-1 typewriter-chassis rounded-t-[4px] px-4 sm:px-8 pt-2.5 pb-2">
          {/* Upper platen roller groove */}
          <div className="relative h-3.5 rounded-[2px] typewriter-platen-roller flex items-center justify-center overflow-hidden">
            <div className="w-full h-px bg-white/10 -translate-y-0.5" />
          </div>

          {/* Paper-bail chrome bar, rubber pinch rollers & engraved scale */}
          <div className="relative mt-2 pt-1.5 pb-0.5">
            {/* Column ruler markings */}
            <div className="flex items-center justify-between px-4 sm:px-10 text-[9.5px] font-archival text-[#A69A7C]/75 tracking-[0.18em]">
              <span className="hidden md:inline">0</span>
              <span className="hidden md:inline">10</span>
              <span className="hidden md:inline">20</span>
              <span className="hidden md:inline">30</span>
              <span className="hidden md:inline">40</span>
              <span className="hidden md:inline">50</span>
              <span className="hidden md:inline">60</span>
              <span className="hidden md:inline">70</span>
              <span className="hidden md:inline">80</span>
              <span className="md:hidden w-full text-center tracking-[0.2em]">
                0 · · 10 · · 20 · · 30 · · 40 · · 50
              </span>
            </div>

            {/* Thin steel bail rod with two rubber pinch rollers */}
            <div className="relative mt-1 h-[3px] w-full typewriter-bail-bar rounded-full">
              {/* Left pinch roller */}
              <div className="absolute left-[11%] top-1/2 -translate-y-1/2 w-5 h-2.5 rounded-[2px] typewriter-pinch-roller" />
              {/* Right pinch roller */}
              <div className="absolute right-[11%] top-1/2 -translate-y-1/2 w-5 h-2.5 rounded-[2px] typewriter-pinch-roller" />
              {/* Moving carriage indicator tab */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all ease-out ${
                  isReturning ? 'duration-200' : 'duration-75'
                }`}
                style={{ left: `${isReturning ? 10 : markerLeftPercent}%` }}
              >
                <div
                  className={`w-2 h-3 border border-black/50 ${
                    isTyping ? 'bg-[#B1534D]' : 'bg-[#873F3B]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Recessed dark entry slot shadow beneath roller */}
          <div className="absolute inset-x-3 sm:inset-x-7 -bottom-[10px] h-[10px] typewriter-slot-shadow pointer-events-none" />
        </div>

        {/* Right knurled steel platen knob */}
        <div className="hidden sm:flex items-center shrink-0">
          <div className="w-2.5 h-3.5 bg-gradient-to-b from-[#66635B] via-[#3A3D3E] to-[#1D2022] border-y border-black/60" />
          <div className="typewriter-platen-knob w-4 h-9 rounded-r-[3px]" />
        </div>
      </div>

      {/* Clipped Sheet Carriage Track (stationary outer frame; only the paper moves) */}
      <div className="relative z-10 w-full max-w-[876px] px-2 sm:px-3 overflow-hidden pb-10">
        {/* Faint underlying blank sheets resting on the desk */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-3 left-4 right-1 bottom-7 typewriter-paper-stack-back -rotate-[0.6deg]"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute top-1.5 left-2 right-2.5 bottom-8 typewriter-paper-stack-mid rotate-[0.35deg]"
        />

        {/* Active Physical Sheet of Typewriter Paper — always holds the whole passage + choices together */}
        <div
          key={sheetKey}
          className={`relative z-10 w-full typewriter-paper-sheet text-[#34332E] flex flex-col min-h-[560px] ${PHASE_CLASS[phase]}`}
        >
          {/* Thin red left margin rule spanning entire sheet */}
          <div
            aria-hidden="true"
            className="typewriter-margin-rule left-7 sm:left-11 lg:left-14"
          />

          {/* Subtle top paper-slot shadow edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/15 to-transparent"
          />

          {/* Consistent inner writing area */}
          <div
            ref={writingAreaRef}
            className="relative flex-1 flex flex-col pl-11 pr-6 sm:pl-16 sm:pr-12 lg:pl-[76px] lg:pr-14 pt-6 sm:pt-8 pb-7 sm:pb-9"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
