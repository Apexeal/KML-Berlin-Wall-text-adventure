import { GameState } from '../types/game';

/**
 * Friedrich Weber's realistic East Berlin daily rhythm.
 * Works daytime shifts Monday–Friday (and occasional Saturday mornings),
 * spends most evenings with his wife Johanna and two children,
 * and is occasionally unavailable due to family obligations or late work.
 */
export function isFriedrichAvailableNow(state: GameState): boolean {
  if (!state.storyFlags?.met_friedrich) return false;
  if (
    state.storyFlags?.tunnel_window_missed ||
    state.storyFlags?.tunnel_closed_permanently
  ) {
    return false;
  }

  // When Michael confirms the tunnel is ready for one night only,
  // Friedrich makes sure you can reach him immediately.
  if (
    state.storyFlags?.tunnel_accepted &&
    state.storyFlags?.tunnel_wait_initialized &&
    state.dayNumber >= Number(state.storyFlags.tunnel_completion_day ?? 999)
  ) {
    return true;
  }

  // Day-of-week index starting Sunday Aug 27, 1961 (dayNumber 1 => Sunday)
  const dayOfWeek = (state.dayNumber - 1) % 7; // 0=Sun, 1=Mon..5=Fri, 6=Sat

  if (state.timePeriod === 'morning') {
    return false; // At work or getting family ready
  }

  if (state.timePeriod === 'afternoon') {
    // Working weekdays Mon–Fri (1..5); free Sat/Sun afternoons (6, 0) or alternating Wed
    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
      return state.dayNumber % 5 === 0; // Occasionally finishes early or runs a local errand
    }
    // Weekend family errands occasionally make him unavailable
    return state.dayNumber % 4 !== 0;
  }

  if (state.timePeriod === 'evening') {
    // Evenings: sometimes occupied with family dinner / children bedtime or late shift
    return state.dayNumber % 4 !== 2;
  }

  return false;
}

/**
 * Hidden friendship check for Friedrich Weber.
 * Never displayed numerically in UI. Requires multiple separate-day interactions,
 * genuine ordinary time together, and remembered family/life details.
 */
export function hasFriedrichFriendship(state: GameState): boolean {
  const friedrich = state.knownCharacters.find((c) => c.id === 'friedrich');
  if (!friedrich) return false;

  const interactions = Number(state.storyFlags?.friedrich_interactions ?? 0);
  const ordinaryHangs = Number(state.storyFlags?.friedrich_ordinary_hangs ?? 0);
  const metDay = Number(state.storyFlags?.friedrich_met_day ?? state.dayNumber);
  const rememberedPersonal =
    Boolean(state.storyFlags?.friedrich_remembered_family) ||
    Boolean(state.storyFlags?.friedrich_remembered_michael);

  return (
    friedrich.trust >= 52 &&
    interactions >= 3 &&
    ordinaryHangs >= 2 &&
    rememberedPersonal &&
    state.dayNumber - metDay >= 5
  );
}

/**
 * Checks whether Michael Weber in West Berlin has sent preliminary word
 * confirming the tunnel project is genuinely moving forward.
 */
export function isMichaelTunnelConfirmed(state: GameState): boolean {
  const metDay = Number(state.storyFlags?.friedrich_met_day ?? 999);
  return state.dayNumber >= 14 && state.dayNumber - metDay >= 6;
}

/**
 * Evaluates where the protagonist currently stands in the 2–4 week (14–28 day)
 * persisted waiting window once invited and accepted into Friedrich's circle.
 */
export function getTunnelWaitStatus(
  state: GameState
):
  | 'inactive'
  | 'before_update1'
  | 'update1_due'
  | 'before_update2'
  | 'update2_due'
  | 'silent_stretch'
  | 'delay_due'
  | 'waiting_final'
  | 'ready_final_night'
  | 'missed' {
  if (state.storyFlags?.tunnel_window_missed) return 'missed';
  if (
    !state.storyFlags?.tunnel_accepted ||
    !state.storyFlags?.tunnel_wait_initialized
  ) {
    return 'inactive';
  }

  const day = state.dayNumber;
  const completionDay = Number(state.storyFlags.tunnel_completion_day ?? 999);
  const update1Day = Number(state.storyFlags.tunnel_update1_day ?? 999);
  const update2Day = Number(state.storyFlags.tunnel_update2_day ?? 999);
  const update3Day = Number(state.storyFlags.tunnel_update3_day ?? 999);

  if (day >= completionDay && !state.storyFlags?.tunnel_ready_resolved) {
    return 'ready_final_night';
  }
  if (!state.storyFlags?.tunnel_update1_seen) {
    return day >= update1Day ? 'update1_due' : 'before_update1';
  }
  if (!state.storyFlags?.tunnel_update2_seen) {
    return day >= update2Day ? 'update2_due' : 'before_update2';
  }
  if (!state.storyFlags?.tunnel_update3_seen) {
    return day >= update3Day ? 'delay_due' : 'silent_stretch';
  }
  return 'waiting_final';
}
