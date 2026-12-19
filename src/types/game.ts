export type Language = 'en' | 'de';

export type TextSpeed = 'slow' | 'normal' | 'fast';
export type TextSize = 'sm' | 'md' | 'lg';

export type TimePeriod = 'morning' | 'afternoon' | 'evening' | 'night';

export interface LocalizedText {
  en: string;
  de: string;
}

export interface DialogueAudioFiles {
  en?: string;
  de?: string;
}

export interface DialogueLine {
  id: string;
  speaker: LocalizedText;
  text: LocalizedText;
  audio?: DialogueAudioFiles;
}

export interface BehaviorPatterns {
  workAbsences: number;
  borderInquiries: number;
  lateCurfewCount: number;
  suspiciousContacts: number;
  unusualMailCount: number;
  compliantDays: number;
  neighborConcerns: number;
}

export type BehaviorTag = keyof BehaviorPatterns;

export interface InventoryItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  acquiredDate: string;
  category: 'document' | 'personal' | 'supply' | 'note';
}

export interface KnownCharacter {
  id: string;
  name: string;
  role: LocalizedText;
  location: LocalizedText;
  motivation?: LocalizedText;
  personality?: LocalizedText;
  scheduleHint?: LocalizedText;
  connections?: string[];
  knownOpportunities?: string[];
  notes: LocalizedText[];
  trust: number; // -100 to 100
  metDate: string;
  sharedInfo: string[];
  flags: Record<string, boolean | string | number>;
  lastInteractionDay?: number;
}

export type JournalCategory =
  | 'event'
  | 'historical'
  | 'rumor'
  | 'decision'
  | 'correspondence'
  | 'contact'
  | 'observation'
  | 'border';

export type EpistemicStatus = 'confirmed' | 'rumor' | 'personal';

export interface JournalEntry {
  id: string;
  date: string;
  timePeriod: TimePeriod;
  category: JournalCategory;
  epistemicStatus: EpistemicStatus;
  title: LocalizedText;
  body: LocalizedText;
}

export type RumorReliability =
  | 'unconfirmed'
  | 'secondhand'
  | 'trusted'
  | 'confirmed';

export type RumorSource =
  | 'pub'
  | 'friends'
  | 'work'
  | 'letter'
  | 'gathering'
  | 'event'
  | 'street';

export type EscapeRouteId =
  | 'over_the_wall'
  | 'smuggled_out'
  | 'the_tunnel'
  | 'high_wire'
  | 'patience';

export type EndingId =
  | 'A1'
  | 'A2'
  | 'B1'
  | 'B2'
  | 'C1'
  | 'C2'
  | 'D1'
  | 'D2'
  | 'E1';

export type EndingOutcome = 'escape' | 'caught' | 'reunited' | 'wall_falls';

export interface EndingDefinition {
  id: EndingId;
  routeId: EscapeRouteId;
  outcome: EndingOutcome;
  title: LocalizedText;
  subtitle: LocalizedText;
  paragraphs: (state: GameState) => LocalizedText[];
  voiceLines: (state: GameState) => DialogueLine[];
  historicalContext: LocalizedText;
  journalEntryId: string;
}

export interface Rumor {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  source: RumorSource;
  reliability: RumorReliability;
  leadsToRoute?: EscapeRouteId | null;
  discoveredDate?: string;
  discoveredPeriod?: TimePeriod;
  isFalseLead?: boolean;
}

export interface RouteProgress {
  routeId: EscapeRouteId;
  discovered: boolean;
  available: boolean;
  unavailableReason?: LocalizedText;
  charactersIntroduced: string[];
  conversationsCompleted: string[];
  trustEstablished: boolean;
  eventsCompleted: string[];
  outcome:
    | 'undecided'
    | 'selected'
    | 'missed'
    | 'locked_out'
    | 'escaped'
    | 'caught'
    | 'wall_falls';
}

export interface Memory {
  id: string;
  title: LocalizedText;
  timeframe: LocalizedText;
  triggerHint: LocalizedText;
  body: LocalizedText;
  unlockedDate?: string;
}

export interface PromiseRecord {
  id: string;
  description: LocalizedText;
  madeDate: string;
  status: 'active' | 'kept' | 'broken';
}

export interface AnnaProfile {
  name: string;
  age: number;
  location: LocalizedText;
  relationshipDuration: LocalizedText;
  personality: LocalizedText;
  discoveredFacts: LocalizedText[];
  trust: number; // hidden 0-100
  closeness: number; // hidden 0-100
  promises: PromiseRecord[];
  lastPlayerLetterDay: number | null;
  lastAnnaLetterDay: number | null;
  lettersSentCount: number;
  lettersReceivedCount: number;
  flags: Record<string, boolean | string | number>;
}

export interface Letter {
  id: string;
  sender: LocalizedText;
  recipient: LocalizedText;
  date: string;
  writtenDate?: string;
  receivedDate?: string;
  postmark: LocalizedText;
  subject: LocalizedText;
  body: LocalizedText;
  direction: 'incoming' | 'outgoing';
  read: boolean;
  topic?: string;
  heatRiskTriggered?: boolean;
}

export interface ScheduledLetterDelivery {
  letterId: string;
  deliverOnDay: number;
  deliverPeriod?: TimePeriod;
  journalId?: string;
}

export interface MoneyTransaction {
  id: string;
  date: string;
  amount: number; // positive = income, negative = expense
  description: LocalizedText;
}

export interface HistoryEntry {
  id: string;
  date: string;
  time: string;
  timePeriod: TimePeriod;
  locationName: LocalizedText;
  paragraphs: LocalizedText[];
  dialogue?: DialogueLine[];
  chosenText?: LocalizedText;
}

export interface GameState {
  version: number;
  playerName: string;
  playerAge: number;
  currentDate: string; // YYYY-MM-DD
  currentTime: string; // HH:MM (24h)
  timePeriod: TimePeriod;
  dayNumber: number;
  locationId: string;
  money: number; // DM-Ost
  transactions: MoneyTransaction[];
  relationshipWithAnna: number; // hidden 0 to 100
  annaProfile: AnnaProfile;
  unlockedMemories: Memory[];
  officialAttention: number; // hidden 0 to 100 (global Heat)
  heatLastDecayDay?: number;
  quietOrdinaryDays?: number;
  behaviorPatterns: BehaviorPatterns;
  escapePreparation: number; // 0 to 100
  currentEscapeRoute: string | null;
  activeCampaign: EscapeRouteId | null;
  campaignStage: string | null;
  endingId: EndingId | null;
  endingCompleted: boolean;
  inventory: InventoryItem[];
  knownCharacters: KnownCharacter[];
  discoveredInformation: JournalEntry[];
  rumors: Rumor[];
  routes: Record<EscapeRouteId, RouteProgress>;
  missedOpportunities: string[];
  turningPointReached: boolean;
  letters: Letter[];
  pendingLetters: ScheduledLetterDelivery[];
  storyFlags: Record<string, boolean | string | number>;
  activitiesDoneToday: string[];
  triggeredEventIds: string[];
  eventLastDay: Record<string, number>;
  currentNodeId: string;
  history: HistoryEntry[];
  language: Language;
  audioEnabled: boolean;
  audioVolume: number;
  gameStarted: boolean;
}

export interface StoryCondition {
  timePeriods?: TimePeriod[];
  minDay?: number;
  maxDay?: number;
  exactDate?: string;
  weekdaysOnly?: boolean;
  hasFlags?: Record<string, boolean | string | number>;
  notFlags?: string[];
  hasInventory?: string[];
  lacksInventory?: string[];
  minMoney?: number;
  maxMoney?: number;
  minRelationship?: number;
  maxRelationship?: number;
  minEscapePrep?: number;
  maxAttention?: number;
  minAttention?: number;
  characterMinTrust?: Record<string, number>;
  characterHasFlag?: { characterId: string; flag: string; value?: boolean | string | number };
  characterHasSharedInfo?: { characterId: string; infoId: string };
  hasMemory?: string;
  lacksMemory?: string;
  hasRumor?: string;
  lacksRumor?: string;
  routeDiscovered?: EscapeRouteId;
  routeAvailable?: EscapeRouteId;
  notMissed?: string;
  minAnnaTrust?: number;
  minCloseness?: number;
  hasPromise?: { id: string; status?: 'active' | 'kept' | 'broken' };
  notActivityToday?: string;
  notTriggeredEvent?: string;
  custom?: (state: GameState) => boolean;
}

export interface StoryEffect {
  moneyDelta?: number;
  transactionLabel?: LocalizedText;
  relationshipDelta?: number;
  annaTrustDelta?: number;
  annaClosenessDelta?: number;
  discoverAnnaFact?: LocalizedText;
  setAnnaFlags?: Record<string, boolean | string | number>;
  addPromise?: { id: string; description: LocalizedText };
  resolvePromise?: { id: string; status: 'kept' | 'broken' };
  unlockMemories?: string[];
  addRumors?: string[];
  upgradeRumor?: { id: string; reliability: RumorReliability };
  markMissedOpportunity?: string;
  updateRoute?: {
    routeId: EscapeRouteId;
    discovered?: boolean;
    available?: boolean;
    unavailableReason?: LocalizedText;
    addCharacter?: string;
    addConversation?: string;
    trustEstablished?: boolean;
    addEvent?: string;
    outcome?: RouteProgress['outcome'];
  };
  setTurningPointReached?: boolean;
  escapePrepDelta?: number;
  setEscapeRoute?: string | null;
  behaviorTags?: BehaviorTag[];
  officialAttentionDelta?: number;
  setFlags?: Record<string, boolean | string | number>;
  recordCurrentDayFlags?: string[];
  incrementFlagCounters?: string[];
  initTunnelWait?: boolean;
  initCarSmugglingWait?: boolean;
  resolveThomasBetrayalRoll?: boolean;
  addInventory?: string[];
  removeInventory?: string[];
  unlockCharacters?: string[];
  appendCharacterNote?: {
    characterId: string;
    note: LocalizedText;
    trustDelta?: number;
  };
  updateCharacterState?:
    | {
        characterId: string;
        trustDelta?: number;
        addSharedInfo?: string[];
        setFlags?: Record<string, boolean | string | number>;
      }
    | Array<{
        characterId: string;
        trustDelta?: number;
        addSharedInfo?: string[];
        setFlags?: Record<string, boolean | string | number>;
      }>;
  addJournalEntries?: string[];
  unlockLetters?: string[];
  scheduleLetter?: {
    letterId: string;
    delayDays: number;
    deliverPeriod?: TimePeriod;
    journalId?: string;
  };
  markLettersRead?: string[];
  recordActivity?: string;
  markEventTriggered?: string;
  advancePeriod?: boolean;
  advanceToNextMorning?: boolean;
  advanceDays?: number;
  setDate?: string;
  setTime?: string;
  setPeriod?: TimePeriod;
  setLocation?: string;
  setCampaign?: { routeId: EscapeRouteId; stage: string };
  setCampaignStage?: string;
  clearCampaign?: boolean;
  triggerEnding?: EndingId;
}

export interface StoryChoice {
  id: string;
  text: LocalizedText;
  hint?: LocalizedText;
  condition?: StoryCondition;
  nextNodeId: string | ((state: GameState) => string);
  effects?: StoryEffect;
}

export interface StoryNode {
  id: string;
  locationId?: string;
  time?: string;
  timePeriod?: TimePeriod;
  isHub?: boolean;
  paragraphs: LocalizedText[] | ((state: GameState) => LocalizedText[]);
  dialogue?: DialogueLine[] | ((state: GameState) => DialogueLine[]);
  onEnterEffects?: StoryEffect;
  choices: StoryChoice[];
}

export type EventContext =
  | 'wake'
  | 'work'
  | 'pub'
  | 'cafe'
  | 'home'
  | 'visit_dieter'
  | 'visit_sabine'
  | 'visit_lindner'
  | 'visit_friedrich'
  | 'visit_klaus_mechanic'
  | 'gathering'
  | 'errands';

export interface StoryEventDefinition {
  id: string;
  context: EventContext;
  oneTime: boolean;
  priority: number; // higher fires first when eligible
  cooldownDays?: number;
  condition?: StoryCondition;
  targetNodeId: string;
}

export interface SaveSlotMetadata {
  slotId: string;
  savedAt: string;
  playerName: string;
  currentDate: string;
  timePeriod: TimePeriod;
  locationId: string;
  dayNumber: number;
}
