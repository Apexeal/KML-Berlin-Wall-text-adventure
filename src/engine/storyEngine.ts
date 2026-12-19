import { ENDINGS } from '../data/endings';
import { MEMORY_TEMPLATES } from '../data/memories';
import {
  ANNA_PROFILE_TEMPLATE,
  CHARACTER_TEMPLATES,
  ITEM_TEMPLATES,
  JOURNAL_TEMPLATES,
  LETTER_TEMPLATES,
  LOCATIONS,
} from '../data/registries';
import { createInitialRoutes, RUMOR_TEMPLATES } from '../data/rumors';
import { getTunnelWaitStatus } from './tunnelHelpers';
import {
  getCarSmugglingWaitStatus,
  getGlobalHiddenHeat,
} from './carSmugglingHelpers';
import {
  applySlowHeatDecayOnDayAdvance,
  INITIAL_HEAT,
  MAX_HEAT,
  syncHeatThresholdJournal,
} from './heatSystem';
import { ensurePeriodicCorrespondenceScheduled } from './correspondenceManager';
import {
  BehaviorPatterns,
  BehaviorTag,
  DialogueLine,
  EscapeRouteId,
  GameState,
  HistoryEntry,
  Language,
  LocalizedText,
  RouteProgress,
  StoryChoice,
  StoryCondition,
  StoryEffect,
  StoryNode,
  TimePeriod,
} from '../types/game';

const PERIOD_ORDER: TimePeriod[] = ['morning', 'afternoon', 'evening', 'night'];
const PERIOD_DEFAULT_TIMES: Record<TimePeriod, string> = {
  morning: '06:30',
  afternoon: '13:30',
  evening: '18:15',
  night: '22:15',
};

export function createInitialState(
  playerName: string,
  language: Language = 'en',
  audioEnabled = true,
  audioVolume = 0.85
): GameState {
  const cleanName = playerName.trim() || 'Jakob';
  const startDate = '1961-08-27';

  return {
    version: 8,
    playerName: cleanName,
    playerAge: 20,
    currentDate: startDate,
    currentTime: '06:30',
    timePeriod: 'morning',
    dayNumber: 1,
    locationId: 'apartment',
    money: 42.5,
    transactions: [
      {
        id: 'init_savings',
        date: startDate,
        amount: 42.5,
        description: {
          en: 'Cash on hand (August wallet & drawer)',
          de: 'Bargeld in Geldbörse und Schublade',
        },
      },
    ],
    relationshipWithAnna: 82,
    annaProfile: {
      ...ANNA_PROFILE_TEMPLATE,
      discoveredFacts: [...ANNA_PROFILE_TEMPLATE.discoveredFacts],
      trust: 85,
      closeness: 82,
      promises: [],
      lastPlayerLetterDay: null,
      lastAnnaLetterDay: 1,
      lettersSentCount: 0,
      lettersReceivedCount: 2,
      flags: {},
    },
    unlockedMemories: [],
    officialAttention: INITIAL_HEAT,
    heatLastDecayDay: 1,
    quietOrdinaryDays: 0,
    behaviorPatterns: {
      workAbsences: 0,
      borderInquiries: 0,
      lateCurfewCount: 0,
      suspiciousContacts: 0,
      unusualMailCount: 0,
      compliantDays: 0,
      neighborConcerns: 0,
    },
    escapePreparation: 0,
    currentEscapeRoute: null,
    activeCampaign: null,
    campaignStage: null,
    endingId: null,
    endingCompleted: false,
    inventory: [
      { ...ITEM_TEMPLATES.personalausweis, acquiredDate: startDate },
      { ...ITEM_TEMPLATES.apartment_key, acquiredDate: startDate },
      { ...ITEM_TEMPLATES.anna_photo, acquiredDate: '1960-06-14' },
    ],
    knownCharacters: [
      {
        ...CHARACTER_TEMPLATES.anna,
        notes: [...CHARACTER_TEMPLATES.anna.notes],
        sharedInfo: [],
        flags: {},
        metDate: '1959-09-12',
      },
    ],
    discoveredInformation: [
      {
        ...JOURNAL_TEMPLATES.border_closed,
        date: startDate,
        timePeriod: 'morning',
      },
    ],
    rumors: [],
    routes: createInitialRoutes(),
    missedOpportunities: [],
    turningPointReached: false,
    letters: [
      {
        ...LETTER_TEMPLATES.anna_aug16,
        writtenDate: LETTER_TEMPLATES.anna_aug16.date,
        receivedDate: '1961-08-21',
      },
      {
        ...LETTER_TEMPLATES.anna_aug08,
        writtenDate: LETTER_TEMPLATES.anna_aug08.date,
        receivedDate: '1961-08-10',
      },
    ],
    pendingLetters: [],
    storyFlags: {},
    activitiesDoneToday: [],
    triggeredEventIds: [],
    eventLastDay: {},
    currentNodeId: 'opening_wake',
    history: [],
    language,
    audioEnabled,
    audioVolume,
    gameStarted: true,
  };
}

export function interpolateText(text: string, state: GameState): string {
  return text.replace(/\{\{playerName\}\}/g, state.playerName);
}

export function localize(
  text: LocalizedText,
  language: Language,
  state?: GameState
): string {
  const raw = text[language] ?? text.en;
  return state ? interpolateText(raw, state) : raw;
}

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const year = dt.getUTCFullYear();
  const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getWeekdayIndex(isoDate: string): number {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Sun, 6=Sat
}

export function isWeekday(isoDate: string): boolean {
  const day = getWeekdayIndex(isoDate);
  return day >= 1 && day <= 5;
}

export function formatWeekday(isoDate: string, language: Language): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-US', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(dt);
}

export function formatDisplayDate(isoDate: string, language: Language): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (language === 'de') {
    return new Intl.DateTimeFormat('de-DE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(dt);
  }
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function formatShortDate(isoDate: string, language: Language): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function formatDisplayTime(time24: string, language: Language): string {
  if (language === 'de') {
    return `${time24} Uhr`;
  }
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${mStr} ${suffix}`;
}

export function getLocationName(locationId: string): LocalizedText {
  return (
    LOCATIONS[locationId] ?? {
      en: 'East Berlin',
      de: 'Ost-Berlin',
    }
  );
}

export function getRelationshipDescriptor(
  value: number,
  language: Language
): string {
  if (value >= 80) {
    return language === 'de' ? 'Tief verbunden' : 'Steadfast';
  }
  if (value >= 60) {
    return language === 'de' ? 'Verbunden, unter Druck' : 'Close, strained';
  }
  if (value >= 40) {
    return language === 'de' ? 'Durch Distanz belastet' : 'Tested by distance';
  }
  return language === 'de' ? 'Entfremdet' : 'Fraying';
}

export function evaluateCondition(
  condition: StoryCondition | undefined,
  state: GameState
): boolean {
  if (!condition) return true;

  if (condition.timePeriods && !condition.timePeriods.includes(state.timePeriod)) {
    return false;
  }

  if (condition.minDay !== undefined && state.dayNumber < condition.minDay) {
    return false;
  }

  if (condition.maxDay !== undefined && state.dayNumber > condition.maxDay) {
    return false;
  }

  if (condition.exactDate && state.currentDate !== condition.exactDate) {
    return false;
  }

  if (condition.weekdaysOnly && !isWeekday(state.currentDate)) {
    return false;
  }

  if (condition.hasFlags) {
    for (const [key, expected] of Object.entries(condition.hasFlags)) {
      if (state.storyFlags[key] !== expected) return false;
    }
  }

  if (condition.notFlags) {
    for (const key of condition.notFlags) {
      if (state.storyFlags[key]) return false;
    }
  }

  if (condition.hasInventory) {
    const owned = new Set(state.inventory.map((i) => i.id));
    for (const id of condition.hasInventory) {
      if (!owned.has(id)) return false;
    }
  }

  if (condition.lacksInventory) {
    const owned = new Set(state.inventory.map((i) => i.id));
    for (const id of condition.lacksInventory) {
      if (owned.has(id)) return false;
    }
  }

  if (condition.minMoney !== undefined && state.money < condition.minMoney) {
    return false;
  }

  if (condition.maxMoney !== undefined && state.money > condition.maxMoney) {
    return false;
  }

  if (
    condition.minRelationship !== undefined &&
    state.relationshipWithAnna < condition.minRelationship
  ) {
    return false;
  }

  if (
    condition.maxRelationship !== undefined &&
    state.relationshipWithAnna > condition.maxRelationship
  ) {
    return false;
  }

  if (
    condition.minEscapePrep !== undefined &&
    state.escapePreparation < condition.minEscapePrep
  ) {
    return false;
  }

  if (
    condition.maxAttention !== undefined &&
    state.officialAttention > condition.maxAttention
  ) {
    return false;
  }

  if (
    condition.minAttention !== undefined &&
    state.officialAttention < condition.minAttention
  ) {
    return false;
  }

  if (condition.characterMinTrust) {
    for (const [charId, minTrust] of Object.entries(condition.characterMinTrust)) {
      const char = state.knownCharacters.find((c) => c.id === charId);
      if (!char || char.trust < minTrust) return false;
    }
  }

  if (condition.characterHasFlag) {
    const { characterId, flag, value } = condition.characterHasFlag;
    const char = state.knownCharacters.find((c) => c.id === characterId);
    if (!char) return false;
    if (value !== undefined) {
      if (char.flags[flag] !== value) return false;
    } else if (!char.flags[flag]) {
      return false;
    }
  }

  if (condition.characterHasSharedInfo) {
    const { characterId, infoId } = condition.characterHasSharedInfo;
    const char = state.knownCharacters.find((c) => c.id === characterId);
    if (!char || !char.sharedInfo.includes(infoId)) return false;
  }

  if (condition.hasMemory) {
    if (!state.unlockedMemories?.some((m) => m.id === condition.hasMemory)) {
      return false;
    }
  }

  if (condition.lacksMemory) {
    if (state.unlockedMemories?.some((m) => m.id === condition.lacksMemory)) {
      return false;
    }
  }

  if (
    condition.minAnnaTrust !== undefined &&
    (state.annaProfile?.trust ?? 80) < condition.minAnnaTrust
  ) {
    return false;
  }

  if (
    condition.minCloseness !== undefined &&
    (state.annaProfile?.closeness ?? state.relationshipWithAnna) <
      condition.minCloseness
  ) {
    return false;
  }

  if (condition.hasPromise) {
    const found = state.annaProfile?.promises.find(
      (p) => p.id === condition.hasPromise!.id
    );
    if (!found) return false;
    if (condition.hasPromise.status && found.status !== condition.hasPromise.status) {
      return false;
    }
  }

  if (condition.hasRumor) {
    if (!state.rumors?.some((r) => r.id === condition.hasRumor)) {
      return false;
    }
  }

  if (condition.lacksRumor) {
    if (state.rumors?.some((r) => r.id === condition.lacksRumor)) {
      return false;
    }
  }

  if (condition.routeDiscovered) {
    const evaluated = evaluateRouteAvailability(state);
    if (!evaluated[condition.routeDiscovered]?.discovered) {
      return false;
    }
  }

  if (condition.routeAvailable) {
    const evaluated = evaluateRouteAvailability(state);
    if (!evaluated[condition.routeAvailable]?.available) {
      return false;
    }
  }

  if (condition.notMissed) {
    if (state.missedOpportunities?.includes(condition.notMissed)) {
      return false;
    }
  }

  if (
    condition.notActivityToday &&
    state.activitiesDoneToday.includes(condition.notActivityToday)
  ) {
    return false;
  }

  if (
    condition.notTriggeredEvent &&
    state.triggeredEventIds.includes(condition.notTriggeredEvent)
  ) {
    return false;
  }

  if (condition.custom && !condition.custom(state)) {
    return false;
  }

  return true;
}

export function evaluateRouteAvailability(
  state: GameState
): Record<EscapeRouteId, RouteProgress> {
  const base = createInitialRoutes();
  const current = state.routes ?? base;
  const missed = new Set(state.missedOpportunities ?? []);
  const attention = state.officialAttention ?? 0;
  const annaTrust = state.annaProfile?.trust ?? 80;
  const annaCloseness =
    state.annaProfile?.closeness ?? state.relationshipWithAnna ?? 80;
  const annaHighWireAgreed = Boolean(
    state.annaProfile?.flags?.anna_high_wire_agreed ||
      state.storyFlags?.anna_high_wire_agreed
  );

  const cloneRoute = (id: EscapeRouteId): RouteProgress => ({
    ...base[id],
    ...(current[id] ?? {}),
    charactersIntroduced: [...(current[id]?.charactersIntroduced ?? [])],
    conversationsCompleted: [...(current[id]?.conversationsCompleted ?? [])],
    eventsCompleted: [...(current[id]?.eventsCompleted ?? [])],
  });

  const isLockedOutcome = (outcome: RouteProgress['outcome']) =>
    outcome === 'selected' ||
    outcome === 'escaped' ||
    outcome === 'caught' ||
    outcome === 'wall_falls';

  // Route A: Über die Mauer (Over the Wall)
  const routeA = cloneRoute('over_the_wall');
  const abandonedWallAttempt = Boolean(state.storyFlags?.chose_abandon_attempt);
  const klausAgreed = Boolean(state.storyFlags?.klaus_agreed_attempt);
  const hannesOnlyBlocked =
    Boolean(state.storyFlags?.declined_hannes) && !klausAgreed;
  const routeAMissed =
    missed.has('route_over_the_wall') ||
    abandonedWallAttempt ||
    hannesOnlyBlocked ||
    (state.dayNumber >= 59 &&
      !routeA.trustEstablished &&
      !klausAgreed &&
      !isLockedOutcome(routeA.outcome));
  const routeAScrutinyBlocked = false;

  if (abandonedWallAttempt) {
    routeA.available = false;
    routeA.outcome = 'missed';
    routeA.unavailableReason = {
      en: 'You stepped back from the northern border tracks after Klaus turned back at the meeting place.',
      de: 'Du bist nach Klaus’ Umkehr am Treffpunkt vom Fluchtversuch an den nördlichen Gleisen zurückgetreten.',
    };
  } else if (isLockedOutcome(routeA.outcome)) {
    routeA.available = true;
  } else if (routeAMissed) {
    routeA.available = false;
    if (routeA.discovered) routeA.outcome = 'missed';
    routeA.unavailableReason = {
      en: 'Masonry crews sealed the northern Pankow freight siding before arrangements were finalized.',
      de: 'Maurertrupps haben das nördliche Gütergleis in Pankow vermauert, bevor du dich festlegen konntest.',
    };
  } else if (routeAScrutinyBlocked) {
    routeA.available = false;
  } else if (routeA.discovered && !routeA.trustEstablished && !klausAgreed) {
    routeA.available = false;
    routeA.unavailableReason = {
      en: 'Requires finalizing trust at the northern siding or confirming plans with Klaus.',
      de: 'Erfordert Vertrauen am nördlichen Gleis oder eine klare Verabredung mit Klaus.',
    };
  } else {
    routeA.available = Boolean(
      routeA.discovered && (routeA.trustEstablished || klausAgreed)
    );
    routeA.unavailableReason =
      routeA.available && attention >= 28
        ? {
            en: 'Heightened patrol pressure around your name makes any crossing along the northern tracks far riskier.',
            de: 'Erhöhte Wachsamkeit rund um deinen Namen macht einen Übergang an den nördlichen Gleisen deutlich riskanter.',
          }
        : undefined;
  }

  // Route B: Im Kofferraum (Smuggled Out — Klaus Mechanic -> Thomas Berger)
  const routeB = cloneRoute('smuggled_out');
  const hiddenHeat = getGlobalHiddenHeat(state);
  const carAbandoned = Boolean(state.storyFlags?.car_smuggling_abandoned);
  const routeBMissed =
    missed.has('route_smuggled_out') ||
    carAbandoned ||
    Boolean(state.storyFlags?.martin_rejected);
  const routeBCompromised = false;
  const carOpportunityDay = Number(state.storyFlags?.car_opportunity_day ?? 999);
  const carReadyNow =
    Boolean(state.storyFlags?.car_opportunity_ready) ||
    (Boolean(state.storyFlags?.car_smuggling_waiting) &&
      Boolean(state.storyFlags?.car_wait_initialized) &&
      state.dayNumber >= carOpportunityDay) ||
    Boolean(state.storyFlags?.martin_meeting_resolved && !state.storyFlags?.martin_rejected);

  if (isLockedOutcome(routeB.outcome)) {
    routeB.available = true;
  } else if (routeBMissed) {
    routeB.available = false;
    if (routeB.discovered) routeB.outcome = 'missed';
    routeB.unavailableReason = {
      en: 'The vehicle crossing arrangement quietly collapsed after discretion broke down.',
      de: 'Die Fahrzeugvermittlung zerschlug sich nach zu viel Unvorsichtigkeit endgültig.',
    };
  } else if (routeBCompromised) {
    routeB.available = false;
  } else if (
    state.storyFlags?.car_smuggling_waiting &&
    !carReadyNow
  ) {
    routeB.discovered = true;
    routeB.trustEstablished = true;
    routeB.available = false;
    routeB.unavailableReason = {
      en: 'Waiting through uncertain days for Thomas Berger to send word that a vehicle opening exists.',
      de: 'Du wartest ungewisse Zeit auf Thomas Bergers Zeichen, dass ein Fahrzeugübergang bereitsteht.',
    };
  } else if (carReadyNow) {
    routeB.discovered = true;
    routeB.trustEstablished = true;
    routeB.available = true;
    routeB.unavailableReason =
      hiddenHeat >= 28
        ? {
            en: 'Checkpoint inspections are noticeably stricter while official attention stays elevated.',
            de: 'Die Kontrollen am Schlagbaum sind bei erhöhter Aufmerksamkeit merklich strenger.',
          }
        : undefined;
  } else if (routeB.discovered && !routeB.trustEstablished) {
    routeB.available = false;
    routeB.unavailableReason = {
      en: 'Requires accepting Klaus’s introduction and meeting Thomas Berger at the garage.',
      de: 'Erfordert das Treffen mit Thomas Berger in Klaus’ Werkstatt.',
    };
  } else {
    routeB.available = false;
    routeB.unavailableReason = undefined;
  }

  // Route C: Der Tunnel (The Tunnel — Strictly via Friedrich Weber & Michael Weber)
  const routeC = cloneRoute('the_tunnel');
  const routeCMissed =
    missed.has('route_the_tunnel') ||
    Boolean(state.storyFlags?.tunnel_declined) ||
    Boolean(state.storyFlags?.tunnel_closed_permanently) ||
    Boolean(state.storyFlags?.tunnel_window_missed) ||
    Boolean(state.storyFlags?.friedrich_opportunity_missed);
  const routeCCompromised = false;
  const tunnelAccepted = Boolean(state.storyFlags?.tunnel_accepted);
  const tunnelCompletionDay = Number(state.storyFlags?.tunnel_completion_day ?? 999);
  const tunnelReadyNow =
    Boolean(state.storyFlags?.tunnel_final_ready) ||
    (tunnelAccepted &&
      Boolean(state.storyFlags?.tunnel_wait_initialized) &&
      state.dayNumber >= tunnelCompletionDay);

  if (isLockedOutcome(routeC.outcome)) {
    routeC.available = true;
  } else if (routeCMissed) {
    routeC.available = false;
    if (routeC.discovered || state.storyFlags?.tunnel_reveal1_seen) {
      routeC.outcome = 'missed';
    }
    routeC.unavailableReason = state.storyFlags?.tunnel_window_missed
      ? {
          en: 'The tunnel stood ready for one night only, and that night has passed without you.',
          de: 'Der Tunnel stand nur eine einzige Nacht offen, und diese Nacht ist ohne dich verstrichen.',
        }
      : state.storyFlags?.tunnel_declined
        ? {
            en: 'You declined Friedrich Weber’s invitation, closing your place in the tunnel group for good.',
            de: 'Du hast Friedrich Webers Einladung abgelehnt – dein Platz in der Gruppe bleibt dauerhaft verschlossen.',
          }
        : {
            en: 'You never built the close trust with Friedrich Weber needed to learn of the tunnel in time.',
            de: 'Zwischen dir und Friedrich Weber entstand nicht rechtzeitig das tiefe Vertrauen für ein solches Geheimnis.',
          };
  } else if (routeCCompromised) {
    routeC.available = false;
  } else if (tunnelAccepted && !tunnelReadyNow) {
    routeC.discovered = true;
    routeC.trustEstablished = true;
    routeC.available = false;
    routeC.unavailableReason = {
      en: 'Friedrich’s brother Michael is coordinating work from West Berlin; you must wait through quiet weeks until final confirmation arrives.',
      de: 'Friedrichs Bruder Michael koordiniert den Bau von West-Berlin aus; erst nach seinem endgültigen Zeichen öffnet sich der Weg.',
    };
  } else if (tunnelAccepted && tunnelReadyNow) {
    routeC.discovered = true;
    routeC.trustEstablished = true;
    routeC.available = true;
    routeC.unavailableReason =
      attention >= 28
        ? {
            en: 'Patrol activity near Mitte makes slipping into the cellar far riskier under elevated suspicion.',
            de: 'Erhöhte Streifenpräsenz in Mitte macht den Gang zum Keller deutlich gefährlicher.',
          }
        : undefined;
  } else if (routeC.discovered && !routeC.trustEstablished) {
    routeC.available = false;
    routeC.unavailableReason = {
      en: 'Friedrich Weber has only hinted at a possibility; only deep mutual trust and confirmation from his brother in the West can open it.',
      de: 'Friedrich Weber hat erst vorsichtig etwas angedeutet – erst volles Vertrauen und Nachricht aus dem Westen können diesen Weg öffnen.',
    };
  } else {
    routeC.available = false;
    routeC.unavailableReason = undefined;
  }

  // Route D: Der Drahtseilakt — The Zipline Escape (Driven independently by Anna)
  const routeD = cloneRoute('high_wire');
  const routeDMissed =
    missed.has('route_high_wire') ||
    Boolean(state.storyFlags?.zipline_closed_permanently) ||
    Boolean(state.storyFlags?.zipline_rejected_idea) ||
    Boolean(state.storyFlags?.zipline_opportunity_declined) ||
    Boolean(state.storyFlags?.anna_high_wire_declined);
  const ziplineReady =
    Boolean(
      state.storyFlags?.zipline_final_letter_received &&
        state.storyFlags?.zipline_opportunity_accepted
    ) || annaHighWireAgreed;

  if (isLockedOutcome(routeD.outcome)) {
    routeD.available = true;
  } else if (routeDMissed) {
    routeD.available = false;
    if (routeD.discovered || state.storyFlags?.zipline_idea_revealed) {
      routeD.outcome = 'missed';
    }
    routeD.unavailableReason = {
      en: 'You asked Anna not to pursue the rooftop zipline plan, closing that possibility for good.',
      de: 'Du hast Anna gebeten, den Seilbahn-Plan nicht weiterzuverfolgen – dieser Weg bleibt endgültig geschlossen.',
    };
  } else if (!ziplineReady) {
    routeD.available = false;
    if (routeD.discovered) {
      routeD.unavailableReason = {
        en: 'Anna is still thinking through feasibility and preparation from West Berlin; only a confirmed final opportunity makes this route viable.',
        de: 'Anna prüft die Möglichkeiten noch von West-Berlin aus; erst mit ihrem endgültigen Angebot und deiner Zusage steht der Weg offen.',
      };
    }
  } else {
    routeD.available = Boolean(routeD.discovered && ziplineReady);
    routeD.trustEstablished = Boolean(ziplineReady);
    routeD.unavailableReason = undefined;
  }

  // Route E: Die Geduld (Patience) — Always available at the turning point, never auto-chosen
  const routeE = cloneRoute('patience');
  routeE.discovered = Boolean(
    routeE.discovered || state.turningPointReached || isLockedOutcome(routeE.outcome)
  );
  routeE.available = true;
  routeE.trustEstablished = true;
  routeE.unavailableReason = undefined;

  return {
    over_the_wall: routeA,
    smuggled_out: routeB,
    the_tunnel: routeC,
    high_wire: routeD,
    patience: routeE,
  };
}

/**
 * Hidden behavioral pattern model for Official Attention.
 * Evaluates patterns over time rather than punishing every isolated action.
 */
function applyBehaviorPatterns(
  patterns: BehaviorPatterns,
  currentAttention: number,
  tags: BehaviorTag[]
): { patterns: BehaviorPatterns; attention: number; drewSuspicion: boolean } {
  const nextPatterns = { ...patterns };
  let attention = currentAttention;
  let drewSuspicion = false;

  for (const tag of tags) {
    nextPatterns[tag] += 1;
    const count = nextPatterns[tag];

    switch (tag) {
      case 'workAbsences':
        drewSuspicion = true;
        if (count === 1) attention += 2;
        else if (count === 2) attention += 6;
        else attention += 10;
        break;
      case 'borderInquiries':
        drewSuspicion = true;
        if (count === 1) attention += 2;
        else attention += 8;
        break;
      case 'lateCurfewCount':
        drewSuspicion = true;
        if (count === 1) attention += 2;
        else attention += 7;
        break;
      case 'suspiciousContacts':
        drewSuspicion = true;
        if (count === 1) attention += 2;
        else attention += 7;
        break;
      case 'unusualMailCount':
        drewSuspicion = true;
        if (count === 1) attention += 3;
        else attention += 9;
        break;
      case 'neighborConcerns':
        drewSuspicion = true;
        if (count === 1) attention += 2;
        else attention += 6;
        break;
      case 'compliantDays':
        // Steady ordinary routines do NOT rapidly drop Heat on their own;
        // Heat only settles very slowly across multi-day quiet streaks.
        break;
    }
  }

  const activePatternCount = [
    nextPatterns.workAbsences >= 2,
    nextPatterns.borderInquiries >= 2,
    nextPatterns.lateCurfewCount >= 2,
    nextPatterns.suspiciousContacts >= 2,
    nextPatterns.unusualMailCount >= 2,
    nextPatterns.neighborConcerns >= 2,
  ].filter(Boolean).length;

  if (activePatternCount >= 2 && drewSuspicion) {
    attention += 3;
  }

  return {
    patterns: nextPatterns,
    attention: Math.max(0, Math.min(MAX_HEAT, attention)),
    drewSuspicion,
  };
}

function isDeliveryDue(
  delivery: { deliverOnDay: number; deliverPeriod?: TimePeriod },
  state: GameState
): boolean {
  if (delivery.deliverOnDay < state.dayNumber) return true;
  if (delivery.deliverOnDay > state.dayNumber) return false;
  if (!delivery.deliverPeriod) return true;
  return (
    PERIOD_ORDER.indexOf(state.timePeriod) >=
    PERIOD_ORDER.indexOf(delivery.deliverPeriod)
  );
}

/**
 * Delivers any scheduled Anna correspondence due at the current day & time period.
 * Letters are ALWAYS delivered regardless of global Heat level.
 */
export function processDueDeliveries(state: GameState): GameState {
  if (!state.pendingLetters || state.pendingLetters.length === 0) {
    return state;
  }

  const due = state.pendingLetters.filter((item) => isDeliveryDue(item, state));
  if (due.length === 0) {
    return state;
  }

  const remaining = state.pendingLetters.filter(
    (item) => !isDeliveryDue(item, state)
  );

  let next: GameState = {
    ...state,
    letters: [...state.letters],
    discoveredInformation: [...state.discoveredInformation],
    pendingLetters: remaining,
    storyFlags: { ...state.storyFlags },
  };

  const existingLetters = new Set(next.letters.map((l) => l.id));
  const existingJournals = new Set(
    next.discoveredInformation.map((j) => j.id)
  );

  for (const delivery of due) {
    if (!existingLetters.has(delivery.letterId) && LETTER_TEMPLATES[delivery.letterId]) {
      const tpl = LETTER_TEMPLATES[delivery.letterId];
      const writtenDate =
        tpl.writtenDate ?? addDaysToIsoDate(next.currentDate, -2);
      next.letters.unshift({
        ...tpl,
        date: next.currentDate,
        writtenDate,
        receivedDate: next.currentDate,
        read: false,
      });
      existingLetters.add(delivery.letterId);
      next.storyFlags[`new_letter_${delivery.letterId}`] = true;
      next.storyFlags.unread_mail_arrived = true;

      const updatedFacts = [...(next.annaProfile?.discoveredFacts ?? [])];
      const pushFact = (fact: LocalizedText) => {
        if (!updatedFacts.some((f) => f.en === fact.en)) {
          updatedFacts.push(fact);
        }
      };

      if (delivery.letterId === 'anna_aug29_relay') {
        pushFact({
          en: 'Found part-time work shelving books at a small shop near Savignyplatz so she is not a burden to Ursula’s parents.',
          de: 'Hat eine halbe Stelle in einer kleinen Buchhandlung am Savignyplatz gefunden, um Ursulas Eltern nicht zur Last zu fallen.',
        });
      } else if (delivery.letterId === 'anna_sep_charlottenburg') {
        pushFact({
          en: 'Misses her drawing pad left with her mother in Köpenick; Ursula’s father lent her a spare wool sweater for cool evenings.',
          de: 'Vermisst ihre Zeichenmappe bei ihrer Mutter in Köpenick; Ursulas Vater lieh ihr einen warmen Wollpullover.',
        });
      } else if (delivery.letterId === 'anna_hopes_future') {
        pushFact({
          en: 'Was trusted by Frau Kröger at the Savignyplatz bookshop to arrange the window display of art monographs.',
          de: 'Durfte bei Frau Kröger in der Buchhandlung am Savignyplatz das Schaufenster mit Kunstbänden gestalten.',
        });
      } else if (delivery.letterId === 'anna_oct_autumn_news') {
        pushFact({
          en: 'Spent October evenings learning to darn wool socks with Ursula’s mother while worrying over military vehicles near Friedrichstraße.',
          de: 'Verbrachte Oktoberabende damit, bei Ursulas Mutter Wollsocken zu stopfen, und sorgte sich über die Lage an der Friedrichstraße.',
        });
      } else if (delivery.letterId === 'anna_high_wire_reply') {
        pushFact({
          en: 'Directly agreed through Aunt Hannelore’s relay to stand ready on the western canal rooftop if you choose the High Wire.',
          de: 'Hat über Tante Hannelores Botenweg ausdrücklich zugesagt, auf der westlichen Seite für den Drahtseilakt bereitzustehen.',
        });
        next.storyFlags.anna_high_wire_agreed = true;
        const nextFlags = { ...(next.annaProfile?.flags ?? {}), anna_high_wire_agreed: true };
        next.annaProfile = {
          ...next.annaProfile,
          trust: Math.min(100, (next.annaProfile?.trust ?? 85) + 4),
          closeness: Math.min(100, (next.annaProfile?.closeness ?? 82) + 4),
          flags: nextFlags,
        };
        const currentRumors = [...(next.rumors ?? [])];
        const existingSpanIdx = currentRumors.findIndex(
          (r) => r.id === 'rumor_high_wire_agreed'
        );
        if (existingSpanIdx === -1 && RUMOR_TEMPLATES.rumor_high_wire_agreed) {
          currentRumors.push({
            ...RUMOR_TEMPLATES.rumor_high_wire_agreed,
            discoveredDate: next.currentDate,
            discoveredPeriod: 'morning',
          });
        }
        next.rumors = currentRumors;
        const baseRoutes = next.routes ?? createInitialRoutes();
        const hw = baseRoutes.high_wire;
        next.routes = {
          ...baseRoutes,
          high_wire: {
            ...hw,
            discovered: true,
            trustEstablished: true,
            available: true,
            eventsCompleted: Array.from(
              new Set([...(hw.eventsCompleted ?? []), 'anna_high_wire_agreed'])
            ),
          },
        };
      } else if (delivery.letterId === 'anna_tunnel_michael_reply') {
        pushFact({
          en: 'Reacted to news of Friedrich and Michael’s tunnel with trembling hope alongside deep fear of dark earth and border guards.',
          de: 'Reagierte auf die Nachricht über Friedrichs und Michaels Tunnel zugleich mit Hoffnung und ehrlicher Angst vor der Gefahr unter der Erde.',
        });
      } else if (delivery.letterId === 'anna_tunnel_waiting_reply') {
        pushFact({
          en: 'Reminded you during the long tunnel wait of your quiet patience together before August, promising to keep faith through silent weeks.',
          de: 'Erinnerte während der langen Wartezeit am Tunnel an eure gemeinsame Geduld vor dem August.',
        });
      } else if (delivery.letterId === 'anna_wall_klaus_reply') {
        pushFact({
          en: 'Felt deeply relieved hearing you had a loyal coworker like Klaus Richter to talk with after shifts.',
          de: 'Atmete spürbar auf, als sie erfuhr, dass du mit Klaus Richter einen verlässlichen Kollegen an deiner Seite hast.',
        });
      } else if (delivery.letterId === 'anna_car_wait_reply') {
        pushFact({
          en: 'Urged you to trust your instincts during the uncertain wait around the garage and never gamble everything on pride.',
          de: 'Bat dich, in der ungewissen Wartezeit rund um die Werkstatt deinem Gefühl zu vertrauen.',
        });
      } else if (delivery.letterId === 'anna_patience_reply') {
        pushFact({
          en: 'Promised to match your stubborn patience for as many seasons as separation lasted, keeping every letter safe since 1959.',
          de: 'Versprach denselben langen Atem für alle kommenden Jahreszeiten und bewahrt jeden Brief seit 1959 auf.',
        });
      } else if (delivery.letterId === 'anna_censor_warning_note') {
        pushFact({
          en: 'Noticed steam wrinkling on an envelope flap and warned firmly against mentioning patrols or tracks in open post.',
          de: 'Bemerkte Wasserdampfspuren am Umschlag und warnte eindringlich davor, Streifen oder Gleise in offener Post zu nennen.',
        });
      }

      next.annaProfile = {
        ...next.annaProfile,
        discoveredFacts: updatedFacts,
        lettersReceivedCount: (next.annaProfile?.lettersReceivedCount ?? 0) + 1,
        lastAnnaLetterDay: next.dayNumber,
      };
    }

    if (
      delivery.journalId &&
      !existingJournals.has(delivery.journalId) &&
      JOURNAL_TEMPLATES[delivery.journalId]
    ) {
      next.discoveredInformation.push({
        ...JOURNAL_TEMPLATES[delivery.journalId],
        date: next.currentDate,
        timePeriod: next.timePeriod,
      });
      existingJournals.add(delivery.journalId);
    }
  }

  return next;
}

function advanceSingleMorning(state: GameState): GameState {
  const stepped: GameState = {
    ...state,
    currentDate: addDaysToIsoDate(state.currentDate, 1),
    dayNumber: state.dayNumber + 1,
    timePeriod: 'morning',
    currentTime: '06:30',
    activitiesDoneToday: [],
    storyFlags: {
      ...state.storyFlags,
      wrote_letter_today: false,
    },
  };
  const decayed = applySlowHeatDecayOnDayAdvance(stepped, 1);
  const withScheduled = ensurePeriodicCorrespondenceScheduled(decayed);
  return syncHeatThresholdJournal(processDueDeliveries(withScheduled));
}

function shouldPauseMultiDayAdvance(state: GameState): boolean {
  if (state.storyFlags.unread_mail_arrived) return true;
  if (
    state.dayNumber >= 3 &&
    !state.triggeredEventIds.includes('ev_schumann_radio_broadcast')
  ) {
    return true;
  }
  if (state.dayNumber >= 6 && !state.triggeredEventIds.includes('ev_sept1_rent_due')) {
    return true;
  }
  if (
    state.dayNumber >= 10 &&
    !state.triggeredEventIds.includes('ev_historical_sept5_evictions')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 25 &&
    !state.triggeredEventIds.includes('ev_historical_sept20_defense_law')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 38 &&
    !state.triggeredEventIds.includes('ev_historical_oct03_hardening')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 42 &&
    state.storyFlags?.klaus_wants_escape &&
    !state.storyFlags?.klaus_stage5_resolved &&
    !state.triggeredEventIds.includes('ev_oct_klaus_decision')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 50 &&
    !state.triggeredEventIds.includes('ev_oct_anna_letter')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 8 &&
    !state.storyFlags?.zipline_hint_received &&
    !state.triggeredEventIds.includes('ev_zipline_letter_1')
  ) {
    return true;
  }
  const lastZipDay = Number(state.storyFlags?.zipline_last_letter_day ?? 0);
  if (
    state.dayNumber >= 15 &&
    state.storyFlags?.zipline_hint_received &&
    !state.storyFlags?.zipline_idea_revealed &&
    state.dayNumber - lastZipDay >= 6 &&
    !state.triggeredEventIds.includes('ev_zipline_letter_2')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 19 &&
    state.storyFlags?.zipline_rejected_idea &&
    state.storyFlags?.zipline_closed_permanently &&
    !state.storyFlags?.zipline_rejection_acknowledged &&
    state.dayNumber - lastZipDay >= 4 &&
    !state.triggeredEventIds.includes('ev_zipline_rejected_reply')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 21 &&
    state.storyFlags?.zipline_concern_expressed &&
    !state.storyFlags?.zipline_concern_revisit_done &&
    !state.storyFlags?.zipline_closed_permanently &&
    state.dayNumber - lastZipDay >= 5 &&
    !state.triggeredEventIds.includes('ev_zipline_concern_followup')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 27 &&
    state.storyFlags?.zipline_developing &&
    !state.storyFlags?.zipline_plan_concrete &&
    !state.storyFlags?.zipline_closed_permanently &&
    state.dayNumber - lastZipDay >= 5 &&
    !state.triggeredEventIds.includes('ev_zipline_letter_3')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 35 &&
    state.storyFlags?.zipline_plan_concrete &&
    !state.storyFlags?.zipline_progress_received &&
    !state.storyFlags?.zipline_closed_permanently &&
    state.dayNumber - lastZipDay >= 6 &&
    !state.triggeredEventIds.includes('ev_zipline_letter_4')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 43 &&
    state.storyFlags?.zipline_progress_received &&
    !state.storyFlags?.zipline_doubts_received &&
    !state.storyFlags?.zipline_closed_permanently &&
    state.dayNumber - lastZipDay >= 6 &&
    !state.triggeredEventIds.includes('ev_zipline_letter_5')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 53 &&
    state.storyFlags?.zipline_doubts_received &&
    !state.storyFlags?.zipline_opportunity_proposed &&
    !state.storyFlags?.zipline_closed_permanently &&
    state.dayNumber - lastZipDay >= 6 &&
    !state.triggeredEventIds.includes('ev_zipline_letter_6')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 58 &&
    state.storyFlags?.zipline_opportunity_accepted &&
    !state.storyFlags?.zipline_final_letter_received &&
    !state.storyFlags?.zipline_closed_permanently &&
    state.dayNumber - lastZipDay >= 4 &&
    !state.triggeredEventIds.includes('ev_zipline_letter_7')
  ) {
    return true;
  }
  const tunnelStatus = getTunnelWaitStatus(state);
  if (
    tunnelStatus === 'ready_final_night' &&
    !state.triggeredEventIds.includes('ev_tunnel_ready_window')
  ) {
    return true;
  }
  if (
    tunnelStatus === 'update1_due' &&
    !state.triggeredEventIds.includes('ev_tunnel_update_1')
  ) {
    return true;
  }
  if (
    tunnelStatus === 'update2_due' &&
    !state.triggeredEventIds.includes('ev_tunnel_update_2')
  ) {
    return true;
  }
  if (
    tunnelStatus === 'delay_due' &&
    !state.triggeredEventIds.includes('ev_tunnel_update_3')
  ) {
    return true;
  }
  const carStatus = getCarSmugglingWaitStatus(state);
  if (
    carStatus === 'opportunity_ready' &&
    !state.triggeredEventIds.includes('ev_thomas_opportunity_ready')
  ) {
    return true;
  }
  if (
    carStatus === 'financial_reveal_due' &&
    !state.triggeredEventIds.includes('ev_thomas_financial_reveal')
  ) {
    return true;
  }
  if (
    carStatus === 'comm1_due' &&
    !state.triggeredEventIds.includes('ev_car_comm_1')
  ) {
    return true;
  }
  if (
    carStatus === 'comm2_due' &&
    !state.triggeredEventIds.includes('ev_car_comm_2')
  ) {
    return true;
  }
  if (
    carStatus === 'comm3_due' &&
    !state.triggeredEventIds.includes('ev_car_comm_3')
  ) {
    return true;
  }
  if (
    state.dayNumber >= 62 &&
    !state.triggeredEventIds.includes('ev_turning_point_oct27')
  ) {
    return true;
  }
  if (
    !state.triggeredEventIds.includes('ev_authority_home_visit') &&
    state.dayNumber >= 3 &&
    (state.behaviorPatterns.workAbsences >= 2 ||
      (state.officialAttention >= 24 && state.behaviorPatterns.lateCurfewCount >= 1))
  ) {
    return true;
  }
  return false;
}

export function applyEffects(
  state: GameState,
  effects: StoryEffect | undefined
): GameState {
  if (!effects) return state;

  let next: GameState = {
    ...state,
    behaviorPatterns: { ...state.behaviorPatterns },
    transactions: [...(state.transactions ?? [])],
    annaProfile: {
      ...state.annaProfile,
      discoveredFacts: [...(state.annaProfile?.discoveredFacts ?? [])],
      promises: [...(state.annaProfile?.promises ?? [])],
      flags: { ...(state.annaProfile?.flags ?? {}) },
    },
    unlockedMemories: [...(state.unlockedMemories ?? [])],
    inventory: [...state.inventory],
    knownCharacters: state.knownCharacters.map((c) => ({
      ...c,
      notes: [...c.notes],
      sharedInfo: [...(c.sharedInfo ?? [])],
      flags: { ...(c.flags ?? {}) },
    })),
    discoveredInformation: [...state.discoveredInformation],
    rumors: [...(state.rumors ?? [])],
    routes: evaluateRouteAvailability(state),
    missedOpportunities: [...(state.missedOpportunities ?? [])],
    turningPointReached: state.turningPointReached ?? false,
    letters: state.letters.map((l) => ({ ...l })),
    pendingLetters: [...(state.pendingLetters ?? [])],
    storyFlags: { ...state.storyFlags },
    activitiesDoneToday: [...state.activitiesDoneToday],
    triggeredEventIds: [...(state.triggeredEventIds ?? [])],
    eventLastDay: { ...(state.eventLastDay ?? {}) },
  };

  if (effects.moneyDelta !== undefined && effects.moneyDelta !== 0) {
    const rounded = Math.round(effects.moneyDelta * 100) / 100;
    next.money = Math.max(0, Math.round((next.money + rounded) * 100) / 100);
    const label =
      effects.transactionLabel ??
      (rounded > 0
        ? { en: 'Wages / Income', de: 'Lohn / Einnahme' }
        : { en: 'Daily expense', de: 'Tagesausgabe' });
    next.transactions.unshift({
      id: `tx_${Date.now()}_${next.transactions.length}`,
      date: next.currentDate,
      amount: rounded,
      description: label,
    });
    if (next.transactions.length > 40) {
      next.transactions = next.transactions.slice(0, 40);
    }
  }

  if (effects.relationshipDelta !== undefined) {
    next.relationshipWithAnna = Math.max(
      0,
      Math.min(100, next.relationshipWithAnna + effects.relationshipDelta)
    );
    next.annaProfile.closeness = Math.max(
      0,
      Math.min(100, next.annaProfile.closeness + effects.relationshipDelta)
    );
  }

  if (effects.annaTrustDelta !== undefined) {
    next.annaProfile.trust = Math.max(
      0,
      Math.min(100, next.annaProfile.trust + effects.annaTrustDelta)
    );
  }

  if (effects.annaClosenessDelta !== undefined) {
    next.annaProfile.closeness = Math.max(
      0,
      Math.min(100, next.annaProfile.closeness + effects.annaClosenessDelta)
    );
    next.relationshipWithAnna = Math.max(
      0,
      Math.min(100, next.relationshipWithAnna + effects.annaClosenessDelta)
    );
  }

  if (effects.discoverAnnaFact) {
    const exists = next.annaProfile.discoveredFacts.some(
      (f) => f.en === effects.discoverAnnaFact!.en
    );
    if (!exists) {
      next.annaProfile.discoveredFacts.push(effects.discoverAnnaFact);
    }
  }

  if (effects.setAnnaFlags) {
    next.annaProfile.flags = { ...next.annaProfile.flags, ...effects.setAnnaFlags };
  }

  if (effects.addPromise) {
    const exists = next.annaProfile.promises.some(
      (p) => p.id === effects.addPromise!.id
    );
    if (!exists) {
      next.annaProfile.promises.push({
        id: effects.addPromise.id,
        description: effects.addPromise.description,
        madeDate: next.currentDate,
        status: 'active',
      });
    }
  }

  if (effects.resolvePromise) {
    next.annaProfile.promises = next.annaProfile.promises.map((p) =>
      p.id === effects.resolvePromise!.id
        ? { ...p, status: effects.resolvePromise!.status }
        : p
    );
  }

  if (effects.unlockMemories) {
    const existingMem = new Set(next.unlockedMemories.map((m) => m.id));
    for (const id of effects.unlockMemories) {
      if (!existingMem.has(id) && MEMORY_TEMPLATES[id]) {
        next.unlockedMemories.push({
          ...MEMORY_TEMPLATES[id],
          unlockedDate: next.currentDate,
        });
        existingMem.add(id);
      }
    }
  }

  if (effects.escapePrepDelta !== undefined) {
    next.escapePreparation = Math.max(
      0,
      Math.min(100, next.escapePreparation + effects.escapePrepDelta)
    );
  }

  if (effects.setEscapeRoute !== undefined) {
    next.currentEscapeRoute = effects.setEscapeRoute;
  }

  if (effects.behaviorTags && effects.behaviorTags.length > 0) {
    const updated = applyBehaviorPatterns(
      next.behaviorPatterns,
      next.officialAttention,
      effects.behaviorTags
    );
    next.behaviorPatterns = updated.patterns;
    next.officialAttention = updated.attention;
    if (updated.drewSuspicion) {
      next.quietOrdinaryDays = 0;
      next.storyFlags.suspicious_action_today = true;
    }
  }

  if (effects.officialAttentionDelta !== undefined) {
    next.officialAttention = Math.max(
      0,
      Math.min(MAX_HEAT, next.officialAttention + effects.officialAttentionDelta)
    );
    if (effects.officialAttentionDelta > 0) {
      next.quietOrdinaryDays = 0;
      next.storyFlags.suspicious_action_today = true;
    }
  }

  if (effects.setFlags) {
    next.storyFlags = { ...next.storyFlags, ...effects.setFlags };
  }

  if (effects.recordCurrentDayFlags) {
    for (const flagName of effects.recordCurrentDayFlags) {
      next.storyFlags[flagName] = next.dayNumber;
    }
  }

  if (effects.incrementFlagCounters) {
    for (const flagName of effects.incrementFlagCounters) {
      const currentVal = Number(next.storyFlags[flagName] ?? 0);
      next.storyFlags[flagName] = currentVal + 1;
    }
  }

  if (effects.initTunnelWait && !next.storyFlags.tunnel_wait_initialized) {
    // Roll random 14–28 day duration once and persist it in storyFlags so save/load never rerolls.
    const duration = 14 + Math.floor(Math.random() * 15);
    const startDay = next.dayNumber;
    const completionDay = startDay + duration;
    // Irregular update cadence: first two close together, followed by a quiet stretch and temporary delay.
    const update1Day = startDay + Math.max(2, Math.floor(duration * 0.16));
    const update2Day = Math.max(
      update1Day + 2,
      startDay + Math.max(4, Math.floor(duration * 0.28))
    );
    const update3Day = Math.max(
      update2Day + 5,
      completionDay - Math.max(3, Math.floor(duration * 0.2))
    );

    next.storyFlags.tunnel_wait_initialized = true;
    next.storyFlags.tunnel_wait_duration_days = duration;
    next.storyFlags.tunnel_wait_start_day = startDay;
    next.storyFlags.tunnel_completion_day = completionDay;
    next.storyFlags.tunnel_update1_day = update1Day;
    next.storyFlags.tunnel_update2_day = update2Day;
    next.storyFlags.tunnel_update3_day = update3Day;
  }

  if (
    effects.initCarSmugglingWait &&
    !next.storyFlags.car_wait_initialized
  ) {
    // Variable 11–23 day duration rolled once and persisted so save/load never rerolls.
    const duration = 11 + Math.floor(Math.random() * 13);
    const startDay = next.dayNumber;
    const opportunityDay = startDay + duration;

    // Shuffle all 3 communication methods (direct, klaus_relay, intermediary) so all 3 appear across irregular updates.
    const methods = ['intermediary', 'klaus_relay', 'direct'];
    for (let i = methods.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [methods[i], methods[j]] = [methods[j], methods[i]];
    }

    const comm1Day = startDay + 2 + Math.floor(Math.random() * 2);
    const comm2Day = comm1Day + 2 + Math.floor(Math.random() * 3);
    const revealDay = Math.min(
      opportunityDay - 3,
      Math.max(comm2Day + 2, startDay + Math.floor(duration * 0.62))
    );
    const comm3Day = Math.min(
      opportunityDay - 1,
      revealDay + 1 + Math.floor(Math.random() * 2)
    );

    next.storyFlags.car_wait_initialized = true;
    next.storyFlags.car_smuggling_waiting = true;
    next.storyFlags.car_wait_start_day = startDay;
    next.storyFlags.car_wait_duration_days = duration;
    next.storyFlags.car_opportunity_day = opportunityDay;
    next.storyFlags.car_comm_1_day = comm1Day;
    next.storyFlags.car_comm_1_method = methods[0];
    next.storyFlags.car_comm_2_day = comm2Day;
    next.storyFlags.car_comm_2_method = methods[1];
    next.storyFlags.car_financial_reveal_day = revealDay;
    next.storyFlags.car_comm_3_day = comm3Day;
    next.storyFlags.car_comm_3_method = methods[2];
    next.storyFlags.thomas_hostility = Boolean(next.storyFlags.thomas_hostility);
    next.storyFlags.thomas_betrayal_eligible = Boolean(
      next.storyFlags.thomas_betrayal_eligible
    );
    next.storyFlags.thomas_betrayal_occurred = false;
  }

  if (effects.resolveThomasBetrayalRoll) {
    // Strict rule: Thomas can NEVER deliberately betray unless protagonist confronted him (thomas_hostility === true).
    if (
      next.storyFlags.thomas_hostility === true &&
      next.storyFlags.thomas_betrayal_eligible === true
    ) {
      if (next.storyFlags.thomas_betrayal_rolled !== true) {
        const heat = getGlobalHiddenHeat(next);
        const betrayalProbability = heat >= 20 ? 0.55 : 0.35;
        next.storyFlags.thomas_betrayal_occurred =
          Math.random() < betrayalProbability;
        next.storyFlags.thomas_betrayal_rolled = true;
      }
    } else {
      next.storyFlags.thomas_betrayal_eligible = false;
      next.storyFlags.thomas_betrayal_occurred = false;
      next.storyFlags.thomas_betrayal_rolled = true;
    }
  }

  if (effects.addInventory) {
    const existingIds = new Set(next.inventory.map((i) => i.id));
    for (const id of effects.addInventory) {
      if (!existingIds.has(id) && ITEM_TEMPLATES[id]) {
        next.inventory.push({
          ...ITEM_TEMPLATES[id],
          acquiredDate: next.currentDate,
        });
        existingIds.add(id);
      }
    }
  }

  if (effects.removeInventory) {
    const toRemove = new Set(effects.removeInventory);
    next.inventory = next.inventory.filter((i) => !toRemove.has(i.id));
  }

  if (effects.unlockCharacters) {
    const existingIds = new Set(next.knownCharacters.map((c) => c.id));
    for (const id of effects.unlockCharacters) {
      if (!existingIds.has(id) && CHARACTER_TEMPLATES[id]) {
        next.knownCharacters.push({
          ...CHARACTER_TEMPLATES[id],
          notes: [...CHARACTER_TEMPLATES[id].notes],
          sharedInfo: [],
          flags: {},
          metDate: next.currentDate,
        });
        existingIds.add(id);
      }
    }
  }

  if (effects.appendCharacterNote) {
    const { characterId, note, trustDelta } = effects.appendCharacterNote;
    next.knownCharacters = next.knownCharacters.map((char) => {
      if (char.id !== characterId) return char;
      const alreadyHas = char.notes.some((n) => n.en === note.en);
      return {
        ...char,
        notes: alreadyHas ? char.notes : [...char.notes, note],
        trust:
          trustDelta !== undefined
            ? Math.max(-100, Math.min(100, char.trust + trustDelta))
            : char.trust,
        lastInteractionDay: next.dayNumber,
      };
    });
  }

  if (effects.updateCharacterState) {
    const updates = Array.isArray(effects.updateCharacterState)
      ? effects.updateCharacterState
      : [effects.updateCharacterState];
    for (const update of updates) {
      const { characterId, trustDelta, addSharedInfo, setFlags } = update;
      next.knownCharacters = next.knownCharacters.map((char) => {
        if (char.id !== characterId) return char;
        const mergedShared = Array.from(
          new Set([...(char.sharedInfo ?? []), ...(addSharedInfo ?? [])])
        );
        return {
          ...char,
          trust:
            trustDelta !== undefined
              ? Math.max(-100, Math.min(100, char.trust + trustDelta))
              : char.trust,
          sharedInfo: mergedShared,
          flags: setFlags ? { ...char.flags, ...setFlags } : char.flags,
          lastInteractionDay: next.dayNumber,
        };
      });
    }
  }

  if (effects.addJournalEntries) {
    const existingIds = new Set(next.discoveredInformation.map((j) => j.id));
    for (const id of effects.addJournalEntries) {
      if (!existingIds.has(id) && JOURNAL_TEMPLATES[id]) {
        next.discoveredInformation.push({
          ...JOURNAL_TEMPLATES[id],
          date: next.currentDate,
          timePeriod: next.timePeriod,
        });
        existingIds.add(id);
      }
    }
  }

  if (effects.unlockLetters) {
    const existingIds = new Set(next.letters.map((l) => l.id));
    for (const id of effects.unlockLetters) {
      const template = LETTER_TEMPLATES[id];
      if (!template) continue;
      if (!existingIds.has(id)) {
        const isOutgoing = template.direction === 'outgoing';
        const writtenDate = isOutgoing
          ? next.currentDate
          : template.writtenDate ?? addDaysToIsoDate(next.currentDate, -2);
        const receivedDate = next.currentDate;
        next.letters.unshift({
          ...template,
          date:
            isOutgoing || id.startsWith('anna_zipline_')
              ? next.currentDate
              : template.date,
          writtenDate,
          receivedDate,
        });
        existingIds.add(id);
        if (isOutgoing) {
          next.annaProfile.lettersSentCount += 1;
          next.annaProfile.lastPlayerLetterDay = next.dayNumber;
        } else {
          next.annaProfile.lettersReceivedCount += 1;
          next.annaProfile.lastAnnaLetterDay = next.dayNumber;
          next.storyFlags.unread_mail_arrived = true;
        }
      } else if (
        id === 'player_postcard_reassure' ||
        id === 'player_general_reassure_letter'
      ) {
        const repeatId = `${id}_day${next.dayNumber}_${next.letters.length}`;
        next.letters.unshift({
          ...template,
          id: repeatId,
          date: next.currentDate,
          writtenDate: next.currentDate,
          receivedDate: next.currentDate,
        });
        next.annaProfile.lettersSentCount += 1;
        next.annaProfile.lastPlayerLetterDay = next.dayNumber;
      }
    }
  }

  if (effects.scheduleLetter) {
    const { letterId, delayDays, deliverPeriod, journalId } =
      effects.scheduleLetter;
    const alreadyExists =
      next.letters.some((l) => l.id === letterId) ||
      next.pendingLetters.some((p) => p.letterId === letterId);
    if (!alreadyExists) {
      next.pendingLetters.push({
        letterId,
        deliverOnDay: next.dayNumber + delayDays,
        deliverPeriod,
        journalId,
      });
    }
  }

  if (effects.markLettersRead) {
    const readSet = new Set(effects.markLettersRead);
    next.letters = next.letters.map((l) =>
      readSet.has(l.id) ? { ...l, read: true } : l
    );
    const stillUnread = next.letters.some(
      (l) => l.direction === 'incoming' && !l.read
    );
    next.storyFlags.unread_mail_arrived = stillUnread;
  }

  if (effects.recordActivity) {
    if (!next.activitiesDoneToday.includes(effects.recordActivity)) {
      next.activitiesDoneToday.push(effects.recordActivity);
    }
  }

  if (effects.addRumors) {
    const existingRumors = new Set(next.rumors.map((r) => r.id));
    for (const rumorId of effects.addRumors) {
      if (!existingRumors.has(rumorId) && RUMOR_TEMPLATES[rumorId]) {
        next.rumors.push({
          ...RUMOR_TEMPLATES[rumorId],
          discoveredDate: next.currentDate,
          discoveredPeriod: next.timePeriod,
        });
        existingRumors.add(rumorId);
      }
    }
  }

  if (effects.upgradeRumor) {
    const { id, reliability } = effects.upgradeRumor;
    const idx = next.rumors.findIndex((r) => r.id === id);
    if (idx !== -1) {
      next.rumors[idx] = { ...next.rumors[idx], reliability };
    } else if (RUMOR_TEMPLATES[id]) {
      next.rumors.push({
        ...RUMOR_TEMPLATES[id],
        reliability,
        discoveredDate: next.currentDate,
        discoveredPeriod: next.timePeriod,
      });
    }
  }

  if (effects.markMissedOpportunity) {
    if (!next.missedOpportunities.includes(effects.markMissedOpportunity)) {
      next.missedOpportunities.push(effects.markMissedOpportunity);
    }
  }

  if (effects.updateRoute) {
    const upd = effects.updateRoute;
    const cur = next.routes[upd.routeId];
    if (cur) {
      next.routes[upd.routeId] = {
        ...cur,
        discovered: upd.discovered ?? cur.discovered,
        available: upd.available ?? cur.available,
        unavailableReason: upd.unavailableReason ?? cur.unavailableReason,
        trustEstablished: upd.trustEstablished ?? cur.trustEstablished,
        outcome: upd.outcome ?? cur.outcome,
        charactersIntroduced: upd.addCharacter
          ? Array.from(new Set([...cur.charactersIntroduced, upd.addCharacter]))
          : cur.charactersIntroduced,
        conversationsCompleted: upd.addConversation
          ? Array.from(new Set([...cur.conversationsCompleted, upd.addConversation]))
          : cur.conversationsCompleted,
        eventsCompleted: upd.addEvent
          ? Array.from(new Set([...cur.eventsCompleted, upd.addEvent]))
          : cur.eventsCompleted,
      };
    }
  }

  if (effects.setTurningPointReached !== undefined) {
    next.turningPointReached = effects.setTurningPointReached;
    if (effects.setTurningPointReached) {
      next.routes.patience = {
        ...next.routes.patience,
        discovered: true,
        available: true,
      };
    }
  }

  if (effects.markEventTriggered) {
    if (!next.triggeredEventIds.includes(effects.markEventTriggered)) {
      next.triggeredEventIds.push(effects.markEventTriggered);
    }
    next.eventLastDay[effects.markEventTriggered] = next.dayNumber;
  }

  if (effects.advanceDays && effects.advanceDays > 0) {
    for (let i = 0; i < effects.advanceDays; i++) {
      next = advanceSingleMorning(next);
      if (shouldPauseMultiDayAdvance(next)) {
        break;
      }
    }
  } else if (effects.advanceToNextMorning) {
    next = advanceSingleMorning(next);
  } else if (effects.advancePeriod) {
    const idx = PERIOD_ORDER.indexOf(next.timePeriod);
    if (idx === PERIOD_ORDER.length - 1) {
      next = advanceSingleMorning(next);
    } else {
      const nextPeriod = PERIOD_ORDER[idx + 1];
      next.timePeriod = nextPeriod;
      next.currentTime = PERIOD_DEFAULT_TIMES[nextPeriod];
      next = processDueDeliveries(next);
    }
  }

  if (effects.setDate) {
    next.currentDate = effects.setDate;
    const startMs = Date.UTC(1961, 7, 27);
    const [y, m, d] = effects.setDate.split('-').map(Number);
    const targetMs = Date.UTC(y, m - 1, d);
    next.dayNumber = Math.max(
      1,
      Math.floor((targetMs - startMs) / (1000 * 60 * 60 * 24)) + 1
    );
  }

  if (effects.setPeriod) {
    next.timePeriod = effects.setPeriod;
    if (!effects.setTime) {
      next.currentTime = PERIOD_DEFAULT_TIMES[effects.setPeriod];
    }
    next = processDueDeliveries(next);
  }

  if (effects.setTime) {
    next.currentTime = effects.setTime;
  }

  if (effects.setLocation) {
    next.locationId = effects.setLocation;
  }

  if (effects.setCampaign) {
    next.activeCampaign = effects.setCampaign.routeId;
    next.campaignStage = effects.setCampaign.stage;
    next.currentEscapeRoute = effects.setCampaign.routeId;
  }

  if (effects.setCampaignStage) {
    next.campaignStage = effects.setCampaignStage;
  }

  if (effects.clearCampaign) {
    next.activeCampaign = null;
    next.campaignStage = null;
    next.currentEscapeRoute = null;
  }

  if (effects.triggerEnding) {
    const ending = ENDINGS[effects.triggerEnding];
    if (ending) {
      next.endingId = ending.id;
      next.endingCompleted = true;
      next.activeCampaign = ending.routeId;
      next.campaignStage = `ending_${ending.id}`;

      const routeOutcome =
        ending.outcome === 'wall_falls'
          ? 'wall_falls'
          : ending.outcome === 'caught'
            ? 'caught'
            : 'escaped';

      if (next.routes[ending.routeId]) {
        next.routes[ending.routeId] = {
          ...next.routes[ending.routeId],
          discovered: true,
          available: true,
          outcome: routeOutcome,
        };
      }

      if (
        ending.journalEntryId &&
        JOURNAL_TEMPLATES[ending.journalEntryId] &&
        !next.discoveredInformation.some((j) => j.id === ending.journalEntryId)
      ) {
        next.discoveredInformation.push({
          ...JOURNAL_TEMPLATES[ending.journalEntryId],
          date: next.currentDate,
          timePeriod: next.timePeriod,
        });
      }
    }
  }

  next = syncHeatThresholdJournal(next);
  next.routes = evaluateRouteAvailability(next);
  return next;
}

export function resolveNodeParagraphs(
  node: StoryNode,
  state: GameState
): LocalizedText[] {
  return typeof node.paragraphs === 'function'
    ? node.paragraphs(state)
    : node.paragraphs;
}

export function resolveNodeDialogue(
  node: StoryNode,
  state: GameState
): DialogueLine[] {
  if (!node.dialogue) return [];
  return typeof node.dialogue === 'function'
    ? node.dialogue(state)
    : node.dialogue;
}

export function getVisibleChoices(
  node: StoryNode,
  state: GameState
): StoryChoice[] {
  return node.choices.filter((c) => evaluateCondition(c.condition, state));
}

export function advanceStoryNode(
  state: GameState,
  choice: StoryChoice,
  nodes: Record<string, StoryNode>
): GameState {
  const currentNode = nodes[state.currentNodeId];
  const currentParagraphs = currentNode
    ? resolveNodeParagraphs(currentNode, state)
    : [];
  const currentDialogue = currentNode
    ? resolveNodeDialogue(currentNode, state)
    : [];

  const historyEntry: HistoryEntry = {
    id: `${state.currentNodeId}_${Date.now()}_${state.history.length}`,
    date: state.currentDate,
    time: state.currentTime,
    timePeriod: state.timePeriod,
    locationName: getLocationName(state.locationId),
    paragraphs: currentParagraphs,
    dialogue: currentDialogue.length > 0 ? currentDialogue : undefined,
    chosenText: choice.text,
  };

  let nextState = applyEffects(state, choice.effects);
  const nextNodeId =
    typeof choice.nextNodeId === 'function'
      ? choice.nextNodeId(nextState)
      : choice.nextNodeId;

  const targetNode = nodes[nextNodeId];
  if (!targetNode) {
    return {
      ...nextState,
      history: [...nextState.history.slice(-30), historyEntry],
    };
  }

  if (targetNode.locationId) {
    nextState.locationId = targetNode.locationId;
  }
  if (targetNode.timePeriod) {
    nextState.timePeriod = targetNode.timePeriod;
  }
  if (targetNode.time) {
    nextState.currentTime = targetNode.time;
  }

  if (targetNode.onEnterEffects) {
    nextState = applyEffects(nextState, targetNode.onEnterEffects);
  }

  nextState.currentNodeId = nextNodeId;
  nextState.history = [...nextState.history.slice(-30), historyEntry];

  return nextState;
}
