import type { MissionDef } from '../sim/mission';
import { ALLIED_MISSIONS } from './allied';
import { SOVIET_MISSIONS } from './soviet';
import { SPECIAL_MISSIONS, coopSurvival } from './special'; // co-op survival ids
import { BOOT_CAMP } from './tutorial';
import { NAVAL_MISSIONS } from './naval';

const ALL: MissionDef[] = [BOOT_CAMP, ...ALLIED_MISSIONS, ...SOVIET_MISSIONS, ...SPECIAL_MISSIONS, ...NAVAL_MISSIONS];
export const MISSIONS: Record<string, MissionDef> = Object.fromEntries(ALL.map((m) => [m.id, m]));

export function getMission(id: string): MissionDef | undefined {
  // (own keys only: an id from a link or a stored record such as `constructor` or `__proto__` would otherwise find an
  // Object.prototype member, and the match would fail to load instead of starting as a skirmish)
  return (Object.hasOwn(MISSIONS, id) ? MISSIONS[id] : undefined) ?? coopSurvival(id); // "survival:coop:hard" etc.
}

export function campaignMissions(c: 'allies' | 'soviet' | 'special'): MissionDef[] {
  return ALL.filter((m) => m.campaign === c).sort((a, b) => a.index - b.index);
}
