import gameConfig from '../data/config/gameConfig.json';
import { getGlobalHeat, getHeatTier } from './heatSystem';
import {
  GameState,
  Language,
  LocalizedText,
  ScheduledLetterDelivery,
  TimePeriod,
} from '../types/game';

const PERIODIC_LETTER_POOL: Array<{
  id: string;
  preferredPeriod: TimePeriod;
  highHeatOnly?: boolean;
}> = [
  { id: 'anna_corr_savignyplatz_autumn', preferredPeriod: 'afternoon' },
  { id: 'anna_corr_rain_jacket', preferredPeriod: 'evening' },
  { id: 'anna_corr_winter_books', preferredPeriod: 'morning' },
  { id: 'anna_corr_high_heat_note', preferredPeriod: 'evening', highHeatOnly: true },
];

const DELIVERY_PERIOD_CYCLE: TimePeriod[] = ['afternoon', 'evening', 'morning'];

export function pickFlexibleDeliveryPeriod(
  dayNumber: number,
  seedOffset = 0
): TimePeriod {
  return DELIVERY_PERIOD_CYCLE[(dayNumber + seedOffset) % DELIVERY_PERIOD_CYCLE.length];
}

/**
 * Ensures Anna keeps sending ordinary, human correspondence across ALL five campaigns
 * whenever enough days have passed—even during quiet weeks or at maximum Heat.
 * Anna's letters are NEVER blocked or deleted by Heat.
 */
export function ensurePeriodicCorrespondenceScheduled(
  state: GameState
): GameState {
  // Don't schedule periodic noise during active epilogue endings or the final 1966–1989 jumps
  if (state.endingId || state.dayNumber > 61) {
    return state;
  }

  const minInterval = gameConfig.correspondence.minimumLetterIntervalDays;
  const lastAnnaDay = state.annaProfile?.lastAnnaLetterDay ?? 1;
  const daysSinceLast = state.dayNumber - lastAnnaDay;
  if (daysSinceLast < minInterval) {
    return state;
  }

  // Respect an already queued incoming letter from Anna
  if (state.pendingLetters && state.pendingLetters.length > 0) {
    return state;
  }

  const ownedIds = new Set(state.letters.map((l) => l.id));
  const heatTier = getHeatTier(getGlobalHeat(state));
  const elevatedHeat = heatTier === 'high' || heatTier === 'very_high';

  const candidate =
    (elevatedHeat &&
    !ownedIds.has('anna_corr_high_heat_note')
      ? PERIODIC_LETTER_POOL.find((p) => p.id === 'anna_corr_high_heat_note')
      : undefined) ??
    PERIODIC_LETTER_POOL.find(
      (p) => !p.highHeatOnly && !ownedIds.has(p.id)
    );

  if (!candidate) {
    return state;
  }

  const queued: ScheduledLetterDelivery = {
    letterId: candidate.id,
    deliverOnDay: state.dayNumber + 1,
    deliverPeriod: candidate.preferredPeriod,
    journalId: 'anna_periodic_correspondence_note',
  };

  return {
    ...state,
    pendingLetters: [...state.pendingLetters, queued],
  };
}

/**
 * Detects whether correspondence-linked Heat risk should trigger a postal inspection event.
 * Never suppresses or destroys Anna's mail—only raises hidden Heat & adds qualitative evidence.
 */
export function shouldTriggerPostalInspection(state: GameState): boolean {
  if (state.triggeredEventIds.includes('ev_postal_inspection_letter')) {
    return false;
  }
  return Boolean(
    state.storyFlags?.letter_written_risky_urgent ||
      (state.storyFlags?.letter_written_direct &&
        (state.behaviorPatterns?.unusualMailCount ?? 0) >= 2)
  );
}

/**
 * Returns a subtle contextual note reflecting Anna's awareness of shared memories,
 * promises, or the protagonist's current situation/Heat tier—never showing numbers.
 */
export function getContextualAnnaLetterNote(
  state: GameState
): LocalizedText | null {
  const heatTier = getHeatTier(getGlobalHeat(state));
  if (
    state.storyFlags?.authority_visited_home ||
    heatTier === 'high' ||
    heatTier === 'very_high'
  ) {
    return {
      en: 'A careful crease at the bottom edge suggests Anna chose every phrase with extra caution in case someone steamed open the envelope.',
      de: 'Eine besonders vorsichtige Faltung lässt erkennen, dass Anna jedes Wort behutsam wählte, falls der Umschlag kontrolliert würde.',
    };
  }

  const brokenSteady = state.annaProfile?.promises.some(
    (p) => p.id === 'promise_stay_steady' && p.status === 'broken'
  );
  if (brokenSteady) {
    return {
      en: 'You catch the quieter worry tucked beneath her ordinary bookshop lines—she still remembers your promise to stay clear of reckless risks.',
      de: 'Zwischen den ruhigen Zeilen über die Buchhandlung spürst du ihre stille Sorge um dein Versprechen, keine unnötigen Risiken einzugehen.',
    };
  }

  const hasMemory = state.unlockedMemories.some(
    (m) =>
      m.id === 'mem_mueggelsee_photo' ||
      m.id === 'mem_bookshop_umbrella' ||
      m.id === 'mem_anniversary_sept'
  );
  if (hasMemory) {
    return {
      en: 'Even inside an ordinary envelope, her small private jokes and shared memories tie the room straight back to your summers together.',
      de: 'Selbst in einem unscheinbaren Umschlag verbinden ihre kleinen Andeutungen und Erinnerungen das Zimmer sofort wieder mit euren gemeinsamen Sommern.',
    };
  }

  return null;
}

export function getUnreadIncomingLetters(state: GameState) {
  return (state.letters ?? []).filter(
    (l) => l.direction === 'incoming' && !l.read
  );
}

export function hasUnreadIncomingLetters(state: GameState): boolean {
  return getUnreadIncomingLetters(state).length > 0;
}

export function getWrittenDate(
  writtenDate: string | undefined,
  fallbackDate: string
): string {
  return writtenDate && writtenDate.trim().length > 0 ? writtenDate : fallbackDate;
}

export function getReceivedDate(
  receivedDate: string | undefined,
  fallbackDate: string
): string {
  return receivedDate && receivedDate.trim().length > 0
    ? receivedDate
    : fallbackDate;
}

export function getLetterDirectionLabel(
  direction: 'incoming' | 'outgoing',
  language: Language
): string {
  if (direction === 'incoming') {
    return language === 'de' ? 'Empfangen' : 'Received';
  }
  return language === 'de' ? 'Gesendet' : 'Sent';
}
