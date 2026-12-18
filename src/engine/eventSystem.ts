import { evaluateCondition } from './storyEngine';
import { EventContext, GameState, StoryEventDefinition } from '../types/game';

/**
 * Selects the highest-priority eligible story event for a given context,
 * enforcing one-time guards, cooldown windows, and prerequisite conditions.
 */
export function selectStoryEvent(
  context: EventContext,
  state: GameState,
  events: StoryEventDefinition[],
  fallbackNodeId: string
): { eventId: string | null; targetNodeId: string } {
  const eligible = events.filter((ev) => {
    if (ev.context !== context) return false;

    if (ev.oneTime && state.triggeredEventIds.includes(ev.id)) {
      return false;
    }

    if (ev.cooldownDays !== undefined) {
      const lastDay = state.eventLastDay[ev.id];
      if (lastDay !== undefined && state.dayNumber - lastDay < ev.cooldownDays) {
        return false;
      }
    }

    return evaluateCondition(ev.condition, state);
  });

  if (eligible.length === 0) {
    return { eventId: null, targetNodeId: fallbackNodeId };
  }

  eligible.sort((a, b) => b.priority - a.priority);
  const topPriority = eligible[0].priority;
  const topTier = eligible.filter((e) => e.priority === topPriority);

  // Rotate cleanly across equal-priority slice-of-life routines by day + history count
  const pickIndex = (state.dayNumber + state.history.length) % topTier.length;
  const chosen = topTier[pickIndex];

  return {
    eventId: chosen.id,
    targetNodeId: chosen.targetNodeId,
  };
}
