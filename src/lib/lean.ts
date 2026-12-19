import type { Topic } from "../types";
import { MAX_DISTANCE, SCORE } from "./config";

/** Distance from neutral, in slider points, still read as neutral. */
const NEUTRAL_BAND = 4;

/**
 * Describe a slider position in the topic's own anchor wording.
 *
 * @param topic - Topic whose anchors name the two directions.
 * @param value - Slider position.
 * @returns A phrase such as "40% toward Strict Firearm Regulation".
 */
export function leanLabel(topic: Topic, value: number): string {
  const off = value - SCORE.neutral;
  if (Math.abs(off) <= NEUTRAL_BAND) return "Neutral midpoint";
  const strength = Math.round((Math.abs(off) / MAX_DISTANCE) * 100);
  return `${strength}% toward ${off < 0 ? topic.leftAnchorLabel : topic.rightAnchorLabel}`;
}
