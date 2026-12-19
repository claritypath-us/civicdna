import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Answers } from "../types";
import { migrateAppState } from "./migrations";
import { withConfidence, withPosition, withSalience } from "../lib/stance";

export type Screen = "welcome" | "quiz" | "results";

interface AppState {
  screen: Screen;
  answers: Answers;
  /** Topics the user actually moved the slider on (vs. untouched = neutral default). */
  touched: Record<string, boolean>;
  /** Topics whose answer is final. Benchmarks stay hidden until then. */
  locked: Record<string, boolean>;
  setScreen: (screen: Screen) => void;
  setStance: (topicId: string, value: number) => void;
  /** Importance rating, 0..IMPORTANCE.max. 0 drops the question from the score. */
  setSalience: (topicId: string, value: number) => void;
  /** Optional: how certain the respondent is of their position (0..100). */
  setConfidence: (topicId: string, value: number) => void;
  /** Freeze an answered topic's stance and rating, revealing its benchmarks. */
  lockAnswer: (topicId: string) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      screen: "welcome",
      answers: {},
      touched: {},
      locked: {},
      setScreen: (screen) => set({ screen }),
      setStance: (topicId, value) =>
        set((s) =>
          s.locked[topicId]
            ? s
            : {
                answers: {
                  ...s.answers,
                  [topicId]: withPosition(s.answers[topicId], value),
                },
                touched: { ...s.touched, [topicId]: true },
              },
        ),
      setSalience: (topicId, value) =>
        set((s) =>
          s.locked[topicId]
            ? s
            : {
                answers: {
                  ...s.answers,
                  [topicId]: withSalience(s.answers[topicId], value),
                },
              },
        ),
      setConfidence: (topicId, value) =>
        set((s) => ({
          answers: {
            ...s.answers,
            [topicId]: withConfidence(s.answers[topicId], value),
          },
        })),
      lockAnswer: (topicId) =>
        set((s) =>
          s.touched[topicId]
            ? { locked: { ...s.locked, [topicId]: true } }
            : s,
        ),
      reset: () =>
        set({
          screen: "welcome",
          answers: {},
          touched: {},
          locked: {},
        }),
    }),
    {
      name: "civicdna-store",
      version: 4,
      migrate: migrateAppState,
      // A stale `screen: "results"` from a previous session would otherwise
      // drop a returning user into an empty dashboard.
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        if (Object.keys(state.answers).length === 0) state.screen = "welcome";
      },
    },
  ),
);