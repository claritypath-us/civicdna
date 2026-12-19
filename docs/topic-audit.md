# civicDNA topic audit, 18 December 2026

Covers the 23 active topics in `src/data/topics.json` and proposes additions.
Nothing in the question bank has been changed.

## Changes made after this audit

Added AI chip export controls, revived trade as tariffs, replaced social
autonomy with abortion, and moved Iran and Israel to newer questions, for 25
active topics. The poor-proxy and figure-check tables below describe the bank
before these changes. The democracy, China, data center, taxation, AI and work,
and cost of living proxies are still open.

## Fix before anything else

**Update:** items 1 and 2 are fixed (ZIP, profile and point gaps removed), as is
the income relabelling and the two source-note errors below. Item 3 is open.

1. **The ZIP benchmark is invented.** `src/lib/zipData.ts` builds it from the
   national figure plus random noise seeded by ZIP, and a guess about density
   from the first digit. The card calls it "estimated residents in your area",
   and the results page reports how far the user is from it. Remove it, or label
   it as simulated, until real local data exists.
2. **Comparisons subtract unlike numbers.** `src/lib/compare.ts` computes the
   user's slider position (1–100) minus the share of people who gave one survey
   answer. "68% approve of unions" does not mean the average American sits at 68
   on the slider, so the "pts from the nation" figures and outlier flags have no
   sound meaning.
3. **Several survey questions do not measure the topic's right-hand pole**, yet
   the card says "N% of Americans lean toward" that pole (table below).

## Poor proxies

| Topic | What was asked | What the card claims | Suggested action |
| --- | --- | --- | --- |
| Democracy & institutions | Dissatisfied with how democracy works (Dec 2023) | Support for strong checks and broad participation | Replace; this measures something else entirely |
| China | Unfavorable view of China | Support for containment and less dependence | Replace with a trade or technology policy question |
| Data centers | Oppose one in your community | Support for public planning and cost controls | Reword the topic or replace |
| Taxation | Bothered that the wealthy underpay | Support for progressive redistribution | Use a "raise taxes on high incomes" question |
| Social autonomy | Identify as "pro-life" (race cells: abortion illegal) | Support for regulation and traditional norms | Make this an abortion topic |
| AI and work | Regulate AI in the workplace (2023) | Strong worker protection | Find a newer question on worker protection |
| Cost of living | Cap grocery prices (2024) | Government price and income intervention | Narrow but usable; refresh |
| Israel and Gaza | Favor a Palestinian state | Conditional aid and self-determination | Use a military aid question |
| Iran | Military action has "gone too far" (Mar 2026) | Diplomacy and less involvement | Refresh; the war is still unsettled |

## Figure check

"Matches" means the headline figure agreed with the cited source. PDFs were read
directly; most web pages were read through an automated summarizer.

| Topic | Figure | Result |
| --- | --- | --- |
| AI governance | 74 | Matches, including gender and income |
| AI and work | 50 | Matches, including subgroups; data from 2023 |
| Data centers | 65 | Matches, including subgroups |
| Crypto | 39 | Matches, including subgroups; data from 2024 |
| Privacy | 72 | Matches |
| Platforms | 51 | Matches |
| Democracy | 71 | Source reports 28% satisfied; 71 is inferred. Subgroup cells not confirmed |
| Israel and Gaza | 57 | Matches. Source also has income (50 / 56 / 68), recorded as null |
| Iran | 59 | Cited page says "six in 10"; one reading of it gave 60 |
| Russia and Ukraine | 57 | Matches. The note on NATO is garbled: 65% support Ukraine joining |
| China | 71 | Matches Pew, March 2026. The cited link timed out |
| Defense | 31 | Matches, including subgroups |
| Immigration | 29 | Matches; June 2026 |
| Climate | 68 | Matches; data from 2024 |
| Energy | 64 | Matches; field dates not confirmed |
| Cost of living | 65 | Matches. The 61% "blame corporations" note is not in the cited article |
| Housing | 66 | Matches |
| Taxation | 61 | Matches |
| Unions | 68 | Matches. Older subgroup cells not confirmed |
| Healthcare | 66 | Matches, including race and income |
| Education | 61 | Figure matches. **Dates and sample are wrong**: 21 Jun – 1 Jul 2024, n=1,009, not Mar–Apr, n=1,050 |
| Social autonomy | 42 | Gender and income match. Race cells are 100 minus "legal", so they include non-answers and run a few points high |
| Firearms | 58 | Overall and gender match. Race and urban/rural cells not confirmed |

**Income columns are relabelled.** The app's buckets are under $40K, $40–80K,
$80–150K and over $150K. Sources use other cut-offs (for example under $50K,
$50–100K, over $100K), and the values are slotted into the nearest column. The
card shows the app's labels, so it misstates who was surveyed. Some published
low-income cells are also left null.

## Proposed additions

Figures marked "search only" come from search summaries, often secondhand. Open
the original before putting one in the app.

| Topic | Poles (market/autonomy ↔ collective/regulated) | Data found |
| --- | --- | --- |
| AI chip (GPU) export controls | Open chip sales ↔ Strict export controls | 66% support blocking Nvidia's top chips to China, Washington Post–Ipsos, Dec 2026 (search only) |
| Ending the Iran war (replaces current Iran wording) | Keep pressing ↔ Negotiate an end | 72% want ending it to be a high priority, AP-NORC (search only) |
| Military aid to Israel (replaces the statehood proxy) | Maintain or increase ↔ Reduce or stop | 56% reduce or stop, Chicago Council, Jul 2026 (search only) |
| Deportation and ICE (split from immigration) | Needs a decision on which pole is "regulated" | 47% say deportations have gone too far, AP-NORC, Jul 2026 (search only) |
| Tariffs (revives `trade-offshoring`) | Free trade ↔ Protection | 37% support the increases, 60% oppose, Pew, Jan 2026 (search only; predates the Supreme Court ruling) |
| Social media age limits | Family choice ↔ Legal ban under 16 | 56% support, Pew, May–Jun 2026 (search only) |
| Abortion (replaces social autonomy) | Personal choice ↔ Legal restriction | 42% "pro-life", Gallup, May 2026 (demographic table read) |
| Redistricting | Legislatures draw maps ↔ Independent commissions | 55% of voters favor commissions, Change Research, Aug 2026 (search only) |
| Social Security solvency | Trim benefits ↔ Raise revenue | Not searched successfully |
| School vaccine requirements | Parental choice ↔ Required | Not searched successfully |

Each addition lengthens the quiz. A practical set is chip exports, tariffs and
abortion (replacing the autonomy topic), plus the refreshed Iran and Israel
questions, for a total of 25.
