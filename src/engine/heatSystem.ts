import gameConfig from '../data/config/gameConfig.json';
import heatFeedback from '../data/config/heatFeedback.json';
import { GameState, JournalEntry, LocalizedText } from '../types/game';

export type HeatTier = 'low' | 'moderate' | 'high' | 'very_high';

export const INITIAL_HEAT = gameConfig.heat.initialBaseline;
export const MIN_HEAT_BASELINE = gameConfig.heat.minBaseline;
export const MAX_HEAT = gameConfig.heat.maxHeat;
export const QUIET_DECAY_INTERVAL_DAYS = gameConfig.heat.quietDecayIntervalDays;

/**
 * Single authoritative reader for the global hidden Heat state.
 * Reuses `officialAttention` (0..100) across all five campaigns.
 */
export function getGlobalHeat(state: GameState): number {
  const futureHeat = state.storyFlags?.global_heat;
  const raw =
    typeof futureHeat === 'number' && !Number.isNaN(futureHeat)
      ? futureHeat
      : (state.officialAttention ?? INITIAL_HEAT);
  return Math.max(0, Math.min(MAX_HEAT, raw));
}

export function setGlobalHeat(state: GameState, nextHeat: number): GameState {
  const clamped = Math.max(0, Math.min(MAX_HEAT, Math.round(nextHeat)));
  const nextFlags =
    typeof state.storyFlags?.global_heat === 'number'
      ? { ...state.storyFlags, global_heat: clamped }
      : state.storyFlags;
  return {
    ...state,
    officialAttention: clamped,
    storyFlags: nextFlags,
  };
}

export function adjustGlobalHeat(state: GameState, delta: number): GameState {
  const current = getGlobalHeat(state);
  const next = setGlobalHeat(state, current + delta);
  if (delta > 0) {
    return {
      ...next,
      quietOrdinaryDays: 0,
      storyFlags: {
        ...next.storyFlags,
        suspicious_action_today: true,
      },
    };
  }
  return next;
}

export function getHeatTier(heat: number): HeatTier {
  const { lowMax, moderateMax, highMax } = gameConfig.heat.tiers;
  if (heat <= lowMax) return 'low';
  if (heat <= moderateMax) return 'moderate';
  if (heat <= highMax) return 'high';
  return 'very_high';
}

/**
 * Applies VERY slow Heat decay over multi-day stretches of quiet, ordinary life.
 * Never drops Heat rapidly from a single night's sleep or one shift.
 */
export function applySlowHeatDecayOnDayAdvance(
  state: GameState,
  daysElapsed = 1
): GameState {
  const currentHeat = getGlobalHeat(state);
  const hadSuspiciousDay = Boolean(state.storyFlags?.suspicious_action_today);

  const clearedFlags = state.storyFlags?.suspicious_action_today
    ? { ...state.storyFlags, suspicious_action_today: false }
    : state.storyFlags;

  if (hadSuspiciousDay) {
    return {
      ...state,
      quietOrdinaryDays: 0,
      storyFlags: clearedFlags,
    };
  }

  let quietStreak = (state.quietOrdinaryDays ?? 0) + Math.max(1, daysElapsed);
  let nextHeat = currentHeat;
  let lastDecayDay = state.heatLastDecayDay ?? state.dayNumber;

  while (
    quietStreak >= QUIET_DECAY_INTERVAL_DAYS &&
    nextHeat > MIN_HEAT_BASELINE
  ) {
    quietStreak -= QUIET_DECAY_INTERVAL_DAYS;
    nextHeat = Math.max(MIN_HEAT_BASELINE, nextHeat - 1);
    lastDecayDay = state.dayNumber;
  }

  // Cap stored streak when already at baseline so later rises start fresh.
  if (nextHeat <= MIN_HEAT_BASELINE) {
    quietStreak = Math.min(quietStreak, QUIET_DECAY_INTERVAL_DAYS - 1);
  }

  const updatedFlags =
    typeof clearedFlags?.global_heat === 'number'
      ? { ...clearedFlags, global_heat: nextHeat }
      : clearedFlags;

  return {
    ...state,
    officialAttention: nextHeat,
    quietOrdinaryDays: quietStreak,
    heatLastDecayDay: lastDecayDay,
    storyFlags: updatedFlags,
  };
}

/**
 * Returns subtle, qualitative atmosphere cues based on current Heat tier.
 * Never displays numeric values or percentages.
 */
export function getHeatAtmosphericObservation(
  state: GameState
): LocalizedText | null {
  const tier = getHeatTier(getGlobalHeat(state));
  if (tier === 'low') return null;
  const pool = heatFeedback.tierObservations[tier];
  if (!pool || pool.length === 0) return null;
  const idx = (state.dayNumber + state.history.length) % pool.length;
  return pool[idx];
}

/**
 * Records qualitative journal entries when official suspicion crosses meaningful thresholds.
 */
export function syncHeatThresholdJournal(state: GameState): GameState {
  const tier = getHeatTier(getGlobalHeat(state));
  if (tier === 'low') return state;

  const existingIds = new Set(state.discoveredInformation.map((j) => j.id));
  const candidates: Array<keyof typeof heatFeedback.journalEntries> = [];

  if (tier === 'moderate' || tier === 'high' || tier === 'very_high') {
    candidates.push('heat_notice_moderate');
  }
  if (tier === 'high' || tier === 'very_high') {
    candidates.push('heat_notice_high');
  }
  if (tier === 'very_high') {
    candidates.push('heat_notice_very_high');
  }

  const additions: JournalEntry[] = [];
  for (const id of candidates) {
    if (!existingIds.has(id)) {
      const tpl = heatFeedback.journalEntries[id];
      additions.push({
        id,
        date: state.currentDate,
        timePeriod: state.timePeriod,
        category: 'observation',
        epistemicStatus: 'personal',
        title: tpl.title,
        body: tpl.body,
      });
      existingIds.add(id);
    }
  }

  if (additions.length === 0) return state;

  return {
    ...state,
    discoveredInformation: [...state.discoveredInformation, ...additions],
  };
}

export interface CampaignRiskOptions {
  campaign: 'over_the_wall' | 'smuggled_out' | 'the_tunnel' | 'high_wire';
  preparationBonus?: number;
  characterTrustBonus?: number;
  mistakePenalty?: number;
  rng?: () => number;
}

export interface CampaignRiskResult {
  caught: boolean;
  catchProbability: number;
  tier: HeatTier;
}

/**
 * Probabilistic Heat-influenced escape risk model shared across Campaigns A–D.
 * - High / Very High Heat substantially increases catch probability without automatic 100% failure.
 * - Low Heat lowers risk without guaranteeing 100% success.
 * - Player decisions, preparation, and character trust retain major decisive impact.
 */
export function resolveCampaignEscapeRisk(
  state: GameState,
  options: CampaignRiskOptions
): CampaignRiskResult {
  const heat = getGlobalHeat(state);
  const tier = getHeatTier(heat);
  const baseByTier = gameConfig.heat.campaignBaseCatchProbability;
  const baseProb = baseByTier[tier];

  const prepScale = Math.min(0.08, (state.escapePreparation ?? 0) * 0.0014);
  const authorityVisitPenalty = state.storyFlags?.authority_visited_home
    ? 0.08
    : 0;
  const rawProb =
    baseProb +
    authorityVisitPenalty +
    (options.mistakePenalty ?? 0) -
    (options.preparationBonus ?? 0) -
    (options.characterTrustBonus ?? 0) -
    prepScale;

  const minP = gameConfig.heat.clampedCatchProbability.min;
  const maxP = gameConfig.heat.clampedCatchProbability.max;
  const catchProbability = Math.max(minP, Math.min(maxP, rawProb));

  const roll = options.rng ? options.rng() : Math.random();
  return {
    caught: roll < catchProbability,
    catchProbability,
    tier,
  };
}
