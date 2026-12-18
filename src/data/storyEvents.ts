import { StoryEventDefinition } from '../types/game';

/**
 * Data-driven story event registry.
 * Events fire from combinations of date, time period, location, flags,
 * character trust, money, and hidden behavioral attention patterns.
 */
export const STORY_EVENTS: StoryEventDefinition[] = [
  // =========================================================================
  // MORNING / WAKE EVENTS
  // =========================================================================
  {
    id: 'ev_turning_point_oct27',
    context: 'wake',
    oneTime: true,
    priority: 200,
    condition: {
      minDay: 62, // October 27, 1961 — two months after start
    },
    targetNodeId: 'event_turning_point_oct27',
  },
  {
    id: 'ev_sept1_rent_due',
    context: 'wake',
    oneTime: true,
    priority: 100,
    condition: {
      minDay: 6, // Sept 1, 1961 onward (Aug 27 is Day 1 -> Sept 1 is Day 6)
    },
    targetNodeId: 'event_sept1_rent',
  },
  {
    id: 'ev_authority_home_visit',
    context: 'wake',
    oneTime: true,
    priority: 95,
    condition: {
      minDay: 3,
      custom: (s) =>
        s.behaviorPatterns.workAbsences >= 2 ||
        (s.officialAttention >= 24 && s.behaviorPatterns.lateCurfewCount >= 1),
    },
    targetNodeId: 'event_authority_doorstep',
  },
  {
    id: 'ev_historical_sept5_evictions',
    context: 'wake',
    oneTime: true,
    priority: 88,
    condition: {
      minDay: 10, // Sept 5, 1961
    },
    targetNodeId: 'event_hist_sept5_evictions',
  },
  {
    id: 'ev_historical_sept20_defense_law',
    context: 'wake',
    oneTime: true,
    priority: 88,
    condition: {
      minDay: 25, // Sept 20, 1961
    },
    targetNodeId: 'event_hist_sept20_defense_law',
  },
  {
    id: 'ev_historical_oct03_hardening',
    context: 'wake',
    oneTime: true,
    priority: 88,
    condition: {
      minDay: 38, // Oct 3, 1961
    },
    targetNodeId: 'event_hist_oct03_hardening',
  },
  {
    id: 'ev_aug30_radio_border',
    context: 'wake',
    oneTime: true,
    priority: 80,
    condition: {
      minDay: 4, // Aug 30+
    },
    targetNodeId: 'event_aug30_radio',
  },
  {
    id: 'ev_oct_anna_letter',
    context: 'wake',
    oneTime: true,
    priority: 79,
    condition: {
      minDay: 50, // Mid-October letter from Anna
    },
    targetNodeId: 'event_oct_anna_letter',
  },
  {
    id: 'ev_anniversary_sept_memory',
    context: 'wake',
    oneTime: true,
    priority: 78,
    condition: {
      minDay: 7, // September 2 onward (nearly two years since Sept 1959)
      lacksMemory: 'mem_anniversary_sept',
    },
    targetNodeId: 'event_anniversary_sept',
  },
  {
    id: 'ev_delayed_mail_misunderstanding',
    context: 'wake',
    oneTime: true,
    priority: 76,
    condition: {
      minDay: 5,
      notFlags: ['received_delay_misunderstanding'],
      custom: (s) => {
        const lastSent = s.annaProfile?.lastPlayerLetterDay ?? 0;
        return s.dayNumber - lastSent >= 3;
      },
    },
    targetNodeId: 'event_delayed_mail_misunderstanding',
  },
  {
    id: 'ev_wake_unread_mail',
    context: 'wake',
    oneTime: false,
    priority: 70,
    cooldownDays: 1,
    condition: {
      hasFlags: { unread_mail_arrived: true },
    },
    targetNodeId: 'event_morning_letter_arrival',
  },

  // =========================================================================
  // WORKPLACE EVENTS (TREPTOW DEPOT)
  // =========================================================================
  {
    id: 'ev_work_day2_dieter_klara',
    context: 'work',
    oneTime: true,
    priority: 90,
    condition: {
      minDay: 2,
      notFlags: ['dieter_mentioned_klara'],
    },
    targetNodeId: 'work_day2',
  },
  {
    id: 'ev_work_krause_warning',
    context: 'work',
    oneTime: true,
    priority: 92,
    condition: {
      minDay: 3,
      custom: (s) => s.behaviorPatterns.workAbsences >= 2,
    },
    targetNodeId: 'work_event_krause_warning',
  },
  {
    id: 'ev_work_hannes_intro',
    context: 'work',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 6,
      maxDay: 56,
      characterMinTrust: { dieter: 60 },
      maxAttention: 40,
      notMissed: 'route_over_the_wall',
      hasFlags: { dieter_mentioned_klara: true },
    },
    targetNodeId: 'work_hannes_intro',
  },
  {
    id: 'ev_work_sewer_welding_rumor',
    context: 'work',
    oneTime: true,
    priority: 77,
    condition: {
      minDay: 5,
      lacksRumor: 'rumor_sewer_welding',
    },
    targetNodeId: 'work_sewer_welding_rumor',
  },
  {
    id: 'ev_work_factory_assembly',
    context: 'work',
    oneTime: true,
    priority: 75,
    condition: {
      minDay: 4,
    },
    targetNodeId: 'work_event_assembly',
  },
  {
    id: 'ev_work_routine_a',
    context: 'work',
    oneTime: false,
    priority: 10,
    cooldownDays: 2,
    targetNodeId: 'work_routine',
  },
  {
    id: 'ev_work_routine_b',
    context: 'work',
    oneTime: false,
    priority: 10,
    cooldownDays: 2,
    targetNodeId: 'work_routine_yard',
  },

  // =========================================================================
  // PUB EVENTS (ZUR ECKKNEIPE) — mix of story discoveries & ordinary nights
  // =========================================================================
  {
    id: 'ev_pub_otto_stories',
    context: 'pub',
    oneTime: true,
    priority: 72,
    condition: {
      minDay: 2,
      notFlags: ['met_otto'],
    },
    targetNodeId: 'activity_pub_otto',
  },
  {
    id: 'ev_pub_ordinary_skat',
    context: 'pub',
    oneTime: false,
    priority: 30,
    cooldownDays: 2,
    targetNodeId: 'activity_pub_ordinary_skat',
  },
  {
    id: 'ev_pub_ordinary_quiet',
    context: 'pub',
    oneTime: false,
    priority: 30,
    cooldownDays: 2,
    targetNodeId: 'activity_pub_regular',
  },
  {
    id: 'ev_pub_klara_intro',
    context: 'pub',
    oneTime: true,
    priority: 80,
    condition: {
      minDay: 2,
      notFlags: ['met_klara'],
      maxAttention: 28,
      custom: (s) =>
        Boolean(s.storyFlags.dieter_confided || s.storyFlags.dieter_mentioned_klara || s.dayNumber >= 3),
    },
    targetNodeId: 'activity_pub_klara',
  },
  {
    id: 'ev_pub_barge_rumor',
    context: 'pub',
    oneTime: true,
    priority: 65,
    condition: {
      minDay: 3,
      hasFlags: { met_klara: true },
    },
    targetNodeId: 'activity_pub_barge_rumor',
  },
  {
    id: 'ev_pub_diplomatic_rumor',
    context: 'pub',
    oneTime: true,
    priority: 64,
    condition: {
      minDay: 4,
      lacksRumor: 'rumor_diplomatic_plates',
    },
    targetNodeId: 'activity_pub_diplomatic_rumor',
  },

  // =========================================================================
  // VISITING FRIENDS (DIETER, SABINE, FRAU LINDNER)
  // =========================================================================
  {
    id: 'ev_dieter_first_visit',
    context: 'visit_dieter',
    oneTime: true,
    priority: 85,
    condition: {
      notFlags: ['met_klara'],
      maxAttention: 28,
    },
    targetNodeId: 'activity_visit_dieter',
  },
  {
    id: 'ev_dieter_cautious_visit',
    context: 'visit_dieter',
    oneTime: true,
    priority: 85,
    condition: {
      notFlags: ['met_klara'],
      minAttention: 29,
    },
    targetNodeId: 'activity_dieter_cautious',
  },
  {
    id: 'ev_dieter_followup',
    context: 'visit_dieter',
    oneTime: false,
    priority: 20,
    condition: {
      hasFlags: { met_klara: true },
    },
    targetNodeId: 'activity_dieter_followup',
  },
  {
    id: 'ev_sabine_first_visit',
    context: 'visit_sabine',
    oneTime: true,
    priority: 85,
    targetNodeId: 'activity_sabine_first',
  },
  {
    id: 'ev_sabine_church_rumor',
    context: 'visit_sabine',
    oneTime: true,
    priority: 70,
    condition: {
      minDay: 3,
      characterMinTrust: { sabine: 65 },
    },
    targetNodeId: 'activity_sabine_relay_rumor',
  },
  {
    id: 'ev_sabine_ordinary',
    context: 'visit_sabine',
    oneTime: false,
    priority: 20,
    targetNodeId: 'activity_sabine_ordinary',
  },
  {
    id: 'ev_lindner_radio_favor',
    context: 'visit_lindner',
    oneTime: true,
    priority: 75,
    condition: {
      minDay: 2,
      notFlags: ['lindner_radio_fixed'],
    },
    targetNodeId: 'activity_lindner_radio_quest',
  },
  {
    id: 'ev_lindner_martin_intro',
    context: 'visit_lindner',
    oneTime: true,
    priority: 86,
    condition: {
      minDay: 4,
      hasFlags: { lindner_radio_fixed: true },
      characterMinTrust: { lindner: 55 },
      maxAttention: 30,
      notFlags: ['authority_visited_home'],
      notMissed: 'route_smuggled_out',
    },
    targetNodeId: 'activity_lindner_martin_intro',
  },

  // =========================================================================
  // SOCIAL GATHERINGS (FRIEDRICHSHAIN BACK ROOM & PARISH COURTYARD)
  // =========================================================================
  {
    id: 'ev_gathering_tunnel_intro',
    context: 'gathering',
    oneTime: true,
    priority: 88,
    condition: {
      minDay: 4,
      hasFlags: { met_klara: true },
      characterMinTrust: { dieter: 58 },
      maxAttention: 36,
      notMissed: 'route_the_tunnel',
    },
    targetNodeId: 'activity_gathering_tunnel',
  },
  {
    id: 'ev_gathering_ordinary',
    context: 'gathering',
    oneTime: false,
    priority: 20,
    targetNodeId: 'activity_gathering_ordinary',
  },
];
