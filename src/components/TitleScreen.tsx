import React, { useRef, useState } from 'react';
import { Upload, Volume2, VolumeX } from 'lucide-react';
import { UI_STRINGS } from '../data/registries';
import { parseAndValidateSaveImport } from '../engine/saveManager';
import {
  formatDisplayDate,
  formatDisplayTime,
  formatShortDate,
  getLocationName,
  localize,
} from '../engine/storyEngine';
import { GameState, Language, SaveSlotMetadata } from '../types/game';

interface TitleScreenProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  musicEnabled: boolean;
  onToggleMusic: (enabled: boolean) => void;
  autosave: { savedAt: string; state: GameState } | null;
  saveSlots: Array<SaveSlotMetadata | null>;
  onStartNewGame: (playerName: string) => void;
  onContinueAutosave: () => void;
  onLoadSlot: (slotId: string) => void;
  onStartPrototype: () => void;
  onImportSave?: (state: GameState) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  language,
  onChangeLanguage,
  musicEnabled,
  onToggleMusic,
  autosave,
  saveSlots,
  onStartNewGame,
  onContinueAutosave,
  onLoadSlot,
  onStartPrototype,
  onImportSave,
}) => {
  const [nameInput, setNameInput] = useState('Jakob');
  const [showLoadList, setShowLoadList] = useState(false);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [pendingImport, setPendingImport] = useState<{
    state: GameState;
    playerName: string;
    currentDate: string;
    dayNumber: number;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const populatedSlots = saveSlots.filter(
    (s): s is SaveSlotMetadata => s !== null
  );

  const hasSavedProgress = Boolean(autosave) || populatedSlots.length > 0;

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setImportError(null);
    try {
      const text = await file.text();
      const result = parseAndValidateSaveImport(text);
      if (result.ok === false) {
        setImportError(localize(result.error, language));
        return;
      }
      if (hasSavedProgress) {
        setPendingImport({
          state: result.state,
          playerName: result.metadata.playerName,
          currentDate: result.metadata.currentDate,
          dayNumber: result.metadata.dayNumber,
        });
      } else if (onImportSave) {
        onImportSave(result.state);
      }
    } catch {
      setImportError(
        language === 'de'
          ? 'Die ausgewählte Datei konnte nicht gelesen werden.'
          : 'Unable to read the selected save file.'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (autosave && !confirmOverwrite) {
      setConfirmOverwrite(true);
      return;
    }
    setConfirmOverwrite(false);
    onStartNewGame(nameInput.trim() || 'Jakob');
  };

  return (
    <div className="min-h-screen typewriter-desk text-[#D5D0C2] flex flex-col justify-between px-4 py-6 sm:px-8">
      {/* Top Language & Audio Bar */}
      <div className="max-w-3xl w-full mx-auto flex items-center justify-between gap-3 text-xs font-archival text-[#A69A7C]">
        <span>{localize(UI_STRINGS.subtitle, language)}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleMusic(!musicEnabled)}
            aria-label={localize(UI_STRINGS.music.muteToggle, language)}
            title={localize(UI_STRINGS.music.heading, language)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#3D484C] bg-[#20272B] text-[#A69A7C] hover:text-[#D5D0C2] hover:bg-[#3D484C]/50 transition-colors cursor-pointer"
          >
            {musicEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#A69A7C]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#873F3B]" />
            )}
            <span className="hidden sm:inline">
              {language === 'de' ? 'Musik' : 'Music'}
            </span>
          </button>

          <div className="flex items-center border border-[#3D484C] bg-[#20272B]">
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                language === 'en'
                  ? 'bg-[#D5D0C2] text-[#34332E] font-medium'
                  : 'text-[#A69A7C] hover:text-[#D5D0C2]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('de')}
              className={`px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                language === 'de'
                  ? 'bg-[#D5D0C2] text-[#34332E] font-medium'
                  : 'text-[#A69A7C] hover:text-[#D5D0C2]'
              }`}
            >
              Deutsch
            </button>
          </div>
        </div>
      </div>

      {/* Central Typewriter Paper Dossier Sheet */}
      <main className="max-w-3xl w-full mx-auto my-6 typewriter-paper-sheet text-[#34332E] overflow-hidden">
        {/* Top Typewriter Paper-Bail Scale Strip */}
        <div
          aria-hidden="true"
          className="h-6 bg-[#20272B] border-b border-[#3D484C] px-6 sm:px-14 flex items-center justify-between text-[10px] font-archival text-[#A69A7C]/75 select-none"
        >
          <span className="w-3 h-2 border border-[#A69A7C]/60 bg-[#3D484C]" />
          <span className="tracking-[0.22em] hidden sm:inline">
            0 · · 10 · · 20 · · 30 · · 40 · · 50 · · 60 · · 70
          </span>
          <span className="tracking-[0.18em] sm:hidden">
            0 · 10 · 20 · 30 · 40
          </span>
          <span className="w-3 h-2 border border-[#A69A7C]/60 bg-[#3D484C]" />
        </div>

        <div className="relative pl-10 pr-6 sm:pl-16 sm:pr-12 py-8 sm:py-11">
          <div aria-hidden="true" className="typewriter-margin-rule left-6 sm:left-11" />

          <div className="border-b border-[#3D484C]/35 pb-6 mb-7">
            <p className="font-archival text-xs tracking-widest uppercase text-[#777164] mb-3">
              {language === 'de'
                ? 'Historisches Textadventure · Berlin, August 1961'
                : 'Historical Text Adventure · Berlin, August 1961'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#34332E]">
              FLUCHT
            </h1>
          </div>

        <div className="space-y-4 font-typewriter text-[16px] leading-[1.72] text-[#34332E] mb-8">
          <p>
            {language === 'de'
              ? 'Am 13. August 1961 wurden die Sektorengrenzen Berlins über Nacht abgeriegelt. Vierzehn Tage später wachsen entlang der Straßen die ersten Ziegelmauern.'
              : 'On August 13, 1961, the sector borders of Berlin were sealed overnight. Fourteen days later, the first brick walls are rising along the streets.'}
          </p>
          <p>
            {language === 'de'
              ? 'Du bist zwanzig Jahre alt und lebst im Ostteil der Stadt. Deine Freundin Anna Müller fuhr kurz vor der Abriegelung nach West-Berlin, um einer Freundin beim Umzug zu helfen. Jetzt sitzt sie auf der anderen Seite fest.'
              : 'You are twenty years old, living in the eastern sector. Your girlfriend, Anna Müller, traveled to West Berlin shortly before the closure to help a friend move. Now she is stranded on the other side.'}
          </p>
        </div>

        {autosave && (
          <div className="mb-7 p-4 bg-[#A69A7C]/20 border border-[#3D484C]/40">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                  {language === 'de' ? 'Letzter Spielstand' : 'Saved Session'}
                </p>
                <p className="font-typewriter font-bold text-[#34332E] mt-0.5">
                  {autosave.state.playerName} ·{' '}
                  {formatDisplayDate(autosave.state.currentDate, language)}
                </p>
                <p className="font-archival text-xs text-[#777164] mt-0.5">
                  {formatDisplayTime(autosave.state.currentTime, language)} ·{' '}
                  {localize(getLocationName(autosave.state.locationId), language)}
                </p>
              </div>
              <button
                type="button"
                onClick={onContinueAutosave}
                className="px-5 py-2.5 bg-[#873F3B] text-[#D5D0C2] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
              >
                {localize(UI_STRINGS.continueGame, language)}
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="protagonist-name"
              className="block font-archival text-xs uppercase tracking-wider text-[#777164] mb-2"
            >
              {localize(UI_STRINGS.yourName, language)}
            </label>
            <input
              id="protagonist-name"
              type="text"
              maxLength={28}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={localize(UI_STRINGS.namePlaceholder, language)}
              className="w-full px-3.5 py-2.5 bg-[#D5D0C2] border border-[#3D484C]/60 font-typewriter text-[#34332E] text-base focus:outline-none focus:border-[#873F3B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#20272B] text-[#D5D0C2] text-sm font-medium hover:bg-[#3D484C] transition-colors cursor-pointer whitespace-nowrap"
            >
              {localize(UI_STRINGS.newGame, language)}
            </button>

            <button
              type="button"
              onClick={onStartPrototype}
              className="px-4 py-2.5 border border-[#3D484C] text-[#34332E] text-sm hover:bg-[#A69A7C]/30 transition-colors cursor-pointer whitespace-nowrap"
            >
              {localize(UI_STRINGS.prototype.launchLabel, language)}
            </button>

            {populatedSlots.length > 0 && (
              <button
                type="button"
                onClick={() => setShowLoadList((v) => !v)}
                className="px-4 py-2.5 border border-[#3D484C]/55 text-[#34332E] text-sm hover:bg-[#A69A7C]/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                {language === 'de'
                  ? `Speicherplätze (${populatedSlots.length})`
                  : `Saved Slots (${populatedSlots.length})`}
              </button>
            )}

            {onImportSave && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#3D484C]/55 text-[#34332E] text-sm hover:bg-[#A69A7C]/25 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Upload className="w-3.5 h-3.5 text-[#873F3B]" />
                  <span>
                    {language === 'de' ? 'Spielstand laden (.json)' : 'Import Save (.json)'}
                  </span>
                </button>
              </>
            )}
          </div>

          {importError && (
            <div className="p-3 bg-[#F3EAE5] border border-[#873F3B] text-xs text-[#873F3B]">
              {importError}
            </div>
          )}

          {pendingImport && onImportSave && (
            <div className="p-4 bg-[#A69A7C]/25 border border-[#873F3B] space-y-2.5">
              <p className="font-bold text-sm text-[#34332E]">
                {language === 'de'
                  ? 'Vorhandenen Spielstand durch Import überschreiben?'
                  : 'Overwrite existing progress with imported save?'}
              </p>
              <p className="text-xs leading-relaxed text-[#34332E]/90">
                {language === 'de'
                  ? `Datei enthält: ${pendingImport.playerName} · ${formatShortDate(pendingImport.currentDate, language)} · Tag ${pendingImport.dayNumber}. Der automatische Speicherstand wird dadurch ersetzt.`
                  : `Selected file: ${pendingImport.playerName} · ${formatShortDate(pendingImport.currentDate, language)} · Day ${pendingImport.dayNumber}. Importing will overwrite your current autosave.`}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const imported = pendingImport.state;
                    setPendingImport(null);
                    onImportSave(imported);
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#873F3B] text-[#D5D0C2] hover:opacity-90 cursor-pointer"
                >
                  {language === 'de'
                    ? 'Überschreiben & fortsetzen'
                    : 'Overwrite & Load Save'}
                </button>
                <button
                  type="button"
                  onClick={() => setPendingImport(null)}
                  className="px-3 py-2 text-xs border border-[#3D484C] text-[#34332E] hover:bg-[#A69A7C]/25 cursor-pointer"
                >
                  {localize(UI_STRINGS.saves.cancel, language)}
                </button>
              </div>
            </div>
          )}

          {confirmOverwrite && autosave && (
            <div className="p-4 bg-[#A69A7C]/25 border border-[#873F3B] space-y-2.5">
              <p className="font-bold text-sm text-[#34332E]">
                {localize(UI_STRINGS.saves.overwriteConfirmTitle, language)}
              </p>
              <p className="text-xs leading-relaxed text-[#34332E]/90">
                {localize(UI_STRINGS.saves.overwriteConfirmBody, language)}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmOverwrite(false);
                    onStartNewGame(nameInput.trim() || 'Jakob');
                  }}
                  className="px-4 py-2 text-xs font-medium bg-[#873F3B] text-[#D5D0C2] hover:opacity-90 cursor-pointer"
                >
                  {localize(UI_STRINGS.saves.confirmOverwrite, language)}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmOverwrite(false)}
                  className="px-3 py-2 text-xs border border-[#3D484C] text-[#34332E] hover:bg-[#A69A7C]/25 cursor-pointer"
                >
                  {localize(UI_STRINGS.saves.cancel, language)}
                </button>
              </div>
            </div>
          )}
        </form>

        {showLoadList && populatedSlots.length > 0 && (
          <div className="mt-5 pt-4 border-t border-[#3D484C]/35 space-y-2">
            {populatedSlots.map((slot) => (
              <div
                key={slot.slotId}
                className="flex items-center justify-between gap-3 py-2 px-3 bg-[#A69A7C]/20 border border-[#3D484C]/40"
              >
                <div className="text-sm font-typewriter">
                  <span className="font-archival text-xs text-[#777164] mr-2">
                    #{slot.slotId}
                  </span>
                  <span className="font-bold text-[#34332E]">
                    {slot.playerName}
                  </span>
                  <span className="text-[#777164] mx-2">·</span>
                  <span className="text-[#777164]">
                    {formatDisplayDate(slot.currentDate, language)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onLoadSlot(slot.slotId)}
                  className="px-3 py-1.5 text-xs font-medium bg-[#20272B] text-[#D5D0C2] hover:bg-[#3D484C] cursor-pointer"
                >
                  {localize(UI_STRINGS.saves.load, language)}
                </button>
              </div>
            ))}
          </div>
        )}
        </div>
      </main>

      <footer className="max-w-3xl w-full mx-auto text-center font-archival text-xs text-[#A69A7C]/80">
        {language === 'de'
          ? 'Fiktive Charaktere vor historischem Hintergrund · Spielstände werden lokal im Browser gesichert'
          : 'Fictional characters within historical events · Progress saved locally in your browser'}
      </footer>
    </div>
  );
};
