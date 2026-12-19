import { StoryEventDefinition } from '../types/game';
import {
  getTunnelWaitStatus,
  hasFriedrichFriendship,
  isFriedrichAvailableNow,
  isMichaelTunnelConfirmed,
} from '../engine/tunnelHelpers';
import {
  canReopenGarageKlausOffer,
  getCarSmugglingWaitStatus,
  hasGarageKlausFriendship,
  isGarageKlausAvailableNow,
} from '../engine/carSmugglingHelpers';
import { shouldTriggerPostalInspection } from '../engine/correspondenceManager';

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
    id: 'ev_schumann_radio_broadcast',
    context: 'wake',
    oneTime: true,
    priority: 97,
    condition: {
      minDay: 3, // August 29 onward
    },
    targetNodeId: 'event_schumann_broadcast',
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
    id: 'ev_oct_klaus_decision',
    context: 'wake',
    oneTime: true,
    priority: 86,
    condition: {
      minDay: 42, // Early-mid October as the border hardens
      hasFlags: { klaus_wants_escape: true },
      notFlags: ['klaus_stage5_resolved'],
    },
    targetNodeId: 'event_oct_klaus_decision',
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
    id: 'ev_zipline_letter_1',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 8, // Early September: Letter 1 — The Hint
      notFlags: ['zipline_hint_received'],
    },
    targetNodeId: 'event_zipline_letter_1',
  },
  {
    id: 'ev_zipline_letter_2',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 15, // Letter 2 — The Idea (spaced >= 6 days after Letter 1)
      hasFlags: { zipline_hint_received: true },
      notFlags: ['zipline_idea_revealed'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 6,
    },
    targetNodeId: 'event_zipline_letter_2',
  },
  {
    id: 'ev_zipline_rejected_reply',
    context: 'wake',
    oneTime: true,
    priority: 83,
    condition: {
      minDay: 19, // Path C closure acknowledgment (no Letters 3-7)
      hasFlags: { zipline_rejected_idea: true, zipline_closed_permanently: true },
      notFlags: ['zipline_rejection_acknowledged'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 4,
    },
    targetNodeId: 'event_zipline_rejected_reply',
  },
  {
    id: 'ev_zipline_concern_followup',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 21, // Path B follow-up after expressing concern
      hasFlags: { zipline_concern_expressed: true },
      notFlags: ['zipline_concern_revisit_done', 'zipline_closed_permanently'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 5,
    },
    targetNodeId: 'event_zipline_concern_followup',
  },
  {
    id: 'ev_zipline_letter_3',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 27, // Letter 3 — The Beginning of a Plan
      hasFlags: { zipline_developing: true },
      notFlags: ['zipline_plan_concrete', 'zipline_closed_permanently'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 5,
    },
    targetNodeId: 'event_zipline_letter_3',
  },
  {
    id: 'ev_zipline_letter_4',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 35, // Letter 4 — Progress
      hasFlags: { zipline_plan_concrete: true },
      notFlags: ['zipline_progress_received', 'zipline_closed_permanently'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 6,
    },
    targetNodeId: 'event_zipline_letter_4',
  },
  {
    id: 'ev_zipline_letter_5',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 43, // Letter 5 — Doubts
      hasFlags: { zipline_progress_received: true },
      notFlags: ['zipline_doubts_received', 'zipline_closed_permanently'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 6,
    },
    targetNodeId: 'event_zipline_letter_5',
  },
  {
    id: 'ev_zipline_letter_6',
    context: 'wake',
    oneTime: true,
    priority: 84,
    condition: {
      minDay: 53, // Letter 6 — The Opportunity
      hasFlags: { zipline_doubts_received: true },
      notFlags: ['zipline_opportunity_proposed', 'zipline_closed_permanently'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 6,
    },
    targetNodeId: 'event_zipline_letter_6',
  },
  {
    id: 'ev_zipline_letter_7',
    context: 'wake',
    oneTime: true,
    priority: 85,
    condition: {
      minDay: 58, // Letter 7 — The Final Letter
      hasFlags: { zipline_opportunity_accepted: true },
      notFlags: ['zipline_final_letter_received', 'zipline_closed_permanently'],
      custom: (s) => s.dayNumber - Number(s.storyFlags.zipline_last_letter_day ?? 0) >= 4,
    },
    targetNodeId: 'event_zipline_letter_7',
  },
  {
    id: 'ev_tunnel_ready_window',
    context: 'wake',
    oneTime: true,
    priority: 210,
    condition: {
      custom: (s) =>
        getTunnelWaitStatus(s) === 'ready_final_night' &&
        !s.storyFlags?.tunnel_ready_resolved,
    },
    targetNodeId: 'event_tunnel_ready_window',
  },
  {
    id: 'ev_tunnel_update_1',
    context: 'wake',
    oneTime: true,
    priority: 82,
    condition: {
      custom: (s) =>
        getTunnelWaitStatus(s) === 'update1_due' &&
        !s.storyFlags?.tunnel_update1_seen,
    },
    targetNodeId: 'event_tunnel_update_1',
  },
  {
    id: 'ev_tunnel_update_2',
    context: 'wake',
    oneTime: true,
    priority: 82,
    condition: {
      custom: (s) =>
        getTunnelWaitStatus(s) === 'update2_due' &&
        !s.storyFlags?.tunnel_update2_seen,
    },
    targetNodeId: 'event_tunnel_update_2',
  },
  {
    id: 'ev_tunnel_update_3',
    context: 'wake',
    oneTime: true,
    priority: 82,
    condition: {
      custom: (s) =>
        getTunnelWaitStatus(s) === 'delay_due' &&
        !s.storyFlags?.tunnel_update3_seen,
    },
    targetNodeId: 'event_tunnel_update_3',
  },
  {
    id: 'ev_thomas_opportunity_ready',
    context: 'wake',
    oneTime: true,
    priority: 208,
    condition: {
      custom: (s) =>
        getCarSmugglingWaitStatus(s) === 'opportunity_ready' &&
        !s.storyFlags?.car_opportunity_resolved,
    },
    targetNodeId: 'event_thomas_opportunity_ready',
  },
  {
    id: 'ev_thomas_financial_reveal',
    context: 'wake',
    oneTime: true,
    priority: 110,
    condition: {
      custom: (s) =>
        getCarSmugglingWaitStatus(s) === 'financial_reveal_due' &&
        !s.storyFlags?.thomas_financial_revealed,
    },
    targetNodeId: 'event_thomas_financial_reveal',
  },
  {
    id: 'ev_car_comm_1',
    context: 'wake',
    oneTime: true,
    priority: 81,
    condition: {
      custom: (s) =>
        getCarSmugglingWaitStatus(s) === 'comm1_due' &&
        !s.storyFlags?.car_comm_1_seen,
    },
    targetNodeId: 'event_car_comm_1',
  },
  {
    id: 'ev_car_comm_2',
    context: 'wake',
    oneTime: true,
    priority: 81,
    condition: {
      custom: (s) =>
        getCarSmugglingWaitStatus(s) === 'comm2_due' &&
        !s.storyFlags?.car_comm_2_seen,
    },
    targetNodeId: 'event_car_comm_2',
  },
  {
    id: 'ev_car_comm_3',
    context: 'wake',
    oneTime: true,
    priority: 81,
    condition: {
      custom: (s) =>
        getCarSmugglingWaitStatus(s) === 'comm3_due' &&
        !s.storyFlags?.car_comm_3_seen,
    },
    targetNodeId: 'event_car_comm_3',
  },
  {
    id: 'ev_postal_inspection_letter',
    context: 'wake',
    oneTime: true,
    priority: 86,
    condition: {
      custom: (s) => shouldTriggerPostalInspection(s),
    },
    targetNodeId: 'event_postal_inspection_letter',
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
  {
    id: 'ev_home_unexpected_letter',
    context: 'home',
    oneTime: false,
    priority: 80,
    cooldownDays: 1,
    condition: {
      hasFlags: { unread_mail_arrived: true },
      timePeriods: ['afternoon', 'evening'],
    },
    targetNodeId: 'event_unexpected_letter_arrival',
  },

  // =========================================================================
  // WORKPLACE EVENTS (TREPTOW DEPOT)
  // =========================================================================
  {
    id: 'ev_work_klaus_after_abandon',
    context: 'work',
    oneTime: true,
    priority: 96,
    condition: {
      hasFlags: { chose_abandon_attempt: true },
      notFlags: ['klaus_post_abandon_talked'],
    },
    targetNodeId: 'work_klaus_after_abandon',
  },
  {
    id: 'ev_work_klaus_broadcast',
    context: 'work',
    oneTime: true,
    priority: 93,
    condition: {
      minDay: 3,
      hasFlags: { heard_schumann_broadcast: true },
      notFlags: ['discussed_broadcast_with_klaus'],
    },
    targetNodeId: 'work_klaus_broadcast',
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
    id: 'ev_work_klaus_cafe_invite',
    context: 'work',
    oneTime: true,
    priority: 87,
    condition: {
      minDay: 6,
      hasFlags: { discussed_broadcast_with_klaus: true },
      characterMinTrust: { klaus: 50 },
      notFlags: ['klaus_cafe_invited'],
    },
    targetNodeId: 'work_klaus_cafe_invite',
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
    id: 'ev_work_klaus_rapport',
    context: 'work',
    oneTime: false,
    priority: 35,
    cooldownDays: 2,
    condition: {
      minDay: 4,
      hasFlags: { discussed_broadcast_with_klaus: true },
      notFlags: ['klaus_cafe_invited'],
    },
    targetNodeId: 'work_klaus_rapport',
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
    id: 'ev_pub_friedrich_intro',
    context: 'pub',
    oneTime: true,
    priority: 82,
    condition: {
      minDay: 3,
      maxDay: 42,
      notFlags: ['met_friedrich', 'friedrich_opportunity_missed'],
      custom: (s) =>
        Boolean(s.storyFlags?.heard_schumann_broadcast || s.dayNumber >= 5),
    },
    targetNodeId: 'activity_pub_friedrich_intro',
  },
  {
    id: 'ev_pub_friedrich_hangout',
    context: 'pub',
    oneTime: false,
    priority: 52,
    cooldownDays: 4,
    condition: {
      hasFlags: { met_friedrich: true },
      notFlags: ['tunnel_window_missed', 'tunnel_closed_permanently'],
      custom: (s) =>
        !s.storyFlags?.tunnel_ready_resolved && s.dayNumber % 2 === 1,
    },
    targetNodeId: 'activity_pub_friedrich_ordinary',
  },
  {
    id: 'ev_pub_klaus_mech_intro',
    context: 'pub',
    oneTime: true,
    priority: 79,
    condition: {
      minDay: 2,
      notFlags: ['met_klaus_mechanic'],
    },
    targetNodeId: 'activity_pub_klaus_mech_intro',
  },
  {
    id: 'ev_pub_klaus_mech_hangout',
    context: 'pub',
    oneTime: false,
    priority: 50,
    cooldownDays: 3,
    condition: {
      hasFlags: { met_klaus_mechanic: true },
      notFlags: ['car_smuggling_abandoned', 'car_opportunity_resolved'],
      custom: (s) => s.dayNumber % 2 === 0,
    },
    targetNodeId: 'activity_pub_klaus_mech_ordinary',
  },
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
    priority: 76,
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
    },
    targetNodeId: 'activity_lindner_martin_intro',
  },

  // =========================================================================
  // FRIEDRICH WEBER (FRIENDSHIP, TRUST, REVEALS & WAITING CHECK-INS)
  // =========================================================================
  {
    id: 'ev_friedrich_unavailable',
    context: 'visit_friedrich',
    oneTime: false,
    priority: 120,
    condition: {
      custom: (s) => !isFriedrichAvailableNow(s),
    },
    targetNodeId: 'activity_friedrich_unavailable',
  },
  {
    id: 'ev_friedrich_ready_urgent',
    context: 'visit_friedrich',
    oneTime: true,
    priority: 115,
    condition: {
      custom: (s) =>
        getTunnelWaitStatus(s) === 'ready_final_night' &&
        !s.storyFlags?.tunnel_ready_resolved,
    },
    targetNodeId: 'event_tunnel_ready_window',
  },
  {
    id: 'ev_friedrich_reveal2_michael',
    context: 'visit_friedrich',
    oneTime: true,
    priority: 105,
    condition: {
      hasFlags: { friedrich_reveal1_seen: true },
      notFlags: ['tunnel_invited', 'tunnel_closed_permanently', 'tunnel_declined'],
      maxAttention: 36,
      custom: (s) =>
        isFriedrichAvailableNow(s) &&
        hasFriedrichFriendship(s) &&
        s.dayNumber - Number(s.storyFlags.friedrich_reveal1_day ?? 999) >= 2,
    },
    targetNodeId: 'activity_friedrich_reveal2',
  },
  {
    id: 'ev_friedrich_reveal1_west',
    context: 'visit_friedrich',
    oneTime: true,
    priority: 100,
    condition: {
      hasFlags: { met_friedrich: true },
      notFlags: ['friedrich_reveal1_seen', 'tunnel_closed_permanently'],
      maxAttention: 36,
      custom: (s) =>
        isFriedrichAvailableNow(s) &&
        hasFriedrichFriendship(s) &&
        isMichaelTunnelConfirmed(s),
    },
    targetNodeId: 'activity_friedrich_reveal1',
  },
  {
    id: 'ev_friedrich_wait_checkin',
    context: 'visit_friedrich',
    oneTime: false,
    priority: 85,
    cooldownDays: 1,
    condition: {
      hasFlags: { tunnel_accepted: true },
      notFlags: ['tunnel_ready_resolved', 'tunnel_window_missed'],
      custom: (s) => isFriedrichAvailableNow(s),
    },
    targetNodeId: 'activity_friedrich_wait_checkin',
  },
  {
    id: 'ev_friedrich_home_visit',
    context: 'visit_friedrich',
    oneTime: false,
    priority: 65,
    cooldownDays: 2,
    condition: {
      hasFlags: { met_friedrich: true },
      custom: (s) =>
        isFriedrichAvailableNow(s) &&
        Number(s.storyFlags.friedrich_interactions ?? 0) >= 2 &&
        s.timePeriod === 'evening',
    },
    targetNodeId: 'activity_friedrich_home_visit',
  },
  {
    id: 'ev_friedrich_ordinary_walk',
    context: 'visit_friedrich',
    oneTime: false,
    priority: 30,
    targetNodeId: 'activity_friedrich_ordinary',
  },

  // =========================================================================
  // MECHANIC KLAUS RICHTER & THOMAS BERGER (CAR SMUGGLING CAMPAIGN)
  // =========================================================================
  {
    id: 'ev_klaus_mech_unavailable',
    context: 'visit_klaus_mechanic',
    oneTime: false,
    priority: 120,
    condition: {
      custom: (s) => !isGarageKlausAvailableNow(s),
    },
    targetNodeId: 'activity_klaus_mech_unavailable',
  },
  {
    id: 'ev_klaus_mech_thomas_intro',
    context: 'visit_klaus_mechanic',
    oneTime: true,
    priority: 115,
    condition: {
      hasFlags: { klaus_mech_offer_accepted: true },
      notFlags: ['thomas_first_meeting_done'],
    },
    targetNodeId: 'activity_thomas_first_meeting',
  },
  {
    id: 'ev_klaus_mech_reopen_offer',
    context: 'visit_klaus_mechanic',
    oneTime: false,
    priority: 108,
    cooldownDays: 2,
    condition: {
      hasFlags: { klaus_mech_offer_declined: true },
      notFlags: ['klaus_mech_offer_accepted', 'thomas_first_meeting_done'],
      custom: (s) =>
        isGarageKlausAvailableNow(s) && canReopenGarageKlausOffer(s),
    },
    targetNodeId: 'activity_klaus_mech_reopen',
  },
  {
    id: 'ev_klaus_mech_serious_offer',
    context: 'visit_klaus_mechanic',
    oneTime: true,
    priority: 102,
    condition: {
      hasFlags: { met_klaus_mechanic: true },
      notFlags: ['klaus_mech_serious_seen'],
      custom: (s) =>
        isGarageKlausAvailableNow(s) && hasGarageKlausFriendship(s),
    },
    targetNodeId: 'activity_klaus_mech_serious_talk',
  },
  {
    id: 'ev_klaus_mech_wait_ordinary',
    context: 'visit_klaus_mechanic',
    oneTime: false,
    priority: 60,
    condition: {
      hasFlags: { thomas_first_meeting_done: true },
      custom: (s) => isGarageKlausAvailableNow(s),
    },
    targetNodeId: 'activity_klaus_mech_wait_chat',
  },
  {
    id: 'ev_klaus_mech_ordinary',
    context: 'visit_klaus_mechanic',
    oneTime: false,
    priority: 30,
    targetNodeId: 'activity_klaus_mech_ordinary',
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

  // =========================================================================
  // CAFÉ AM SENEFELDERPLATZ (KLAUS RICHTER FRIENDSHIP & OVER THE WALL ARC)
  // =========================================================================
  {
    id: 'ev_cafe_klaus_after_abandon',
    context: 'cafe',
    oneTime: false,
    priority: 95,
    cooldownDays: 1,
    condition: {
      hasFlags: { chose_abandon_attempt: true },
    },
    targetNodeId: 'cafe_klaus_after_abandon',
  },
  {
    id: 'ev_cafe_klaus_decision',
    context: 'cafe',
    oneTime: true,
    priority: 90,
    condition: {
      minDay: 35,
      hasFlags: { klaus_wants_escape: true },
      notFlags: ['klaus_stage5_resolved'],
    },
    targetNodeId: 'cafe_klaus_decision',
  },
  {
    id: 'ev_cafe_klaus_motivation',
    context: 'cafe',
    oneTime: true,
    priority: 85,
    condition: {
      minDay: 18,
      hasFlags: { klaus_cafe_stage3_done: true },
      notFlags: ['klaus_wants_escape'],
      characterMinTrust: { klaus: 58 },
    },
    targetNodeId: 'cafe_klaus_motivation',
  },
  {
    id: 'ev_cafe_klaus_wall_talk',
    context: 'cafe',
    oneTime: true,
    priority: 80,
    condition: {
      minDay: 10,
      hasFlags: { klaus_cafe_visited: true },
      notFlags: ['klaus_cafe_stage3_done'],
    },
    targetNodeId: 'cafe_klaus_wall_talk',
  },
  {
    id: 'ev_cafe_klaus_first',
    context: 'cafe',
    oneTime: true,
    priority: 75,
    condition: {
      notFlags: ['klaus_cafe_visited'],
    },
    targetNodeId: 'cafe_klaus_first',
  },
  {
    id: 'ev_cafe_klaus_ordinary',
    context: 'cafe',
    oneTime: false,
    priority: 20,
    targetNodeId: 'cafe_klaus_ordinary',
  },
];
