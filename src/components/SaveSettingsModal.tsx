import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { UI_STRINGS } from '../data/registries';
import {
  formatShortDate,
  getLocationName,
  localize,
} from '../engine/storyEngine';
import {
  Language,
  SaveSlotMetadata,
  TextSize,
  TextSpeed,
} from '../types/game';

interface SaveSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  audioEnabled: boolean;
  audioVolume: number;
  onToggleAudio: (enabled: boolean) => void;
  onChangeVolume: (vol: number) => void;
  musicEnabled: boolean;
  musicVolume: number;
  onToggleMusic: (enabled: boolean) => void;
  onChangeMusicVolume: (vol: number) => void;
  typewriterSound: boolean;
  onToggleTypewriterSound: (enabled: boolean) => void;
  textSpeed: TextSpeed;
  onChangeTextSpeed: (speed: TextSpeed) => void;
  textSize: TextSize;
  onChangeTextSize: (size: TextSize) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: (enabled: boolean) => void;
  saveSlots: Array<SaveSlotMetadata | null>;
  onSaveSlot: (slotId: string) => void;
  onLoadSlot: (slotId: string) => void;
  onDeleteSlot: (slotId: string) => void;
  onReturnToTitle: () => void;
  prototypeMode?: boolean;
  onTogglePrototypeMode?: () => void;
}

export const SaveSettingsModal: React.FC<SaveSettingsModalProps> = ({
  isOpen,
  onClose,
  language,
  onChangeLanguage,
  audioEnabled,
  audioVolume,
  onToggleAudio,
  onChangeVolume,
  musicEnabled,
  musicVolume,
  onToggleMusic,
  onChangeMusicVolume,
  typewriterSound,
  onToggleTypewriterSound,
  textSpeed,
  onChangeTextSpeed,
  textSize,
  onChangeTextSize,
  reducedMotion,
  onToggleReducedMotion,
  saveSlots,
  onSaveSlot,
  onLoadSlot,
  onDeleteSlot,
  onReturnToTitle,
  prototypeMode = false,
  onTogglePrototypeMode,
}) => {
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmRestart, setConfirmRestart] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setNotice(null);
      setConfirmRestart(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSave = (slotId: string) => {
    onSaveSlot(slotId);
    setNotice(localize(UI_STRINGS.saves.savedNotice, language));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20272B]/85 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={localize(UI_STRINGS.saves.title, language)}
    >
      <div className="bg-[#D5D0C2] text-[#34332E] border border-[#3D484C] shadow-[0_24px_60px_rgba(0,0,0,0.6)] w-full max-w-2xl max-h-[88vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#20272B] text-[#D5D0C2] border-b border-[#3D484C]">
          <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
            {localize(UI_STRINGS.saves.title, language)}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={localize(UI_STRINGS.saves.close, language)}
            className="p-2 text-[#A69A7C] hover:text-[#D5D0C2] hover:bg-[#3D484C]/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto paper-scroll p-6 space-y-6">
          {/* Typewriter & Display Controls */}
          <section className="space-y-4">
            <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
              {localize(UI_STRINGS.typewriter.heading, language)}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Typewriter Sound */}
              <div className="p-3.5 border border-[#3D484C]/35 bg-[#D5D0C2] flex items-center justify-between gap-3">
                <span className="text-sm text-[#34332E]">
                  {localize(UI_STRINGS.typewriter.sound, language)}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleTypewriterSound(!typewriterSound)}
                  className={`px-3 py-1 text-xs font-archival border cursor-pointer transition-colors whitespace-nowrap ${
                    typewriterSound
                      ? 'bg-[#20272B] text-[#D5D0C2] border-[#20272B]'
                      : 'bg-transparent text-[#777164] border-[#3D484C]/50 hover:text-[#34332E]'
                  }`}
                >
                  {typewriterSound
                    ? localize(UI_STRINGS.typewriter.on, language)
                    : localize(UI_STRINGS.typewriter.off, language)}
                </button>
              </div>

              {/* Reduced Animation */}
              <div className="p-3.5 border border-[#3D484C]/35 bg-[#D5D0C2] flex items-center justify-between gap-3">
                <span className="text-sm text-[#34332E]">
                  {localize(UI_STRINGS.typewriter.reducedMotion, language)}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleReducedMotion(!reducedMotion)}
                  className={`px-3 py-1 text-xs font-archival border cursor-pointer transition-colors whitespace-nowrap ${
                    reducedMotion
                      ? 'bg-[#873F3B] text-[#D5D0C2] border-[#873F3B]'
                      : 'bg-transparent text-[#777164] border-[#3D484C]/50 hover:text-[#34332E]'
                  }`}
                >
                  {reducedMotion
                    ? localize(UI_STRINGS.typewriter.on, language)
                    : localize(UI_STRINGS.typewriter.off, language)}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Text Speed */}
              <div className="p-3.5 border border-[#3D484C]/35 space-y-2">
                <span className="block font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                  {localize(UI_STRINGS.typewriter.speed, language)}
                </span>
                <div className="grid grid-cols-3 border border-[#3D484C]/45">
                  {(
                    [
                      ['slow', localize(UI_STRINGS.typewriter.speedSlow, language)],
                      ['normal', localize(UI_STRINGS.typewriter.speedNormal, language)],
                      ['fast', localize(UI_STRINGS.typewriter.speedFast, language)],
                    ] as Array<[TextSpeed, string]>
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onChangeTextSpeed(val)}
                      className={`py-1.5 text-xs font-archival cursor-pointer transition-colors ${
                        textSpeed === val
                          ? 'bg-[#20272B] text-[#D5D0C2] font-medium'
                          : 'text-[#34332E] hover:bg-[#A69A7C]/30'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Size */}
              <div className="p-3.5 border border-[#3D484C]/35 space-y-2">
                <span className="block font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                  {localize(UI_STRINGS.typewriter.size, language)}
                </span>
                <div className="grid grid-cols-3 border border-[#3D484C]/45">
                  {(
                    [
                      ['sm', localize(UI_STRINGS.typewriter.sizeSm, language)],
                      ['md', localize(UI_STRINGS.typewriter.sizeMd, language)],
                      ['lg', localize(UI_STRINGS.typewriter.sizeLg, language)],
                    ] as Array<[TextSize, string]>
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => onChangeTextSize(val)}
                      className={`py-1.5 text-xs font-archival cursor-pointer transition-colors ${
                        textSize === val
                          ? 'bg-[#20272B] text-[#D5D0C2] font-medium'
                          : 'text-[#34332E] hover:bg-[#A69A7C]/30'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Language */}
          <section className="pt-5 border-t border-[#3D484C]/30">
            <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164] mb-2.5">
              {localize(UI_STRINGS.saves.language, language)}
            </h3>
            <div className="inline-flex border border-[#3D484C]/50">
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`px-4 py-1.5 text-sm cursor-pointer transition-colors ${
                  language === 'en'
                    ? 'bg-[#20272B] text-[#D5D0C2] font-medium'
                    : 'text-[#34332E] hover:bg-[#A69A7C]/30'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('de')}
                className={`px-4 py-1.5 text-sm cursor-pointer transition-colors ${
                  language === 'de'
                    ? 'bg-[#20272B] text-[#D5D0C2] font-medium'
                    : 'text-[#34332E] hover:bg-[#A69A7C]/30'
                }`}
              >
                Deutsch
              </button>
            </div>
          </section>

          {/* Background Music */}
          <section className="pt-5 border-t border-[#3D484C]/30">
            <div className="flex items-center justify-between gap-4 mb-2.5">
              <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                {localize(UI_STRINGS.music.heading, language)}
              </h3>
              <button
                type="button"
                onClick={() => onToggleMusic(!musicEnabled)}
                className={`px-3 py-1 text-xs font-archival border cursor-pointer transition-colors ${
                  musicEnabled
                    ? 'bg-[#20272B] text-[#D5D0C2] border-[#20272B]'
                    : 'bg-transparent text-[#777164] border-[#3D484C]/50'
                }`}
              >
                {musicEnabled
                  ? language === 'de'
                    ? 'Aktiviert'
                    : 'Enabled'
                  : language === 'de'
                    ? 'Stumm'
                    : 'Muted'}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="music-volume"
                className="text-xs text-[#777164] font-archival w-20"
              >
                {language === 'de' ? 'Lautstärke' : 'Volume'}
              </label>
              <input
                id="music-volume"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={musicVolume}
                onChange={(e) => onChangeMusicVolume(Number(e.target.value))}
                className="flex-1 accent-[#873F3B]"
              />
              <span className="font-archival text-xs text-[#34332E] w-10 text-right">
                {Math.round(musicVolume * 100)}%
              </span>
            </div>
          </section>

          {/* Voice Recording Architecture */}
          <section className="pt-5 border-t border-[#3D484C]/30">
            <div className="flex items-center justify-between gap-4 mb-2.5">
              <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                {localize(UI_STRINGS.audio.enabled, language)}
              </h3>
              <button
                type="button"
                onClick={() => onToggleAudio(!audioEnabled)}
                className={`px-3 py-1 text-xs font-archival border cursor-pointer transition-colors ${
                  audioEnabled
                    ? 'bg-[#20272B] text-[#D5D0C2] border-[#20272B]'
                    : 'bg-transparent text-[#777164] border-[#3D484C]/50'
                }`}
              >
                {audioEnabled
                  ? language === 'de'
                    ? 'Aktiviert'
                    : 'Enabled'
                  : language === 'de'
                    ? 'Stumm'
                    : 'Muted'}
              </button>
            </div>

            <div className="flex items-center gap-3 mb-2">
              <label
                htmlFor="voice-volume"
                className="text-xs text-[#777164] font-archival w-20"
              >
                {language === 'de' ? 'Lautstärke' : 'Volume'}
              </label>
              <input
                id="voice-volume"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audioVolume}
                onChange={(e) => onChangeVolume(Number(e.target.value))}
                className="flex-1 accent-[#873F3B]"
              />
              <span className="font-archival text-xs text-[#34332E] w-10 text-right">
                {Math.round(audioVolume * 100)}%
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#777164]">
              {localize(UI_STRINGS.audio.architectureNote, language)}
            </p>
          </section>

          {/* Browser Save Slots */}
          <section className="pt-5 border-t border-[#3D484C]/30">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                {language === 'de' ? 'Spielstände im Browser' : 'Browser Save Slots'}
              </h3>
              {notice && (
                <span className="text-xs font-medium text-[#758477]">{notice}</span>
              )}
            </div>

            <div className="space-y-2.5">
              {saveSlots.map((slot, index) => {
                const slotId = String(index + 1);
                return (
                  <div
                    key={slotId}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3.5 border border-[#3D484C]/40 bg-[#A69A7C]/15"
                  >
                    <div>
                      <p className="font-archival text-xs text-[#777164]">
                        {localize(UI_STRINGS.saves.slot, language)} {slotId}
                      </p>
                      {slot ? (
                        <p className="text-sm text-[#34332E] mt-0.5">
                          <span className="font-medium">{slot.playerName}</span> ·{' '}
                          {formatShortDate(slot.currentDate, language)} ·{' '}
                          {localize(getLocationName(slot.locationId), language)}
                        </p>
                      ) : (
                        <p className="text-sm italic text-[#777164] mt-0.5">
                          {localize(UI_STRINGS.saves.emptySlot, language)}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!prototypeMode && (
                        <button
                          type="button"
                          onClick={() => handleSave(slotId)}
                          className="px-3 py-1.5 text-xs font-medium bg-[#20272B] text-[#D5D0C2] hover:bg-[#3D484C] cursor-pointer transition-colors"
                        >
                          {localize(UI_STRINGS.saves.saveHere, language)}
                        </button>
                      )}
                      {slot && (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              onLoadSlot(slotId);
                              onClose();
                            }}
                            className="px-3 py-1.5 text-xs font-medium border border-[#3D484C] text-[#34332E] hover:bg-[#A69A7C]/30 cursor-pointer transition-colors"
                          >
                            {localize(UI_STRINGS.saves.load, language)}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSlot(slotId)}
                            className="px-2.5 py-1.5 text-xs text-[#873F3B] hover:bg-[#873F3B]/15 cursor-pointer transition-colors"
                          >
                            {localize(UI_STRINGS.saves.delete, language)}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Prototype Switch & Return to Title */}
          <section className="pt-5 border-t border-[#3D484C]/30 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              {onTogglePrototypeMode && (
                <button
                  type="button"
                  onClick={() => {
                    onTogglePrototypeMode();
                    onClose();
                  }}
                  className="px-4 py-2 text-xs font-medium border border-[#3D484C] text-[#34332E] hover:bg-[#A69A7C]/30 cursor-pointer transition-colors"
                >
                  {prototypeMode
                    ? localize(UI_STRINGS.prototype.exitToStory, language)
                    : localize(UI_STRINGS.prototype.launchLabel, language)}
                </button>
              )}

              {!confirmRestart && (
                <button
                  type="button"
                  onClick={() => setConfirmRestart(true)}
                  className="px-4 py-2 text-xs font-medium border border-[#3D484C]/50 text-[#777164] hover:text-[#34332E] hover:bg-[#A69A7C]/25 cursor-pointer transition-colors"
                >
                  {localize(UI_STRINGS.saves.restart, language)}
                </button>
              )}
            </div>

            {confirmRestart && (
              <div className="flex flex-wrap items-center gap-3 p-3 bg-[#A69A7C]/25 border border-[#873F3B]">
                <span className="text-xs text-[#34332E]">
                  {language === 'de'
                    ? 'Zum Titelbildschirm zurückkehren? (Automatischer Spielstand bleibt erhalten.)'
                    : 'Return to the title screen? (Your autosave remains intact.)'}
                </span>
                <button
                  type="button"
                  onClick={onReturnToTitle}
                  className="px-3 py-1.5 text-xs font-medium bg-[#873F3B] text-[#D5D0C2] hover:opacity-90 cursor-pointer"
                >
                  {language === 'de' ? 'Bestätigen' : 'Confirm'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestart(false)}
                  className="px-3 py-1.5 text-xs border border-[#3D484C] text-[#34332E] cursor-pointer"
                >
                  {language === 'de' ? 'Abbrechen' : 'Cancel'}
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
