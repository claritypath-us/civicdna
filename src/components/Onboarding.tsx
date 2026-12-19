import { BRAND } from "../lib/config";
import { TOPICS } from "../lib/topics";
import { useAppStore } from "../store/useAppStore";

const TOPIC_COUNT = TOPICS.length;

export default function Onboarding() {
  const setScreen = useAppStore((s) => s.setScreen);

  return (
    <div className="mx-auto min-h-screen max-w-md px-4 py-8">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-600">
        {BRAND.name}
      </p>
      <h1 className="mt-4 text-2xl font-bold leading-tight text-slate-900">
        Find where you actually stand.
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Map where you stand across {TOPIC_COUNT} issue
        {TOPIC_COUNT === 1 ? "" : "s"} shaping public debate — technology,
        security, the economy, climate and civic life.
        {" "}Lock in an answer to see what a national poll found.
      </p>

      <button
        type="button"
        onClick={() => setScreen("quiz")}
        className="mt-6 h-14 w-full rounded-2xl bg-indigo-600 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-500 active:scale-[0.99]"
      >
        Begin the diagnostic
      </button>
      <p className="mt-3 text-center text-[11px] text-slate-400">
        ~{Math.max(1, Math.round(TOPIC_COUNT / 5))} minutes · no account ·
        nothing identifies you
      </p>
    </div>
  );
}