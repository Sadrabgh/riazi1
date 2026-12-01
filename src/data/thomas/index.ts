import type { ThomasProblem } from '../../types';
import { THOMAS_CH1_2_3 } from './ch1_2_3';
import { THOMAS_CH4 } from './ch4';
import { THOMAS_CH5 } from './ch5';
import { THOMAS_CH6_7 } from './ch6_7';

export const THOMAS_PROBLEMS: ThomasProblem[] = [
  ...THOMAS_CH1_2_3,
  ...THOMAS_CH4,
  ...THOMAS_CH5,
  ...THOMAS_CH6_7,
];

export function getThomasByChapter(chapterId: string): ThomasProblem[] {
  return THOMAS_PROBLEMS.filter((p) => p.chapterId === chapterId);
}

export function getThomasByStep(stepId: string): ThomasProblem[] {
  return THOMAS_PROBLEMS.filter((p) => p.stepId === stepId);
}

export { THOMAS_SUPPLEMENT_NOTES, type ThomasSupplementNote } from './supplementNotes';
