import gameConfig from '../data/config/gameConfig.json';
import { ANNA_PROFILE_TEMPLATE, CHARACTER_TEMPLATES } from '../data/registries';
import { createInitialRoutes } from '../data/rumors';
import {
  GameState,
  Language,
  Letter,
  LocalizedText,
  SaveSlotMetadata,
  TextSize,
  TextSpeed,
} from '../types/game';
import { idbDeleteItem, idbGetItem, idbSetItem } from './indexedDbStorage';

const AUTOSAVE_KEY = 'flucht_autosave_v1';
const SLOT_KEY_PREFIX = 'flucht_slot_v1_';
const SETTINGS_KEY = 'flucht_settings_v2';
const LEGACY_SETTINGS_KEY = 'flucht_settings_v1';
export const MANUAL_SLOT_IDS = ['1', '2', '3'] as const;

export const CURRENT_SAVE_VERSION = gameConfig.saveVersion;
export const SAVE_EXPORT_FORMAT = gameConfig.saveFormat;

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

export interface StoredSaveEnvelope {
  savedAt: string;
  state: GameState;
}

export interface ExportedSaveFile {
  format: string;
  saveVersion: number;
  exportedAt: string;
  metadata: {
    playerName: string;
    currentDate: string;
    timePeriod: GameState['timePeriod'];
    locationId: string;
    dayNumber: number;
    activeCampaign: GameState['activeCampaign'];
    endingId: GameState['endingId'];
  };
  state: GameState;
}

function hydrateLetterRecord(letter: Letter): Letter {
  const baseDate = letter.date || gameConfig.startDate;
  return {
    ...letter,
    date: baseDate,
    writtenDate: letter.writtenDate ?? baseDate,
    receivedDate: letter.receivedDate ?? baseDate,
    read: typeof letter.read === 'boolean' ? letter.read : letter.direction === 'outgoing',
  };
}

/**
 * Safely hydrates Phase 1–8 saves with all current defaults so existing browser saves
 * and exported save files migrate seamlessly without losing progress.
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

  const hydratedLetters = (rawState.letters ?? []).map(hydrateLetterRecord);
  const preservedHeat =
    typeof rawState.officialAttention === 'number' &&
    !Number.isNaN(rawState.officialAttention)
      ? Math.max(0, Math.min(gameConfig.heat.maxHeat, rawState.officialAttention))
      : gameConfig.heat.initialBaseline;

  return {
    ...rawState,
    version: CURRENT_SAVE_VERSION,
    officialAttention: preservedHeat,
    heatLastDecayDay: rawState.heatLastDecayDay ?? rawState.dayNumber ?? 1,
    quietOrdinaryDays: rawState.quietOrdinaryDays ?? 0,
    activeCampaign: rawState.activeCampaign ?? null,
    campaignStage: rawState.campaignStage ?? null,
    endingId: rawState.endingId ?? null,
    endingCompleted: rawState.endingCompleted ?? false,
    transactions: rawState.transactions ?? [],
    letters: hydratedLetters,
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
      lettersSentCount: hydratedLetters.filter((l) => l.direction === 'outgoing').length,
      lettersReceivedCount: hydratedLetters.filter((l) => l.direction === 'incoming').length,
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
    // Ignore storage errors gracefully
  }
  void idbSetItem(SETTINGS_KEY, settings);
}

export function saveAutosave(state: GameState): void {
  const payload: StoredSaveEnvelope = {
    savedAt: new Date().toISOString(),
    state: hydrateSaveState(state),
  };
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore localStorage quota errors; IndexedDB still persists
  }
  void idbSetItem(AUTOSAVE_KEY, payload);
}

export function loadAutosave(): { savedAt: string; state: GameState } | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSaveEnvelope;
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
  void idbDeleteItem(AUTOSAVE_KEY);
}

export function saveToSlot(
  slotId: string,
  state: GameState
): SaveSlotMetadata | null {
  const savedAt = new Date().toISOString();
  const hydrated = hydrateSaveState(state);
  const payload: StoredSaveEnvelope = { savedAt, state: hydrated };
  const key = `${SLOT_KEY_PREFIX}${slotId}`;

  try {
    localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Continue to IndexedDB persistence
  }
  void idbSetItem(key, payload);

  return {
    slotId,
    savedAt,
    playerName: hydrated.playerName,
    currentDate: hydrated.currentDate,
    timePeriod: hydrated.timePeriod,
    locationId: hydrated.locationId,
    dayNumber: hydrated.dayNumber,
  };
}

export function loadFromSlot(slotId: string): GameState | null {
  try {
    const raw = localStorage.getItem(`${SLOT_KEY_PREFIX}${slotId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSaveEnvelope;
    return parsed?.state?.currentNodeId ? hydrateSaveState(parsed.state) : null;
  } catch {
    return null;
  }
}

export async function loadAutosaveAsync(): Promise<StoredSaveEnvelope | null> {
  const idb = await idbGetItem<StoredSaveEnvelope>(AUTOSAVE_KEY);
  if (idb?.state?.currentNodeId) {
    return {
      savedAt: idb.savedAt,
      state: hydrateSaveState(idb.state),
    };
  }
  return loadAutosave();
}

export async function loadFromSlotAsync(slotId: string): Promise<GameState | null> {
  const idb = await idbGetItem<StoredSaveEnvelope>(`${SLOT_KEY_PREFIX}${slotId}`);
  if (idb?.state?.currentNodeId) {
    return hydrateSaveState(idb.state);
  }
  return loadFromSlot(slotId);
}

export function deleteSlot(slotId: string): void {
  const key = `${SLOT_KEY_PREFIX}${slotId}`;
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore
  }
  void idbDeleteItem(key);
}

export function listSaveSlots(): Array<SaveSlotMetadata | null> {
  return MANUAL_SLOT_IDS.map((slotId) => {
    try {
      const raw = localStorage.getItem(`${SLOT_KEY_PREFIX}${slotId}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as StoredSaveEnvelope;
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

/**
 * Synchronizes IndexedDB and localStorage on boot so data saved in either store
 * is immediately available to synchronous UI components.
 */
export async function syncSaveStorageFromIndexedDB(): Promise<{
  autosave: StoredSaveEnvelope | null;
  slots: Array<SaveSlotMetadata | null>;
}> {
  try {
    const idbAuto = await idbGetItem<StoredSaveEnvelope>(AUTOSAVE_KEY);
    if (idbAuto?.state?.currentNodeId) {
      const hydrated = {
        savedAt: idbAuto.savedAt,
        state: hydrateSaveState(idbAuto.state),
      };
      try {
        localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(hydrated));
      } catch {
        // Ignore quota errors
      }
    } else {
      const localAuto = loadAutosave();
      if (localAuto) {
        await idbSetItem(AUTOSAVE_KEY, localAuto);
      }
    }

    for (const slotId of MANUAL_SLOT_IDS) {
      const key = `${SLOT_KEY_PREFIX}${slotId}`;
      const idbSlot = await idbGetItem<StoredSaveEnvelope>(key);
      if (idbSlot?.state?.currentNodeId) {
        const hydrated = {
          savedAt: idbSlot.savedAt,
          state: hydrateSaveState(idbSlot.state),
        };
        try {
          localStorage.setItem(key, JSON.stringify(hydrated));
        } catch {
          // Ignore quota errors
        }
      } else {
        const localSlot = loadFromSlot(slotId);
        if (localSlot) {
          await idbSetItem(key, {
            savedAt: new Date().toISOString(),
            state: localSlot,
          });
        }
      }
    }
  } catch {
    // Fallback cleanly to localStorage
  }

  return {
    autosave: loadAutosave(),
    slots: listSaveSlots(),
  };
}

export function hasAnySavedProgress(): boolean {
  if (loadAutosave()) return true;
  return listSaveSlots().some((s) => s !== null);
}

export function exportSaveToJson(state: GameState): {
  filename: string;
  jsonText: string;
  payload: ExportedSaveFile;
} {
  const hydrated = hydrateSaveState(state);
  const safeName = (hydrated.playerName || 'jakob')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-');
  const filename = `flucht-${safeName}-${hydrated.currentDate}-day${hydrated.dayNumber}.json`;
  const payload: ExportedSaveFile = {
    format: SAVE_EXPORT_FORMAT,
    saveVersion: CURRENT_SAVE_VERSION,
    exportedAt: new Date().toISOString(),
    metadata: {
      playerName: hydrated.playerName,
      currentDate: hydrated.currentDate,
      timePeriod: hydrated.timePeriod,
      locationId: hydrated.locationId,
      dayNumber: hydrated.dayNumber,
      activeCampaign: hydrated.activeCampaign,
      endingId: hydrated.endingId,
    },
    state: hydrated,
  };
  return {
    filename,
    jsonText: JSON.stringify(payload, null, 2),
    payload,
  };
}

export type SaveImportResult =
  | {
      ok: true;
      state: GameState;
      metadata: {
        playerName: string;
        currentDate: string;
        dayNumber: number;
      };
    }
  | {
      ok: false;
      error: LocalizedText;
    };

export function parseAndValidateSaveImport(rawText: string): SaveImportResult {
  if (!rawText || !rawText.trim()) {
    return {
      ok: false,
      error: {
        en: 'The selected file is empty.',
        de: 'Die ausgewählte Datei ist leer.',
      },
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error: {
        en: 'Invalid JSON file. Please choose an authentic FLUCHT save file.',
        de: 'Ungültige JSON-Datei. Bitte wähle eine gültige FLUCHT-Speicherdatei.',
      },
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      ok: false,
      error: {
        en: 'Unrecognized file structure.',
        de: 'Unbekannte Dateistruktur.',
      },
    };
  }

  const record = parsed as Record<string, unknown>;
  if (record.format !== SAVE_EXPORT_FORMAT) {
    return {
      ok: false,
      error: {
        en: 'This file is not a FLUCHT save export.',
        de: 'Diese Datei ist kein gültiger FLUCHT-Spielstandsexport.',
      },
    };
  }

  const version = record.saveVersion;
  if (
    typeof version !== 'number' ||
    !Number.isFinite(version) ||
    version < gameConfig.minSupportedSaveVersion ||
    version > CURRENT_SAVE_VERSION
  ) {
    return {
      ok: false,
      error: {
        en: 'Unsupported save file version.',
        de: 'Nicht unterstützte Speicherstand-Version.',
      },
    };
  }

  const candidate = record.state as Record<string, unknown> | undefined;
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
    return {
      ok: false,
      error: {
        en: 'Save data payload is missing or corrupted.',
        de: 'Die Spielstandsdaten fehlen oder sind beschädigt.',
      },
    };
  }

  const validDate =
    typeof candidate.currentDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(candidate.currentDate);
  const validNode =
    typeof candidate.currentNodeId === 'string' &&
    candidate.currentNodeId.trim().length > 0;
  const validDay =
    typeof candidate.dayNumber === 'number' &&
    Number.isFinite(candidate.dayNumber) &&
    candidate.dayNumber >= 1;
  const validName =
    typeof candidate.playerName === 'string' &&
    candidate.playerName.trim().length > 0;
  const validCollections =
    Array.isArray(candidate.letters) &&
    Array.isArray(candidate.inventory) &&
    Array.isArray(candidate.knownCharacters) &&
    typeof candidate.routes === 'object' &&
    candidate.routes !== null &&
    typeof candidate.storyFlags === 'object' &&
    candidate.storyFlags !== null;

  if (!validDate || !validNode || !validDay || !validName || !validCollections) {
    return {
      ok: false,
      error: {
        en: 'Save file failed integrity checks (missing required story fields).',
        de: 'Die Speicherdatei ist unvollständig oder beschädigt.',
      },
    };
  }

  const hydrated = hydrateSaveState(candidate as unknown as GameState);
  return {
    ok: true,
    state: hydrated,
    metadata: {
      playerName: hydrated.playerName,
      currentDate: hydrated.currentDate,
      dayNumber: hydrated.dayNumber,
    },
  };
}
