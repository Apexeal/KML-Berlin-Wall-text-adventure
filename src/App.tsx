import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FolderOpen, Settings, Volume2, VolumeX } from 'lucide-react';
import {
  ArchiveWorkspacePanel,
  WorkspaceSection,
} from './components/ArchiveWorkspacePanel';
import { DialogueBlock } from './components/DialogueBlock';
import { DossierModal, DossierTab } from './components/DossierModal';
import { EndingScreen } from './components/EndingScreen';
import { FadeIntertitleOverlay } from './components/FadeIntertitleOverlay';
import { SaveSettingsModal } from './components/SaveSettingsModal';
import { TitleScreen } from './components/TitleScreen';
import {
  TypewriterChoiceLine,
  TypewriterPassage,
} from './components/TypewriterPassage';
import {
  SheetTransitionPhase,
  TypewriterStation,
} from './components/TypewriterStation';
import {
  ENDING_INTERTITLE_TEXTS,
  OPENING_INTERTITLE,
} from './data/cinematicTexts';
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
import { typewriterMechanicsAudio } from './engine/typewriterMechanicsAudio';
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
  const [showOpeningOverlay, setShowOpeningOverlay] = useState(false);
  const [dismissedEndingOverlayKey, setDismissedEndingOverlayKey] = useState<
    string | null
  >(null);

  // Physical typewriter sheet state
  const [sheetPhase, setSheetPhase] = useState<SheetTransitionPhase>('idle');
  const [carriageProgress, setCarriageProgress] = useState<number>(0);

  const narrativeRef = useRef<HTMLDivElement | null>(null);
  const writingAreaRef = useRef<HTMLDivElement | null>(null);
  const transitionTimersRef = useRef<number[]>([]);
  const transitionBusyRef = useRef<boolean>(false);

  const clearTransitionTimers = useCallback(() => {
    for (const id of transitionTimersRef.current) {
      window.clearTimeout(id);
    }
    transitionTimersRef.current = [];
    transitionBusyRef.current = false;
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
    };
  }, [clearTransitionTimers]);

  useEffect(() => {
    voiceAudioManager.setEnabled(audioEnabled);
    voiceAudioManager.setVolume(audioVolume);
    soundtrackManager.setEnabled(musicEnabled);
    soundtrackManager.setVolume(musicVolume);
    typewriterAudio.setEnabled(typewriterSound);
    typewriterMechanicsAudio.setEnabled(typewriterSound);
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

  const resetSheetState = useCallback(() => {
    clearTransitionTimers();
    setSheetPhase('idle');
    setCarriageProgress(0);
  }, [clearTransitionTimers]);

  const handleStartNewGame = useCallback(
    (playerName: string) => {
      voiceAudioManager.stop();
      const fresh = createInitialState(
        playerName,
        language,
        audioEnabled,
        audioVolume
      );
      resetSheetState();
      setPrototypeMode(false);
      setActiveSection('story');
      setPendingChoice(null);
      setTypingComplete(false);
      setDismissedEndingOverlayKey(null);
      setShowOpeningOverlay(true);
      setGameState(fresh);
    },
    [language, audioEnabled, audioVolume, resetSheetState]
  );

  const handleCompleteOpeningOverlay = useCallback(() => {
    setShowOpeningOverlay(false);
    setCarriageProgress(0);
    setTypingComplete(reducedMotion);
  }, [reducedMotion]);

  const handleStartPrototype = useCallback(() => {
    voiceAudioManager.stop();
    resetSheetState();
    setShowOpeningOverlay(false);
    setDismissedEndingOverlayKey(null);
    setPrototypeMode(true);
    setPrototypeNodeId('proto_room_start');
    setPrototypeHistory([]);
    setActiveSection('story');
    setPendingChoice(null);
    setTypingComplete(reducedMotion);
  }, [reducedMotion, resetSheetState]);

  const handleContinueAutosave = useCallback(() => {
    const saved = loadAutosave();
    if (!saved) return;
    voiceAudioManager.stop();
    resetSheetState();
    setShowOpeningOverlay(false);
    setDismissedEndingOverlayKey(null);
    setPrototypeMode(false);
    setActiveSection('story');
    setPendingChoice(null);
    setTypingComplete(reducedMotion);
    setGameState({ ...saved.state, language });
  }, [language, reducedMotion, resetSheetState]);

  const handleLoadSlot = useCallback(
    (slotId: string) => {
      const loaded = loadFromSlot(slotId);
      if (!loaded) return;
      voiceAudioManager.stop();
      resetSheetState();
      setShowOpeningOverlay(false);
      setDismissedEndingOverlayKey(null);
      setPrototypeMode(false);
      setActiveSection('story');
      setPendingChoice(null);
      setTypingComplete(reducedMotion);
      setGameState({ ...loaded, language });
    },
    [language, reducedMotion, resetSheetState]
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
    resetSheetState();
    setSettingsOpen(false);
    setDossierOpen(false);
    setShowOpeningOverlay(false);
    setDismissedEndingOverlayKey(null);
    setPrototypeMode(false);
    setActiveSection('story');
    setPendingChoice(null);
    setAutosaveMeta(loadAutosave());
    setSaveSlots(listSaveSlots());
    setGameState(null);
  }, [resetSheetState]);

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
      resetSheetState();
      setShowOpeningOverlay(false);
      setDismissedEndingOverlayKey(null);
      setPrototypeMode(false);
      setActiveSection('story');
      setPendingChoice(null);
      setTypingComplete(reducedMotion);
      setSettingsOpen(false);
      setDossierOpen(false);
      setGameState(nextState);
    },
    [language, reducedMotion, resetSheetState]
  );

  const handleTogglePrototypeMode = useCallback(() => {
    setPendingChoice(null);
    if (prototypeMode) {
      if (gameState) {
        resetSheetState();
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
    resetSheetState,
  ]);

  // Reusable physical page removal & fresh-sheet insertion transition
  const runSheetTransition = useCallback(
    (onSwapContent: () => void, afterInsert?: () => void) => {
      if (transitionBusyRef.current) return;
      voiceAudioManager.stop();
      typewriterAudio.stopAll();
      typewriterMechanicsAudio.unlock();

      if (reducedMotion) {
        onSwapContent();
        setSheetPhase('idle');
        setCarriageProgress(0);
        afterInsert?.();
        return;
      }

      transitionBusyRef.current = true;
      setSheetPhase('advance');
      typewriterMechanicsAudio.playRollerJog();

      const t1 = window.setTimeout(() => {
        setSheetPhase('eject');
        typewriterMechanicsAudio.playPaperFeedOut();
      }, 180);

      const t2 = window.setTimeout(() => {
        setSheetPhase('pause');
        setCarriageProgress(0);
        typewriterMechanicsAudio.playCarriageReturn();
      }, 640);

      const t3 = window.setTimeout(() => {
        // Swap underlying scene state while the platen slot is empty so the
        // fresh incoming sheet never flashes the old text or starts typing early
        onSwapContent();
        setSheetPhase('insert');
        typewriterMechanicsAudio.playPaperInsert();
      }, 840);

      const t4 = window.setTimeout(() => {
        transitionBusyRef.current = false;
        transitionTimersRef.current = [];
        setSheetPhase('idle');
        afterInsert?.();
      }, 1300);

      transitionTimersRef.current = [t1, t2, t3, t4];
    },
    [reducedMotion]
  );

  const commitChoice = useCallback(
    (choice: StoryChoice) => {
      setPendingChoice(null);
      setTypingComplete(reducedMotion);
      setCarriageProgress(0);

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
      if (pendingChoice || transitionBusyRef.current || sheetPhase !== 'idle') {
        return;
      }
      voiceAudioManager.stop();
      typewriterMechanicsAudio.unlock();
      typewriterMechanicsAudio.playChoiceSelectClick();
      if (reducedMotion) {
        commitChoice(choice);
      } else {
        setPendingChoice(choice);
      }
    },
    [pendingChoice, sheetPhase, reducedMotion, commitChoice]
  );

  const handleChoiceTypingComplete = useCallback(() => {
    const chosen = pendingChoiceRef.current;
    if (!chosen) return;
    runSheetTransition(() => {
      commitChoice(chosen);
    });
  }, [runSheetTransition, commitChoice]);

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

  const activeDialogueLines = useMemo(
    () =>
      !prototypeMode && gameState && currentStoryNode
        ? resolveNodeDialogue(currentStoryNode, gameState)
        : [],
    [prototypeMode, gameState, currentStoryNode]
  );

  const handleTypingComplete = useCallback(() => {
    setTypingComplete(true);
  }, []);

  // If a scene has zero paragraphs, reveal its dialogue/choices immediately once seated.
  useEffect(() => {
    if (
      activeSection === 'story' &&
      !showOpeningOverlay &&
      sheetPhase === 'idle' &&
      !typingComplete &&
      activeParagraphs.length === 0 &&
      (prototypeMode || Boolean(gameState))
    ) {
      setTypingComplete(true);
    }
  }, [
    activeSection,
    showOpeningOverlay,
    sheetPhase,
    typingComplete,
    activeParagraphs.length,
    prototypeMode,
    gameState,
  ]);

  const handleAdvanceSingleChoice = useCallback(() => {
    if (sheetPhase !== 'idle' || pendingChoice || !typingComplete) return;
    if (visibleChoices.length === 1) {
      handleChoose(visibleChoices[0]);
    }
  }, [sheetPhase, pendingChoice, typingComplete, visibleChoices, handleChoose]);

  // Number key shortcuts (1-9) active after typing completes
  useEffect(() => {
    const isPlaying = prototypeMode || (gameState && !gameState.endingCompleted);
    if (
      !isPlaying ||
      activeSection !== 'story' ||
      !typingComplete ||
      pendingChoice !== null ||
      sheetPhase !== 'idle' ||
      dossierOpen ||
      settingsOpen ||
      showOpeningOverlay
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
    sheetPhase,
    dossierOpen,
    settingsOpen,
    showOpeningOverlay,
    visibleChoices,
    handleChoose,
  ]);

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

  const sheetSequenceNumber = prototypeMode
    ? prototypeHistory.length + 1
    : gameState!.history.length + 1;

  const formattedSheetNumber = String(sheetSequenceNumber).padStart(2, '0');
  const isSheetEnteringBlank = sheetPhase === 'insert' || sheetPhase === 'pause';

  const unreadLettersCount = gameState
    ? gameState.letters.filter((l) => !l.read).length
    : 0;

  const isEnding =
    !prototypeMode &&
    Boolean(gameState?.endingCompleted && gameState?.endingId);

  const endingOverlayKey =
    isEnding && gameState?.endingId
      ? `${gameState.endingId}:${gameState.dayNumber}:${gameState.history.length}`
      : null;

  const showEndingOverlay = Boolean(
    isEnding &&
      endingOverlayKey &&
      dismissedEndingOverlayKey !== endingOverlayKey
  );

  const pendingChoiceText = pendingChoice
    ? localize(pendingChoice.text, language, gameState ?? undefined)
    : '';

  const isActivelyTyping =
    activeSection === 'story' &&
    !showOpeningOverlay &&
    !isSheetEnteringBlank &&
    sheetPhase === 'idle' &&
    (!typingComplete || pendingChoice !== null);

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
          waitForOverlay={showEndingOverlay}
        />
      ) : (
        <main
          ref={narrativeRef}
          className="flex-1 w-full px-2 sm:px-6 pt-4 sm:pt-5 pb-8 flex flex-col"
        >
          <TypewriterStation
            phase={activeSection === 'story' ? sheetPhase : 'idle'}
            isTyping={isActivelyTyping}
            carriageProgress={carriageProgress}
            writingAreaRef={writingAreaRef}
            sheetKey={
              activeSection === 'story'
                ? isSheetEnteringBlank
                  ? `blank-sheet:${sheetPhase}`
                  : passageKey
                : `archive:${activeSection}`
            }
          >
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
            ) : isSheetEnteringBlank ? (
              /* Fresh blank sheet entering the platen before typing begins */
              <div className="flex-1" aria-hidden="true" />
            ) : (
              <div className="flex-1 flex flex-col">
                {/* Scene Heading, Sheet Number & In-Game Date/Time */}
                <div className="border-b border-[#3D484C]/35 pb-3.5 mb-6 shrink-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 font-archival text-[11px] sm:text-xs text-[#777164]">
                    <span>
                      {activeWeekday} · {activeDateDisplay} · {activeTimeDisplay}{' '}
                      · {activePeriodDisplay}
                    </span>
                    <span className="tracking-wider uppercase text-[#777164]/90 whitespace-nowrap">
                      {!prototypeMode && gameState && (
                        <>
                          {language === 'de'
                            ? `Tag ${gameState.dayNumber}`
                            : `Day ${gameState.dayNumber}`}
                          <span className="mx-1.5 opacity-55">·</span>
                        </>
                      )}
                      {language === 'de'
                        ? `Blatt ${formattedSheetNumber}`
                        : `Sheet ${formattedSheetNumber}`}
                    </span>
                  </div>
                  <h1 className="font-display text-2xl sm:text-[30px] font-semibold text-[#34332E] mt-1.5 leading-tight">
                    {activeSceneHeading}
                  </h1>
                </div>

                {/* Whole Passage + Dialogue + Choices together on one physical sheet */}
                <div className="flex-1 flex flex-col">
                  {/* Typewriter Narrative Prose (waits for opening overlay AND sheet insert completion) */}
                  {!showOpeningOverlay && activeParagraphs.length > 0 && (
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
                      onTypingProgress={setCarriageProgress}
                      keyboardDisabled={
                        showOpeningOverlay ||
                        sheetPhase !== 'idle' ||
                        dossierOpen ||
                        settingsOpen
                      }
                    />
                  )}

                  {/* Dialogue Entries (shown once narrative prose finishes typing) */}
                  {typingComplete &&
                    activeDialogueLines.length > 0 &&
                    gameState && (
                      <div className="my-5 w-full">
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
                        className="mt-8 pt-5 border-t border-[#3D484C]/35 w-full"
                      >
                        <div className="flex items-baseline justify-between gap-4 mb-2.5">
                          <h2 className="font-archival text-[11px] uppercase tracking-[0.18em] text-[#777164]">
                            {localize(UI_STRINGS.decisions, language)}
                          </h2>
                          <span className="font-archival text-[10.5px] text-[#777164]">
                            {language === 'de'
                              ? `Tasten 1–${visibleChoices.length}`
                              : `Keys 1–${visibleChoices.length}`}
                          </span>
                        </div>

                        <div className="divide-y divide-dashed divide-[#3D484C]/30 border-y border-[#3D484C]/35">
                          {visibleChoices.map((choice, index) => (
                            <button
                              key={choice.id}
                              type="button"
                              disabled={sheetPhase !== 'idle'}
                              onClick={() => handleChoose(choice)}
                              className="w-full text-left pl-3 pr-3 py-3 bg-transparent border-l-2 border-l-transparent hover:border-l-[#873F3B] hover:bg-[#A69A7C]/24 active:bg-[#873F3B]/12 transition-colors cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#873F3B] disabled:pointer-events-none disabled:opacity-60"
                            >
                              <div className="flex items-baseline gap-3">
                                <span className="font-archival text-sm font-medium shrink-0 text-[#873F3B] group-hover:text-[#34332E]">
                                  {index + 1}.
                                </span>
                                <div className="flex-1">
                                  <span className="block font-typewriter text-[15.5px] font-bold text-[#34332E] leading-snug">
                                    {localize(
                                      choice.text,
                                      language,
                                      gameState ?? undefined
                                    )}
                                  </span>
                                  {choice.hint && (
                                    <span className="block font-archival text-[11.5px] text-[#777164] mt-1">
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
                </div>
              </div>
            )}
          </TypewriterStation>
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

      {/* Fade-to-Black Opening Sequence */}
      {showOpeningOverlay && (
        <FadeIntertitleOverlay
          key="opening-intertitle"
          sequence={OPENING_INTERTITLE}
          reducedMotion={reducedMotion}
          onComplete={handleCompleteOpeningOverlay}
        />
      )}

      {/* Fade-to-Black Ending Sequence */}
      {showEndingOverlay && endingOverlayKey && gameState?.endingId && (
        <FadeIntertitleOverlay
          key={`ending-intertitle:${endingOverlayKey}`}
          sequence={ENDING_INTERTITLE_TEXTS[gameState.endingId]}
          reducedMotion={reducedMotion}
          onComplete={() => setDismissedEndingOverlayKey(endingOverlayKey)}
        />
      )}
    </div>
  );
}
