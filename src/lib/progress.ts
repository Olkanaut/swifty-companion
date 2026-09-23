// The level bar tops out at 21; students already past it get a 30 cap.
const DEFAULT_LEVEL_CAP = 21;
const EXTENDED_LEVEL_CAP = 30;
// 42 skills are graded from 0 to 20.
const MAX_SKILL_LEVEL = 20;

export const levelProgress = (level: number) =>
  Math.min(level / (level > DEFAULT_LEVEL_CAP ? EXTENDED_LEVEL_CAP : DEFAULT_LEVEL_CAP), 1);

export const skillProgress = (level: number) => Math.min(level / MAX_SKILL_LEVEL, 1);
