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
    version: 5,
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
    officialAttention: 4,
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
      { ...LETTER_TEMPLATES.anna_aug16 },
      { ...LETTER_TEMPLATES.anna_aug08 },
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
  const routeAMissed =
    missed.has('route_over_the_wall') ||
    Boolean(state.storyFlags?.declined_hannes) ||
    (state.dayNumber >= 59 && !routeA.trustEstablished && !isLockedOutcome(routeA.outcome));
  const routeAScrutinyBlocked = attention >= 45;

  if (isLockedOutcome(routeA.outcome)) {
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
    if (routeA.discovered) routeA.outcome = 'locked_out';
    routeA.unavailableReason = {
      en: 'Hannes Kroll stepped back because official scrutiny around you grew too dangerous.',
      de: 'Hannes Kroll hat den Kontakt aus Vorsicht abgebrochen, da zu viel Verdacht auf dir liegt.',
    };
  } else if (routeA.discovered && !routeA.trustEstablished) {
    routeA.available = false;
    routeA.unavailableReason = {
      en: 'You still need to meet Hannes Kroll directly and earn his trust at the rail yard.',
      de: 'Du musst Hannes Kroll noch persönlich treffen und sein Vertrauen gewinnen.',
    };
  } else {
    routeA.available = Boolean(routeA.discovered && routeA.trustEstablished);
    routeA.unavailableReason = undefined;
  }

  // Route B: Im Kofferraum (Smuggled Out)
  const routeB = cloneRoute('smuggled_out');
  const routeBMissed =
    missed.has('route_smuggled_out') || Boolean(state.storyFlags?.martin_rejected);
  const routeBCompromised =
    attention >= 35 ||
    Boolean(state.storyFlags?.authority_visited_home) ||
    Boolean(state.storyFlags?.boettcher_antagonized && attention >= 25);

  if (isLockedOutcome(routeB.outcome)) {
    routeB.available = true;
  } else if (routeBMissed) {
    routeB.available = false;
    if (routeB.discovered) routeB.outcome = 'missed';
    routeB.unavailableReason = {
      en: 'Martin Brandt refused to risk his family after sensing hesitation or indiscretion.',
      de: 'Martin Brandt lehnte ab, seine Familie bei Unvorsichtigkeit zu gefährden.',
    };
  } else if (routeBCompromised) {
    routeB.available = false;
    if (routeB.discovered) routeB.outcome = 'locked_out';
    routeB.unavailableReason = {
      en: 'Official scrutiny around your name closed off Martin Brandt’s medical transport.',
      de: 'Wegen behördlicher Aufmerksamkeit in deinem Haus kommt Martin Brandts Transport nicht infrage.',
    };
  } else if (routeB.discovered && !routeB.trustEstablished) {
    routeB.available = false;
    routeB.unavailableReason = {
      en: 'Requires earning Martin Brandt’s confidence in private via Frau Lindner.',
      de: 'Erfordert ein vertrauliches Gespräch mit Martin Brandt über Frau Lindner.',
    };
  } else {
    routeB.available = Boolean(routeB.discovered && routeB.trustEstablished);
    routeB.unavailableReason = undefined;
  }

  // Route C: Der Tunnel (The Tunnel)
  const routeC = cloneRoute('the_tunnel');
  const routeCMissed =
    missed.has('route_the_tunnel') || Boolean(state.storyFlags?.heinrich_rejected);
  const routeCCompromised =
    attention >= 38 ||
    Boolean(state.storyFlags?.authority_visited_home && attention >= 30);

  if (isLockedOutcome(routeC.outcome)) {
    routeC.available = true;
  } else if (routeCMissed) {
    routeC.available = false;
    if (routeC.discovered) routeC.outcome = 'missed';
    routeC.unavailableReason = {
      en: 'The Friedrichshain tunnel circle did not admit you after trust broke down.',
      de: 'Der Friedrichshainer Tunnelkreis hat dich nach Vertrauensverlust nicht aufgenommen.',
    };
  } else if (routeCCompromised) {
    routeC.available = false;
    if (routeC.discovered) routeC.outcome = 'locked_out';
    routeC.unavailableReason = {
      en: 'Heinrich Voss could not endanger his digging crew while police attention remained high.',
      de: 'Heinrich Voss konnte seine Gruppe nicht gefährden, solange du unter Beobachtung stehst.',
    };
  } else if (routeC.discovered && !routeC.trustEstablished) {
    routeC.available = false;
    routeC.unavailableReason = {
      en: 'Requires attending the Friedrichshain gathering and earning Heinrich Voss’s trust.',
      de: 'Erfordert die Teilnahme am Treffen in Friedrichshain und Heinrich Voss’ Vertrauen.',
    };
  } else {
    routeC.available = Boolean(routeC.discovered && routeC.trustEstablished);
    routeC.unavailableReason = undefined;
  }

  // Route D: Der Drahtseilakt (The High Wire) — Requires Anna's direct agreement
  const routeD = cloneRoute('high_wire');
  const routeDMissed =
    missed.has('route_high_wire') ||
    Boolean(state.storyFlags?.anna_high_wire_declined);

  if (isLockedOutcome(routeD.outcome)) {
    routeD.available = true;
  } else if (routeDMissed) {
    routeD.available = false;
    if (routeD.discovered) routeD.outcome = 'missed';
    routeD.unavailableReason = {
      en: 'This fragile rooftop plan could not proceed without mutual agreement.',
      de: 'Dieses waghalsige Vorhaben kam ohne beiderseitige Zusage nicht zustande.',
    };
  } else if (annaTrust < 75 || annaCloseness < 75) {
    routeD.available = false;
    if (routeD.discovered) routeD.outcome = 'locked_out';
    routeD.unavailableReason = {
      en: 'Your correspondence and trust with Anna are not close enough to carry this risk together.',
      de: 'Vertrauen und Nähe zwischen dir und Anna reichen für dieses gemeinsame Risiko nicht aus.',
    };
  } else if (!annaHighWireAgreed) {
    routeD.available = false;
    if (routeD.discovered) {
      routeD.unavailableReason = {
        en: 'Requires writing directly to Anna through Aunt Hannelore’s relay and receiving her agreement.',
        de: 'Erfordert einen Brief an Anna über Tante Hannelore und Annas ausdrückliche Zusage.',
      };
    }
  } else {
    routeD.available = Boolean(
      routeD.discovered && routeD.trustEstablished && annaHighWireAgreed
    );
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
): { patterns: BehaviorPatterns; attention: number } {
  const nextPatterns = { ...patterns };
  let attention = currentAttention;

  for (const tag of tags) {
    nextPatterns[tag] += 1;
    const count = nextPatterns[tag];

    switch (tag) {
      case 'workAbsences':
        if (count === 1) attention += 1;
        else if (count === 2) attention += 6;
        else attention += 10;
        break;
      case 'borderInquiries':
        if (count === 1) attention += 2;
        else attention += 8;
        break;
      case 'lateCurfewCount':
        if (count === 1) attention += 2;
        else attention += 7;
        break;
      case 'suspiciousContacts':
        if (count === 1) attention += 2;
        else attention += 7;
        break;
      case 'unusualMailCount':
        if (count === 1) attention += 3;
        else attention += 9;
        break;
      case 'neighborConcerns':
        if (count === 1) attention += 2;
        else attention += 6;
        break;
      case 'compliantDays':
        attention = Math.max(2, attention - 2);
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

  if (activePatternCount >= 2 && tags.some((t) => t !== 'compliantDays')) {
    attention += 3;
  }

  return {
    patterns: nextPatterns,
    attention: Math.max(0, Math.min(100, attention)),
  };
}

function processMorningDeliveries(state: GameState): GameState {
  if (!state.pendingLetters || state.pendingLetters.length === 0) {
    return state;
  }

  const due = state.pendingLetters.filter(
    (item) => item.deliverOnDay <= state.dayNumber
  );
  if (due.length === 0) {
    return state;
  }

  const remaining = state.pendingLetters.filter(
    (item) => item.deliverOnDay > state.dayNumber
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
      next.letters.unshift({
        ...LETTER_TEMPLATES[delivery.letterId],
        date: next.currentDate,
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
        timePeriod: 'morning',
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
  return processMorningDeliveries(stepped);
}

function shouldPauseMultiDayAdvance(state: GameState): boolean {
  if (state.storyFlags.unread_mail_arrived) return true;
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
    state.dayNumber >= 50 &&
    !state.triggeredEventIds.includes('ev_oct_anna_letter')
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
  }

  if (effects.officialAttentionDelta !== undefined) {
    next.officialAttention = Math.max(
      0,
      Math.min(100, next.officialAttention + effects.officialAttentionDelta)
    );
  }

  if (effects.setFlags) {
    next.storyFlags = { ...next.storyFlags, ...effects.setFlags };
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
    const { characterId, trustDelta, addSharedInfo, setFlags } =
      effects.updateCharacterState;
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
        next.letters.unshift({
          ...template,
          date:
            template.direction === 'outgoing' ? next.currentDate : template.date,
        });
        existingIds.add(id);
        if (template.direction === 'outgoing') {
          next.annaProfile.lettersSentCount += 1;
          next.annaProfile.lastPlayerLetterDay = next.dayNumber;
        } else {
          next.annaProfile.lettersReceivedCount += 1;
          next.annaProfile.lastAnnaLetterDay = next.dayNumber;
        }
      } else if (id === 'player_postcard_reassure') {
        const repeatId = `${id}_day${next.dayNumber}_${next.letters.length}`;
        next.letters.unshift({
          ...template,
          id: repeatId,
          date: next.currentDate,
        });
        next.annaProfile.lettersSentCount += 1;
        next.annaProfile.lastPlayerLetterDay = next.dayNumber;
      }
    }
  }

  if (effects.scheduleLetter) {
    const { letterId, delayDays, journalId } = effects.scheduleLetter;
    const alreadyExists =
      next.letters.some((l) => l.id === letterId) ||
      next.pendingLetters.some((p) => p.letterId === letterId);
    if (!alreadyExists) {
      next.pendingLetters.push({
        letterId,
        deliverOnDay: next.dayNumber + delayDays,
        journalId,
      });
    }
  }

  if (effects.markLettersRead) {
    const readSet = new Set(effects.markLettersRead);
    next.letters = next.letters.map((l) =>
      readSet.has(l.id) ? { ...l, read: true } : l
    );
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
