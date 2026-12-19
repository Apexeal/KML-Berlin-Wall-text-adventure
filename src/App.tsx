import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FolderOpen, Settings, Volume2, VolumeX } from 'lucide-react';
import {
  ArchiveWorkspacePanel,
  WorkspaceSection,
} from './components/ArchiveWorkspacePanel';
import { DialogueBlock } from './components/DialogueBlock';
import { DossierModal, DossierTab } from './components/DossierModal';
import { EndingScreen } from './components/EndingScreen';
import { SaveSettingsModal } from './components/SaveSettingsModal';
import { TitleScreen } from './components/TitleScreen';
import {
  TypewriterChoiceLine,
  TypewriterPassage,
} from './components/TypewriterPassage';
import { PROTOTYPE_METADATA, PROTOTYPE_NODES } from './data/prototypeScene';
import {
  ESCAPE_ROUTES,
  TIME_PERIOD_LABELS,
  UI_STRINGS,
} from './data/registries';
import { STORY_NODES } from './data/storyNodes';
import { voiceAudioManager } from './engine/audioManager';
import {
  resolveMusicMood,
  soundtrackManager,
  typewriterAudio,
} from './engine/soundtrackManager';
import {
  deleteSlot,
  exportSaveToJson,
  hasAnySavedProgress,
  listSaveSlots,
  loadAutosave,
  loadFromSlot,
  loadSettings,
  saveAutosave,
  saveSettings,
  saveToSlot,
  syncSaveStorageFromIndexedDB,
} from './engine/saveManager';
import {
  advanceStoryNode,
  createInitialState,
  formatDisplayDate,
  formatDisplayTime,
  formatShortDate,
  formatWeekday,
  getLocationName,
  getVisibleChoices,
  localize,
  resolveNodeDialogue,
  resolveNodeParagraphs,
} from './engine/storyEngine';
import {
  GameState,
  HistoryEntry,
  Language,
  LocalizedText,
  SaveSlotMetadata,
  StoryChoice,
  TextSize,
  TextSpeed,
} from './types/game';

function resolveChapterLabel(state: GameState, language: Language): string {
  if (state.endingCompleted && state.endingId) {
    return language === 'de'
      ? `Abschluss · ${state.endingId}`
      : `Closing Record · ${state.endingId}`;
  }
  if (state.activeCampaign) {
    return localize(ESCAPE_ROUTES[state.activeCampaign], language);
  }
  if (state.turningPointReached) {
    return language === 'de'
      ? 'Abschnitt II · Der Wendepunkt'
      : 'Section II · The Turning Point';
  }
  return language === 'de'
    ? 'Abschnitt I · Alltag im geteilten Berlin'
    : 'Section I · Divided Berlin';
}

export default function App() {
  const initialSettings = useMemo(() => loadSettings(), []);
  const [language, setLanguage] = useState<Language>(initialSettings.language);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(
    initialSettings.audioEnabled
  );
  const [audioVolume, setAudioVolume] = useState<number>(
    initialSettings.audioVolume
  );
  const [musicEnabled, setMusicEnabled] = useState<boolean>(
    initialSettings.musicEnabled
  );
  const [musicVolume, setMusicVolume] = useState<number>(
    initialSettings.musicVolume
  );
  const [typewriterSound, setTypewriterSound] = useState<boolean>(
    initialSettings.typewriterSound
  );
  const [textSpeed, setTextSpeed] = useState<TextSpeed>(
    initialSettings.textSpeed
  );
  const [textSize, setTextSize] = useState<TextSize>(initialSettings.textSize);
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    initialSettings.reducedMotion
  );

  const [gameState, setGameState] = useState<GameState | null>(null);
  const [autosaveMeta, setAutosaveMeta] = useState(() => loadAutosave());
  const [saveSlots, setSaveSlots] = useState<Array<SaveSlotMetadata | null>>(
    () => listSaveSlots()
  );

  // Prototype UI preview mode (17 August 1961 scene)
  const [prototypeMode, setPrototypeMode] = useState<boolean>(false);
  const [prototypeNodeId, setPrototypeNodeId] =
    useState<string>('proto_room_start');
  const [prototypeHistory, setPrototypeHistory] = useState<HistoryEntry[]>([]);

  // Full-screen workspace state
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('story');
  const [typingComplete, setTypingComplete] = useState<boolean>(
    initialSettings.reducedMotion
  );
  const [pendingChoice, setPendingChoice] = useState<StoryChoice | null>(null);
  const pendingChoiceRef = useRef<StoryChoice | null>(null);
  pendingChoiceRef.current = pendingChoice;

  const [dossierOpen, setDossierOpen] = useState(false);
  const [dossierTab, setDossierTab] = useState<DossierTab>('journal');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const narrativeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    voiceAudioManager.setEnabled(audioEnabled);
    voiceAudioManager.setVolume(audioVolume);
    soundtrackManager.setEnabled(musicEnabled);
    soundtrackManager.setVolume(musicVolume);
    typewriterAudio.setEnabled(typewriterSound);
    saveSettings({
      language,
      audioEnabled,
      audioVolume,
      musicEnabled,
      musicVolume,
      typewriterSound,
      textSpeed,
      textSize,
      reducedMotion,
    });
  }, [
    language,
    audioEnabled,
    audioVolume,
    musicEnabled,
    musicVolume,
    typewriterSound,
    textSpeed,
    textSize,
    reducedMotion,
  ]);

  useEffect(() => {
    let active = true;
    void syncSaveStorageFromIndexedDB().then(({ autosave, slots }) => {
      if (!active) return;
      setAutosaveMeta(autosave);
      setSaveSlots(slots);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (gameState) {
      saveAutosave(gameState);
      setAutosaveMeta({ savedAt: new Date().toISOString(), state: gameState });
    }
  }, [gameState]);

  const handleChangeLanguage = useCallback((nextLang: Language) => {
    voiceAudioManager.stop();
    setPendingChoice(null);
    setLanguage(nextLang);
    setGameState((prev) => (prev ? { ...prev, language: nextLang } : prev));
  }, []);

  const handleStartNewGame = useCallback(
    (playerName: string) => {
      voiceAudioManager.stop();
      const fresh = createInitialState(
        playerName,
        language,
        audioEnabled,
        audioVolume
      );
      setPrototypeMode(false);
      setActiveSection('story');
      setPendingChoice(null);
      setTypingComplete(reducedMotion);
      setGameState(fresh);
    },
    [language, audioEnabled, audioVolume, reducedMotion]
  );

  const handleStartPrototype = useCallback(() => {
    voiceAudioManager.stop();
    setPrototypeMode(true);
    setPrototypeNodeId('proto_room_start');
    setPrototypeHistory([]);
    setActiveSection('story');
    setPendingChoice(null);
    setTypingComplete(reducedMotion);
  }, [reducedMotion]);

  const handleContinueAutosave = useCallback(() => {
    const saved = loadAutosave();
    if (!saved) return;
    voiceAudioManager.stop();
    setPrototypeMode(false);
    setActiveSection('story');
    setPendingChoice(null);
    setTypingComplete(reducedMotion);
    setGameState({ ...saved.state, language });
  }, [language, reducedMotion]);

  const handleLoadSlot = useCallback(
    (slotId: string) => {
      const loaded = loadFromSlot(slotId);
      if (!loaded) return;
      voiceAudioManager.stop();
      setPrototypeMode(false);
      setActiveSection('story');
      setPendingChoice(null);
      setTypingComplete(reducedMotion);
      setGameState({ ...loaded, language });
    },
    [language, reducedMotion]
  );

  const handleSaveSlot = useCallback(
    (slotId: string) => {
      if (!gameState) return;
      saveToSlot(slotId, gameState);
      setSaveSlots(listSaveSlots());
    },
    [gameState]
  );

  const handleDeleteSlot = useCallback((slotId: string) => {
    deleteSlot(slotId);
    setSaveSlots(listSaveSlots());
  }, []);

  const handleReturnToTitle = useCallback(() => {
    voiceAudioManager.stop();
    setSettingsOpen(false);
    setDossierOpen(false);
    setPrototypeMode(false);
    setActiveSection('story');
    setPendingChoice(null);
    setAutosaveMeta(loadAutosave());
    setSaveSlots(listSaveSlots());
    setGameState(null);
  }, []);

  const handleExportSave = useCallback(() => {
    if (!gameState) return;
    const { filename, jsonText } = exportSaveToJson(gameState);
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [gameState]);

  const handleImportSave = useCallback(
    (importedState: GameState) => {
      voiceAudioManager.stop();
      const nextState: GameState = { ...importedState, language };
      saveAutosave(nextState);
      setAutosaveMeta({ savedAt: new Date().toISOString(), state: nextState });
      setPrototypeMode(false);
      setActiveSection('story');
      setPendingChoice(null);
      setTypingComplete(reducedMotion);
      setSettingsOpen(false);
      setDossierOpen(false);
      setGameState(nextState);
    },
    [language, reducedMotion]
  );

  const handleTogglePrototypeMode = useCallback(() => {
    setPendingChoice(null);
    if (prototypeMode) {
      if (gameState) {
        setPrototypeMode(false);
        setActiveSection('story');
        setTypingComplete(reducedMotion);
      } else {
        handleStartNewGame('Jakob');
      }
    } else {
      handleStartPrototype();
    }
  }, [
    prototypeMode,
    gameState,
    handleStartNewGame,
    handleStartPrototype,
    reducedMotion,
  ]);

  const commitChoice = useCallback(
    (choice: StoryChoice) => {
      voiceAudioManager.stop();
      setPendingChoice(null);
      setTypingComplete(reducedMotion);

      if (prototypeMode) {
        const currentProto = PROTOTYPE_NODES[prototypeNodeId];
        if (currentProto) {
          const entry: HistoryEntry = {
            id: `proto_hist_${Date.now()}`,
            date: PROTOTYPE_METADATA.date,
            time: currentProto.time ?? PROTOTYPE_METADATA.time,
            timePeriod: currentProto.timePeriod ?? 'morning',
            locationName: PROTOTYPE_METADATA.location,
            paragraphs: Array.isArray(currentProto.paragraphs)
              ? currentProto.paragraphs
              : [],
            chosenText:
              typeof choice.text === 'object'
                ? (choice.text as LocalizedText)
                : undefined,
          };
          setPrototypeHistory((prev) => [...prev, entry]);
        }
        if (typeof choice.nextNodeId === 'string') {
          setPrototypeNodeId(choice.nextNodeId);
        }
      } else {
        setGameState((prev) => {
          if (!prev) return prev;
          return advanceStoryNode(prev, choice, STORY_NODES);
        });
      }

      if (narrativeRef.current) {
        narrativeRef.current.scrollTo({ top: 0 });
      }
      window.scrollTo({ top: 0 });
    },
    [prototypeMode, prototypeNodeId, reducedMotion]
  );

  const handleChoose = useCallback(
    (choice: StoryChoice) => {
      if (pendingChoice) return;
      voiceAudioManager.stop();
      if (reducedMotion) {
        commitChoice(choice);
      } else {
        setPendingChoice(choice);
      }
    },
    [pendingChoice, reducedMotion, commitChoice]
  );

  const handleChoiceTypingComplete = useCallback(() => {
    const chosen = pendingChoiceRef.current;
    if (chosen) {
      commitChoice(chosen);
    }
  }, [commitChoice]);

  const handleMarkLetterRead = useCallback((letterId: string) => {
    setGameState((prev) => {
      if (!prev) return prev;
      const nextLetters = prev.letters.map((l) =>
        l.id === letterId ? { ...l, read: true } : l
      );
      const stillUnread = nextLetters.some(
        (l) => l.direction === 'incoming' && !l.read
      );
      return {
        ...prev,
        letters: nextLetters,
        storyFlags: {
          ...prev.storyFlags,
          unread_mail_arrived: stillUnread,
        },
      };
    });
  }, []);

  const currentStoryNode =
    !prototypeMode && gameState ? STORY_NODES[gameState.currentNodeId] : null;
  const currentProtoNode = prototypeMode
    ? PROTOTYPE_NODES[prototypeNodeId] ?? PROTOTYPE_NODES.proto_room_start
    : null;

  const visibleChoices = useMemo(() => {
    if (prototypeMode && currentProtoNode) {
      return currentProtoNode.choices;
    }
    if (gameState && currentStoryNode) {
      return getVisibleChoices(currentStoryNode, gameState);
    }
    return [];
  }, [prototypeMode, currentProtoNode, gameState, currentStoryNode]);

  // Number key shortcuts (1-9) active after passage typing finishes and no choice is currently typing
  useEffect(() => {
    const isPlaying = prototypeMode || (gameState && !gameState.endingCompleted);
    if (
      !isPlaying ||
      activeSection !== 'story' ||
      !typingComplete ||
      pendingChoice !== null ||
      dossierOpen ||
      settingsOpen
    ) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= visibleChoices.length) {
        e.preventDefault();
        handleChoose(visibleChoices[num - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    prototypeMode,
    gameState,
    activeSection,
    typingComplete,
    pendingChoice,
    dossierOpen,
    settingsOpen,
    visibleChoices,
    handleChoose,
  ]);

  const handleTypingComplete = useCallback(() => {
    setTypingComplete(true);
  }, []);

  const handleAdvanceSingleChoice = useCallback(() => {
    if (visibleChoices.length === 1 && typingComplete && !pendingChoice) {
      handleChoose(visibleChoices[0]);
    }
  }, [visibleChoices, typingComplete, pendingChoice, handleChoose]);

  const activeParagraphs: string[] = useMemo(() => {
    if (prototypeMode && currentProtoNode) {
      return (
        Array.isArray(currentProtoNode.paragraphs)
          ? currentProtoNode.paragraphs
          : []
      ).map((p) => localize(p, language));
    }
    if (gameState && currentStoryNode) {
      return resolveNodeParagraphs(currentStoryNode, gameState).map((p) =>
        localize(p, language, gameState)
      );
    }
    return [];
  }, [prototypeMode, currentProtoNode, gameState, currentStoryNode, language]);

  const inGame =
    prototypeMode || Boolean(gameState && STORY_NODES[gameState.currentNodeId]);
  const isEndingEarly =
    !prototypeMode &&
    Boolean(gameState?.endingCompleted && gameState?.endingId);

  useEffect(() => {
    const mood = resolveMusicMood({
      inGame,
      prototypeMode,
      gameState,
      isEnding: isEndingEarly,
      endingId: gameState?.endingId,
    });
    soundtrackManager.setMood(mood);
  }, [inGame, prototypeMode, gameState, isEndingEarly]);

  const handleToggleMusic = useCallback((next: boolean) => {
    setMusicEnabled(next);
    soundtrackManager.setEnabled(next);
    if (next) {
      soundtrackManager.unlock();
    }
  }, []);

  // Show Title Screen when neither Prototype Mode nor Story Mode is active
  if (!prototypeMode && (!gameState || !currentStoryNode)) {
    return (
      <TitleScreen
        language={language}
        onChangeLanguage={handleChangeLanguage}
        musicEnabled={musicEnabled}
        onToggleMusic={handleToggleMusic}
        autosave={autosaveMeta}
        saveSlots={saveSlots}
        onStartNewGame={handleStartNewGame}
        onContinueAutosave={handleContinueAutosave}
        onLoadSlot={handleLoadSlot}
        onStartPrototype={handleStartPrototype}
        onImportSave={handleImportSave}
      />
    );
  }

  // Derive header metadata for Prototype OR Full Story

  const activeDialogueLines =
    !prototypeMode && gameState && currentStoryNode
      ? resolveNodeDialogue(currentStoryNode, gameState)
      : [];

  const activeDateDisplay = prototypeMode
    ? formatDisplayDate(PROTOTYPE_METADATA.date, language)
    : formatDisplayDate(gameState!.currentDate, language);

  const activeShortDate = prototypeMode
    ? formatShortDate(PROTOTYPE_METADATA.date, language)
    : formatShortDate(gameState!.currentDate, language);

  const activeWeekday = prototypeMode
    ? formatWeekday(PROTOTYPE_METADATA.date, language)
    : formatWeekday(gameState!.currentDate, language);

  const activeTimeDisplay = prototypeMode
    ? formatDisplayTime(
        currentProtoNode?.time ?? PROTOTYPE_METADATA.time,
        language
      )
    : formatDisplayTime(gameState!.currentTime, language);

  const activePeriodDisplay = prototypeMode
    ? localize(TIME_PERIOD_LABELS.morning, language)
    : localize(TIME_PERIOD_LABELS[gameState!.timePeriod], language);

  const activeLocationDisplay = prototypeMode
    ? localize(PROTOTYPE_METADATA.location, language)
    : localize(getLocationName(gameState!.locationId), language, gameState!);

  const activeChapterDisplay = prototypeMode
    ? localize(PROTOTYPE_METADATA.chapter, language)
    : resolveChapterLabel(gameState!, language);

  const activeSceneHeading = prototypeMode
    ? localize(PROTOTYPE_METADATA.sceneHeading, language)
    : localize(getLocationName(gameState!.locationId), language, gameState!);

  const passageKey = prototypeMode
    ? `proto:${prototypeNodeId}:${language}`
    : `story:${gameState!.currentNodeId}:${gameState!.history.length}:${language}`;

  const unreadLettersCount = gameState
    ? gameState.letters.filter((l) => !l.read).length
    : 0;

  const isEnding =
    !prototypeMode &&
    Boolean(gameState?.endingCompleted && gameState?.endingId);

  const pendingChoiceText = pendingChoice
    ? localize(pendingChoice.text, language, gameState ?? undefined)
    : '';

  const isActivelyTyping =
    activeSection === 'story' && (!typingComplete || pendingChoice !== null);

  return (
    <div className="min-h-screen typewriter-desk text-[#34332E] flex flex-col">
      {/* TOP INFORMATION BAR */}
      <header className="border-b border-[#3D484C] bg-[#20272B] text-[#D5D0C2]">
        <div className="w-full px-5 sm:px-10 py-3.5 flex items-center justify-between gap-4 sm:gap-6">
          {/* Title */}
          <div className="flex items-baseline gap-3 shrink-0">
            <span className="font-display text-xl font-semibold tracking-tight text-[#D5D0C2] whitespace-nowrap">
              FLUCHT
            </span>
            {prototypeMode && (
              <span className="font-archival text-[11px] uppercase tracking-wider text-[#A69A7C] whitespace-nowrap">
                {language === 'de' ? 'Prototyp' : 'Prototype'}
              </span>
            )}
          </div>

          {/* Date · Time · Location · Chapter/Section */}
          <div className="hidden md:flex items-center gap-2 font-archival text-xs text-[#A69A7C] truncate">
            <span>{activeShortDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activeTimeDisplay}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#D5D0C2]">{activeLocationDisplay}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activeChapterDisplay}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleMusic(!musicEnabled)}
              aria-label={localize(UI_STRINGS.music.muteToggle, language)}
              title={localize(UI_STRINGS.music.heading, language)}
              className="inline-flex items-center justify-center p-1.5 text-xs font-archival border border-[#3D484C] bg-[#20272B] text-[#D5D0C2] hover:bg-[#3D484C]/50 transition-colors cursor-pointer shrink-0"
            >
              {musicEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#A69A7C]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#873F3B]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                if (isEnding && gameState) {
                  setDossierTab('journal');
                  setDossierOpen(true);
                  return;
                }
                setActiveSection((prev) =>
                  prev === 'story' ? 'journal' : 'story'
                );
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-archival border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeSection !== 'story' && !isEnding
                  ? 'border-[#873F3B] bg-[#3D484C]/60 text-[#D5D0C2]'
                  : 'border-[#3D484C] bg-[#20272B] text-[#D5D0C2] hover:bg-[#3D484C]/50'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5 text-[#A69A7C]" />
              <span>
                {activeSection !== 'story' && !isEnding
                  ? localize(UI_STRINGS.sections.story, language)
                  : localize(UI_STRINGS.dossier, language)}
              </span>
              {unreadLettersCount > 0 && activeSection === 'story' && (
                <span className="text-[#873F3B] font-medium">
                  ({unreadLettersCount})
                </span>
              )}
            </button>

            <div className="flex items-center border border-[#3D484C] bg-[#20272B] text-xs font-archival">
              <button
                type="button"
                onClick={() => handleChangeLanguage('en')}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-[#D5D0C2] text-[#34332E] font-medium'
                    : 'text-[#A69A7C] hover:text-[#D5D0C2]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleChangeLanguage('de')}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  language === 'de'
                    ? 'bg-[#D5D0C2] text-[#34332E] font-medium'
                    : 'text-[#A69A7C] hover:text-[#D5D0C2]'
                }`}
              >
                DE
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label={localize(UI_STRINGS.saveAndSettings, language)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-archival border border-[#3D484C] bg-[#20272B] text-[#D5D0C2] hover:bg-[#3D484C]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Settings className="w-3.5 h-3.5 text-[#A69A7C]" />
              <span className="hidden sm:inline">
                {localize(UI_STRINGS.saveAndSettings, language)}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Header Strip */}
      <div className="md:hidden border-b border-[#3D484C] bg-[#20272B] px-4 py-2 font-archival text-[11px] text-[#A69A7C] flex flex-wrap items-center justify-between gap-2">
        <span>
          {activeShortDate} · {activeTimeDisplay} · {activeLocationDisplay}
        </span>
        <span className="text-[#D5D0C2]">{activeChapterDisplay}</span>
      </div>

      {/* FULL-SCREEN TYPEWRITER PAPER SHEET (No photos, no sidebar) */}
      {isEnding && gameState && gameState.endingId ? (
        <EndingScreen
          state={gameState}
          endingId={gameState.endingId}
          language={language}
          audioEnabled={audioEnabled}
          textSpeed={textSpeed}
          textSize={textSize}
          reducedMotion={reducedMotion}
          typewriterSound={typewriterSound}
          onOpenFinalJournal={() => {
            setDossierTab('journal');
            setDossierOpen(true);
          }}
          onStartNewGame={() => handleStartNewGame(gameState.playerName)}
          onReturnToTitle={handleReturnToTitle}
        />
      ) : (
        <main
          ref={narrativeRef}
          className="flex-1 w-full px-2 sm:px-6 pt-3 pb-8 flex flex-col"
        >
          <div className="w-full max-w-5xl mx-auto flex-1 typewriter-paper-sheet text-[#34332E] flex flex-col">
            {/* Top Typewriter Paper-Bail Scale Strip */}
            <div
              aria-hidden="true"
              className="h-6 bg-[#20272B] border-b border-[#3D484C] px-6 sm:px-14 flex items-center justify-between text-[10px] font-archival text-[#A69A7C]/75 select-none shrink-0"
            >
              <span className="w-3 h-2 border border-[#A69A7C]/60 bg-[#3D484C]" />
              <div className="flex items-center gap-3">
                <span className="tracking-[0.26em] hidden md:inline">
                  0 · · · · 10 · · · · 20 · · · · 30 · · · · 40 · · · · 50 · · · · 60 · · · · 70 · · · · 80
                </span>
                <span className="tracking-[0.18em] md:hidden">
                  0 · · 10 · · 20 · · 30 · · 40 · · 50
                </span>
                {isActivelyTyping && (
                  <span className="w-1.5 h-1.5 bg-[#873F3B] inline-block" />
                )}
              </div>
              <span className="w-3 h-2 border border-[#A69A7C]/60 bg-[#3D484C]" />
            </div>

            <div className="relative flex-1 pl-10 pr-6 sm:pl-16 sm:pr-12 lg:pl-20 lg:pr-16 py-8 sm:py-11">
              {/* Red Left Typewriter Margin Guide Rule */}
              <div
                aria-hidden="true"
                className="typewriter-margin-rule left-6 sm:left-11 lg:left-14"
              />

              {activeSection !== 'story' ? (
                <ArchiveWorkspacePanel
                  section={activeSection}
                  language={language}
                  gameState={gameState}
                  prototypeMode={prototypeMode}
                  prototypeHistory={prototypeHistory}
                  onSelectSection={(sec) => setActiveSection(sec)}
                  onReturnToStory={() => setActiveSection('story')}
                  onMarkLetterRead={handleMarkLetterRead}
                />
              ) : (
                <>
                  {/* Scene Heading & In-Game Date/Time */}
                  <div className="border-b border-[#3D484C]/35 pb-4 mb-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 font-archival text-xs text-[#777164]">
                      <span>
                        {activeWeekday} · {activeDateDisplay} ·{' '}
                        {activeTimeDisplay} · {activePeriodDisplay}
                      </span>
                      {!prototypeMode && gameState && (
                        <span>
                          {language === 'de'
                            ? `Tag ${gameState.dayNumber}`
                            : `Day ${gameState.dayNumber}`}
                        </span>
                      )}
                    </div>
                    <h1 className="font-display text-2xl sm:text-[32px] font-semibold text-[#34332E] mt-1.5">
                      {activeSceneHeading}
                    </h1>
                  </div>

                {/* Typewriter Narrative Prose */}
                <TypewriterPassage
                  key={passageKey}
                  paragraphs={activeParagraphs}
                  passageKey={passageKey}
                  language={language}
                  textSpeed={textSpeed}
                  textSize={textSize}
                  reducedMotion={reducedMotion}
                  soundEnabled={typewriterSound}
                  isComplete={typingComplete}
                  onComplete={handleTypingComplete}
                  onAdvanceAfterComplete={handleAdvanceSingleChoice}
                />

                {/* Dialogue Entries (shown once narrative prose finishes typing) */}
                {typingComplete &&
                  activeDialogueLines.length > 0 &&
                  gameState && (
                    <div className="my-6 w-full">
                      {activeDialogueLines.map((line) => (
                        <DialogueBlock
                          key={line.id}
                          line={line}
                          language={language}
                          state={gameState}
                          audioEnabled={audioEnabled}
                        />
                      ))}
                    </div>
                  )}

                {/* Chosen Option Typewriter Echo */}
                {pendingChoice ? (
                  <TypewriterChoiceLine
                    key={`${passageKey}:choice:${pendingChoice.id}`}
                    text={pendingChoiceText}
                    choiceKey={`${passageKey}:choice:${pendingChoice.id}`}
                    language={language}
                    textSpeed={textSpeed}
                    textSize={textSize}
                    reducedMotion={reducedMotion}
                    soundEnabled={typewriterSound}
                    onComplete={handleChoiceTypingComplete}
                  />
                ) : (
                  /* Player Decisions (Numbered Printed-Document Entries) */
                  typingComplete &&
                  visibleChoices.length > 0 && (
                    <section
                      aria-label={localize(UI_STRINGS.decisions, language)}
                      className="mt-8 pt-6 border-t border-[#3D484C]/35 w-full"
                    >
                      <div className="flex items-baseline justify-between gap-4 mb-3.5">
                        <h2 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                          {localize(UI_STRINGS.decisions, language)}
                        </h2>
                        <span className="font-archival text-[11px] text-[#777164]">
                          {language === 'de'
                            ? `Tasten 1–${visibleChoices.length}`
                            : `Keys 1–${visibleChoices.length}`}
                        </span>
                      </div>

                      <div className="divide-y divide-[#3D484C]/25 border-y border-[#3D484C]/35">
                        {visibleChoices.map((choice, index) => (
                          <button
                            key={choice.id}
                            type="button"
                            onClick={() => handleChoose(choice)}
                            className="w-full text-left px-3.5 py-3.5 bg-transparent hover:bg-[#A69A7C]/30 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#873F3B]"
                          >
                            <div className="flex items-baseline gap-3">
                              <span className="font-archival text-sm font-medium shrink-0 text-[#873F3B] group-hover:text-[#34332E]">
                                {index + 1}.
                              </span>
                              <div className="flex-1">
                                <span className="block font-typewriter text-[16px] font-bold text-[#34332E]">
                                  {localize(
                                    choice.text,
                                    language,
                                    gameState ?? undefined
                                  )}
                                </span>
                                {choice.hint && (
                                  <span className="block font-archival text-xs text-[#777164] mt-1">
                                    {localize(
                                      choice.hint,
                                      language,
                                      gameState ?? undefined
                                    )}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  )
                )}
              </>
            )}
            </div>
          </div>
        </main>
      )}

      {/* Modal Dossier (used from Ending Screen) */}
      {gameState && (
        <DossierModal
          isOpen={dossierOpen}
          initialTab={dossierTab}
          onClose={() => setDossierOpen(false)}
          state={gameState}
          language={language}
          onMarkLetterRead={handleMarkLetterRead}
        />
      )}

      {/* Save & Display Settings Modal */}
      <SaveSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        audioEnabled={audioEnabled}
        audioVolume={audioVolume}
        onToggleAudio={setAudioEnabled}
        onChangeVolume={setAudioVolume}
        musicEnabled={musicEnabled}
        musicVolume={musicVolume}
        onToggleMusic={handleToggleMusic}
        onChangeMusicVolume={setMusicVolume}
        typewriterSound={typewriterSound}
        onToggleTypewriterSound={setTypewriterSound}
        textSpeed={textSpeed}
        onChangeTextSpeed={setTextSpeed}
        textSize={textSize}
        onChangeTextSize={setTextSize}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={setReducedMotion}
        saveSlots={saveSlots}
        onSaveSlot={handleSaveSlot}
        onLoadSlot={handleLoadSlot}
        onDeleteSlot={handleDeleteSlot}
        onReturnToTitle={handleReturnToTitle}
        prototypeMode={prototypeMode}
        onTogglePrototypeMode={handleTogglePrototypeMode}
        canExportSave={!prototypeMode && Boolean(gameState)}
        hasExistingProgress={hasAnySavedProgress() || (!prototypeMode && Boolean(gameState))}
        onExportSave={handleExportSave}
        onImportSave={handleImportSave}
      />
    </div>
  );
}
