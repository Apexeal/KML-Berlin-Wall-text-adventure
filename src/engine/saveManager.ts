import { ANNA_PROFILE_TEMPLATE, CHARACTER_TEMPLATES } from '../data/registries';
import { createInitialRoutes } from '../data/rumors';
import { GameState, Language, SaveSlotMetadata, TextSize, TextSpeed } from '../types/game';

const AUTOSAVE_KEY = 'flucht_autosave_v1';
const SLOT_KEY_PREFIX = 'flucht_slot_v1_';
const SETTINGS_KEY = 'flucht_settings_v2';
const LEGACY_SETTINGS_KEY = 'flucht_settings_v1';
export const MANUAL_SLOT_IDS = ['1', '2', '3'] as const;

export interface SavedSettings {
  language: Language;
  audioEnabled: boolean;
  audioVolume: number;
  musicEnabled: boolean;
  musicVolume: number;
  typewriterSound: boolean;
  textSpeed: TextSpeed;
  textSize: TextSize;
  reducedMotion: boolean;
}

/**
 * Safely hydrates Phase 1, 2, 3 & 4 saves with Phase 5 defaults so existing browser saves
 * continue working seamlessly without errors.
 */
export function hydrateSaveState(rawState: GameState): GameState {
  const baseRoutes = createInitialRoutes();
  const mergedRoutes = { ...baseRoutes };
  if (rawState.routes) {
    for (const key of Object.keys(baseRoutes) as Array<keyof typeof baseRoutes>) {
      if (rawState.routes[key]) {
        mergedRoutes[key] = {
          ...baseRoutes[key],
          ...rawState.routes[key],
          charactersIntroduced: rawState.routes[key].charactersIntroduced ?? [],
          conversationsCompleted:
            rawState.routes[key].conversationsCompleted ?? [],
          eventsCompleted: rawState.routes[key].eventsCompleted ?? [],
        };
      }
    }
  }

  return {
    ...rawState,
    version: 5,
    activeCampaign: rawState.activeCampaign ?? null,
    campaignStage: rawState.campaignStage ?? null,
    endingId: rawState.endingId ?? null,
    endingCompleted: rawState.endingCompleted ?? false,
    transactions: rawState.transactions ?? [],
    pendingLetters: rawState.pendingLetters ?? [],
    triggeredEventIds: rawState.triggeredEventIds ?? [],
    eventLastDay: rawState.eventLastDay ?? {},
    unlockedMemories: rawState.unlockedMemories ?? [],
    rumors: rawState.rumors ?? [],
    routes: mergedRoutes,
    missedOpportunities: rawState.missedOpportunities ?? [],
    turningPointReached: rawState.turningPointReached ?? false,
    annaProfile: rawState.annaProfile ?? {
      ...ANNA_PROFILE_TEMPLATE,
      discoveredFacts: [...ANNA_PROFILE_TEMPLATE.discoveredFacts],
      trust: rawState.relationshipWithAnna ?? 82,
      closeness: rawState.relationshipWithAnna ?? 82,
      promises: [],
      lastPlayerLetterDay: null,
      lastAnnaLetterDay: 1,
      lettersSentCount: 0,
      lettersReceivedCount: 2,
      flags: {},
    },
    behaviorPatterns: {
      workAbsences: rawState.behaviorPatterns?.workAbsences ?? 0,
      borderInquiries: rawState.behaviorPatterns?.borderInquiries ?? 0,
      lateCurfewCount: rawState.behaviorPatterns?.lateCurfewCount ?? 0,
      suspiciousContacts: rawState.behaviorPatterns?.suspiciousContacts ?? 0,
      unusualMailCount: rawState.behaviorPatterns?.unusualMailCount ?? 0,
      compliantDays: rawState.behaviorPatterns?.compliantDays ?? 0,
      neighborConcerns: rawState.behaviorPatterns?.neighborConcerns ?? 0,
    },
    knownCharacters: (rawState.knownCharacters ?? []).map((c) => {
      const tpl = CHARACTER_TEMPLATES[c.id];
      return {
        ...c,
        motivation: c.motivation ?? tpl?.motivation,
        personality: c.personality ?? tpl?.personality,
        scheduleHint: c.scheduleHint ?? tpl?.scheduleHint,
        connections: c.connections ?? tpl?.connections ?? [],
        knownOpportunities: c.knownOpportunities ?? tpl?.knownOpportunities ?? [],
        sharedInfo: c.sharedInfo ?? [],
        flags: c.flags ?? {},
      };
    }),
    discoveredInformation: (rawState.discoveredInformation ?? []).map((j) => ({
      ...j,
      epistemicStatus: j.epistemicStatus ?? 'personal',
    })),
  };
}

export function loadSettings(): SavedSettings {
  const fallback: SavedSettings = {
    language: 'en',
    audioEnabled: true,
    audioVolume: 0.85,
    musicEnabled: true,
    musicVolume: 0.45,
    typewriterSound: true,
    textSpeed: 'normal',
    textSize: 'md',
    reducedMotion: false,
  };

  try {
    const rawV2 = localStorage.getItem(SETTINGS_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<SavedSettings>;
      return {
        language: parsed.language === 'de' ? 'de' : 'en',
        audioEnabled:
          typeof parsed.audioEnabled === 'boolean' ? parsed.audioEnabled : true,
        audioVolume:
          typeof parsed.audioVolume === 'number' ? parsed.audioVolume : 0.85,
        musicEnabled:
          typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : true,
        musicVolume:
          typeof parsed.musicVolume === 'number' ? parsed.musicVolume : 0.45,
        typewriterSound:
          typeof parsed.typewriterSound === 'boolean'
            ? parsed.typewriterSound
            : true,
        textSpeed:
          parsed.textSpeed === 'slow' || parsed.textSpeed === 'fast'
            ? parsed.textSpeed
            : 'normal',
        textSize:
          parsed.textSize === 'sm' || parsed.textSize === 'lg'
            ? parsed.textSize
            : 'md',
        reducedMotion:
          typeof parsed.reducedMotion === 'boolean'
            ? parsed.reducedMotion
            : false,
      };
    }

    const rawV1 = localStorage.getItem(LEGACY_SETTINGS_KEY);
    if (!rawV1) return fallback;
    const legacy = JSON.parse(rawV1) as Partial<SavedSettings>;
    return {
      language: legacy.language === 'de' ? 'de' : 'en',
      audioEnabled:
        typeof legacy.audioEnabled === 'boolean' ? legacy.audioEnabled : true,
      audioVolume:
        typeof legacy.audioVolume === 'number' ? legacy.audioVolume : 0.85,
      musicEnabled: true,
      musicVolume: 0.45,
      typewriterSound:
        typeof legacy.typewriterSound === 'boolean'
          ? legacy.typewriterSound
          : true,
      textSpeed:
        legacy.textSpeed === 'slow' || legacy.textSpeed === 'fast'
          ? legacy.textSpeed
          : 'normal',
      textSize:
        legacy.textSize === 'sm' || legacy.textSize === 'lg'
          ? legacy.textSize
          : 'md',
      reducedMotion: false,
    };
  } catch {
    return fallback;
  }
}

export function saveSettings(settings: SavedSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function saveAutosave(state: GameState): void {
  try {
    const payload = {
      savedAt: new Date().toISOString(),
      state,
    };
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadAutosave(): { savedAt: string; state: GameState } | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: string; state: GameState };
    if (!parsed?.state?.currentNodeId) return null;
    return {
      savedAt: parsed.savedAt,
      state: hydrateSaveState(parsed.state),
    };
  } catch {
    return null;
  }
}

export function clearAutosave(): void {
  try {
    localStorage.removeItem(AUTOSAVE_KEY);
  } catch {
    // Ignore
  }
}

export function saveToSlot(
  slotId: string,
  state: GameState
): SaveSlotMetadata | null {
  try {
    const savedAt = new Date().toISOString();
    const payload = { savedAt, state };
    localStorage.setItem(
      `${SLOT_KEY_PREFIX}${slotId}`,
      JSON.stringify(payload)
    );
    return {
      slotId,
      savedAt,
      playerName: state.playerName,
      currentDate: state.currentDate,
      timePeriod: state.timePeriod,
      locationId: state.locationId,
      dayNumber: state.dayNumber,
    };
  } catch {
    return null;
  }
}

export function loadFromSlot(slotId: string): GameState | null {
  try {
    const raw = localStorage.getItem(`${SLOT_KEY_PREFIX}${slotId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: string; state: GameState };
    return parsed?.state ? hydrateSaveState(parsed.state) : null;
  } catch {
    return null;
  }
}

export function deleteSlot(slotId: string): void {
  try {
    localStorage.removeItem(`${SLOT_KEY_PREFIX}${slotId}`);
  } catch {
    // Ignore
  }
}

export function listSaveSlots(): Array<SaveSlotMetadata | null> {
  return MANUAL_SLOT_IDS.map((slotId) => {
    try {
      const raw = localStorage.getItem(`${SLOT_KEY_PREFIX}${slotId}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { savedAt: string; state: GameState };
      if (!parsed?.state) return null;
      return {
        slotId,
        savedAt: parsed.savedAt,
        playerName: parsed.state.playerName,
        currentDate: parsed.state.currentDate,
        timePeriod: parsed.state.timePeriod,
        locationId: parsed.state.locationId,
        dayNumber: parsed.state.dayNumber,
      };
    } catch {
      return null;
    }
  });
}
