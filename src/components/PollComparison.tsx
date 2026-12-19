import type { TopicComparison } from "../lib/compare";
import { leanLabel } from "../lib/lean";

interface PollComparisonProps {
  rows: TopicComparison[];
}

/** Each locked answer beside what a national poll found on that issue. */
export default function PollComparison({ rows }: PollComparisonProps) {
  if (rows.length === 0) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
        Your answers next to the polls
      </p>
      <ul className="mt-3 space-y-3">
        {rows.map(({ topic, value }) => (
          <li
            key={topic.id}
            className="rounded-xl border border-slate-100 bg-slate-50/60 p-3"
          >
            <p className="text-xs font-semibold text-slate-800">
              {topic.topicName}
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              You: <b className="text-slate-800">{leanLabel(topic, value)}</b>
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
              {topic.nationalAvg}% of Americans {topic.finding}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
