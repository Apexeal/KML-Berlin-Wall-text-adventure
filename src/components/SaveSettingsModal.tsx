import React, { useEffect, useRef, useState } from 'react';
import { Download, Upload, X } from 'lucide-react';
import { UI_STRINGS } from '../data/registries';
import {
  parseAndValidateSaveImport,
} from '../engine/saveManager';
import {
  formatShortDate,
  getLocationName,
  localize,
} from '../engine/storyEngine';
import {
  GameState,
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
  canExportSave?: boolean;
  hasExistingProgress?: boolean;
  onExportSave?: () => void;
  onImportSave?: (state: GameState) => void;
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
  canExportSave = false,
  hasExistingProgress = false,
  onExportSave,
  onImportSave,
}) => {
  const [notice, setNotice] = useState<string | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [pendingImport, setPendingImport] = useState<{
    state: GameState;
    playerName: string;
    currentDate: string;
    dayNumber: number;
  } | null>(null);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setNotice(null);
      setImportError(null);
      setPendingImport(null);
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

  const handleFileSelected = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setImportError(null);
    setNotice(null);
    try {
      const text = await file.text();
      const result = parseAndValidateSaveImport(text);
      if (result.ok === false) {
        setImportError(localize(result.error, language));
        return;
      }
      if (hasExistingProgress || canExportSave) {
        setPendingImport({
          state: result.state,
          playerName: result.metadata.playerName,
          currentDate: result.metadata.currentDate,
          dayNumber: result.metadata.dayNumber,
        });
      } else if (onImportSave) {
        onImportSave(result.state);
        onClose();
      }
    } catch {
      setImportError(
        language === 'de'
          ? 'Die ausgewählte Datei konnte nicht gelesen werden.'
          : 'Unable to read the selected save file.'
      );
    }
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

          {/* Portable Archive Backup (Export / Import JSON) */}
          <section className="pt-5 border-t border-[#3D484C]/30 space-y-3">
            <div>
              <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                {language === 'de'
                  ? 'Sicherungsdatei (JSON Export / Import)'
                  : 'Portable Archive File (Export / Import JSON)'}
              </h3>
              <p className="text-xs text-[#777164] mt-1">
                {language === 'de'
                  ? 'Lade deinen gesamten Spielstand als Datei herunter oder stelle eine vorhandene Sicherungsdatei wieder her.'
                  : 'Download your complete progress as a local file or restore a previously exported save archive.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {canExportSave && onExportSave && (
                <button
                  type="button"
                  onClick={() => {
                    onExportSave();
                    setNotice(
                      language === 'de'
                        ? 'Sicherungsdatei heruntergeladen.'
                        : 'Save file exported.'
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#20272B] text-[#D5D0C2] hover:bg-[#3D484C] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#A69A7C]" />
                  <span>
                    {language === 'de'
                      ? 'Spielstand exportieren (.json)'
                      : 'Export Save (.json)'}
                  </span>
                </button>
              )}

              {onImportSave && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileSelected}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#3D484C] text-[#34332E] hover:bg-[#A69A7C]/30 transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#873F3B]" />
                    <span>
                      {language === 'de'
                        ? 'Spielstand importieren (.json)'
                        : 'Import Save (.json)'}
                    </span>
                  </button>
                </>
              )}
            </div>

            {importError && (
              <div className="p-3 border border-[#873F3B] bg-[#F3EAE5] text-xs text-[#873F3B]">
                {importError}
              </div>
            )}

            {pendingImport && onImportSave && (
              <div className="p-3.5 bg-[#A69A7C]/25 border border-[#873F3B] space-y-2.5">
                <p className="font-bold text-xs text-[#34332E]">
                  {language === 'de'
                    ? 'Aktuellen Spielstand durch importierte Datei ersetzen?'
                    : 'Overwrite current progress with imported save file?'}
                </p>
                <p className="text-xs text-[#34332E]/90 leading-relaxed">
                  {language === 'de'
                    ? `Eingehender Spielstand: ${pendingImport.playerName} · ${formatShortDate(pendingImport.currentDate, language)} · Tag ${pendingImport.dayNumber}. Der laufende Spielstand und automatische Speicherstand werden ersetzt.`
                    : `Incoming archive: ${pendingImport.playerName} · ${formatShortDate(pendingImport.currentDate, language)} · Day ${pendingImport.dayNumber}. Your active session and autosave will be overwritten.`}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const imported = pendingImport.state;
                      setPendingImport(null);
                      onImportSave(imported);
                      onClose();
                    }}
                    className="px-3 py-1.5 text-xs font-medium bg-[#873F3B] text-[#D5D0C2] hover:opacity-90 cursor-pointer"
                  >
                    {language === 'de'
                      ? 'Überschreiben & laden'
                      : 'Overwrite & Load Save'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingImport(null)}
                    className="px-3 py-1.5 text-xs border border-[#3D484C] text-[#34332E] cursor-pointer"
                  >
                    {localize(UI_STRINGS.saves.cancel, language)}
                  </button>
                </div>
              </div>
            )}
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
