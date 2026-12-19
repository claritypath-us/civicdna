import type { Answers, Topic } from "../types";
import { getPosition } from "./stance";
import { hasBenchmark } from "./topics";

export interface TopicComparison {
  topic: Topic & { nationalAvg: number; finding: string };
  /** The user's locked stance. */
  value: number;
}

/**
 * Pair each answered topic with its poll finding.
 *
 * No difference is computed: a slider position and the share of people giving
 * one survey answer are different quantities.
 *
 * @param topics - Topics eligible for comparison (the locked ones).
 * @param answers - The respondent's stored answers.
 * @returns One row per answered topic that has a poll figure.
 */
export function compareToPolls(
  topics: Topic[],
  answers: Answers,
): TopicComparison[] {
  return topics.flatMap((topic) => {
    const value = getPosition(answers, topic.id);
    return value != null && hasBenchmark(topic) ? [{ topic, value }] : [];
  });
}
