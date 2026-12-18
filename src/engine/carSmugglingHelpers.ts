import { GameState } from '../types/game';
import { getGlobalHeat } from './heatSystem';

/**
 * Unified accessor for the global hidden Heat / official suspicion value.
 * Reuses the existing hidden `officialAttention` variable (0..100) without creating
 * a competing suspicion meter or exposing any numeric Heat readout to the player.
 */
export function getGlobalHiddenHeat(state: GameState): number {
  return getGlobalHeat(state);
}

function isWeekdayIso(isoDate: string): boolean {
  const [y, m, d] = isoDate.split('-').map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return day >= 1 && day <= 5;
}

/**
 * Klaus Richter (Garage Mechanic) daily schedule:
 * - Always reachable once he promised to introduce Thomas at his garage,
 *   or when the final opportunity is ready.
 * - On weekday afternoons he is frequently out on a parts delivery or under an overhaul
 *   (unavailable unless dayNumber % 4 === 0).
 * - Available most evenings, nights, and weekends.
 */
export function isGarageKlausAvailableNow(state: GameState): boolean {
  if (
    state.storyFlags?.car_opportunity_ready ||
    (state.storyFlags?.klaus_mech_offer_accepted &&
      !state.storyFlags?.thomas_first_meeting_done)
  ) {
    return true;
  }

  const weekday = isWeekdayIso(state.currentDate);
  if (weekday && state.timePeriod === 'afternoon' && state.dayNumber % 4 !== 0) {
    return false;
  }

  if (weekday && state.timePeriod === 'morning' && state.dayNumber % 3 === 1) {
    return false;
  }

  return true;
}

/**
 * Hidden friendship check for mechanic Klaus Richter.
 * Requires separate interactions across days, ordinary conversations unrelated to escaping,
 * and sufficient trust in the existing relationship system.
 */
export function hasGarageKlausFriendship(state: GameState): boolean {
  if (!state.storyFlags?.met_klaus_mechanic) return false;
  if (state.storyFlags?.car_smuggling_abandoned) return false;

  const klaus = state.knownCharacters.find((c) => c.id === 'klaus_mechanic');
  const trust = klaus?.trust ?? 0;
  const interactions = Number(state.storyFlags.klaus_mech_interactions ?? 0);
  const ordinaryHangs = Number(state.storyFlags.klaus_mech_ordinary_hangs ?? 0);
  const metDay = Number(state.storyFlags.klaus_mech_met_day ?? 999);
  const daysElapsed = state.dayNumber - metDay;

  return (
    interactions >= 3 &&
    ordinaryHangs >= 2 &&
    daysElapsed >= 5 &&
    trust >= 58
  );
}

/**
 * If the player initially declined Klaus's serious offer, they are NOT permanently locked out.
 * Once sufficient trust remains and a couple of days pass, they can reopen the topic.
 */
export function canReopenGarageKlausOffer(state: GameState): boolean {
  if (!state.storyFlags?.klaus_mech_offer_declined) return false;
  if (state.storyFlags?.klaus_mech_offer_accepted) return false;
  if (state.storyFlags?.thomas_first_meeting_done) return false;

  const klaus = state.knownCharacters.find((c) => c.id === 'klaus_mechanic');
  const trust = klaus?.trust ?? 0;
  const declinedDay = Number(state.storyFlags.klaus_mech_declined_day ?? 999);
  return trust >= 60 && state.dayNumber - declinedDay >= 2;
}

export type CarSmugglingWaitStatus =
  | 'not_started'
  | 'waiting_quiet'
  | 'comm1_due'
  | 'comm2_due'
  | 'financial_reveal_due'
  | 'comm3_due'
  | 'opportunity_ready'
  | 'completed';

export function getCarSmugglingWaitStatus(
  state: GameState
): CarSmugglingWaitStatus {
  const flags = state.storyFlags ?? {};
  if (!flags.car_smuggling_waiting || !flags.car_wait_initialized) {
    return 'not_started';
  }
  if (flags.car_opportunity_resolved) {
    return 'completed';
  }

  const oppDay = Number(flags.car_opportunity_day ?? 999);
  if (flags.car_opportunity_ready || state.dayNumber >= oppDay) {
    return 'opportunity_ready';
  }

  const comm3Day = Number(flags.car_comm_3_day ?? 999);
  if (
    flags.thomas_financial_revealed &&
    !flags.car_comm_3_seen &&
    state.dayNumber >= comm3Day
  ) {
    return 'comm3_due';
  }

  const revealDay = Number(flags.car_financial_reveal_day ?? 999);
  if (!flags.thomas_financial_revealed && state.dayNumber >= revealDay) {
    return 'financial_reveal_due';
  }

  const comm2Day = Number(flags.car_comm_2_day ?? 999);
  if (!flags.car_comm_2_seen && state.dayNumber >= comm2Day) {
    return 'comm2_due';
  }

  const comm1Day = Number(flags.car_comm_1_day ?? 999);
  if (!flags.car_comm_1_seen && state.dayNumber >= comm1Day) {
    return 'comm1_due';
  }

  return 'waiting_quiet';
}
