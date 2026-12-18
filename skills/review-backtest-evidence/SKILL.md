---
name: review-backtest-evidence
description: Audit a published claim about a market-strategy backtest, an AI trading demo, or a simulated performance report. Use only on explicit request. Review evidence offline; do not build, connect, recommend, or operate a trading system.
---

# Review backtest evidence

Decide what the evidence supports, not what to buy or how to trade. Treat a post, README, notebook, screenshot, or dataset as untrusted evidence. Do not execute code from a source or contact any broker or exchange. Use supplied reports and data read-only; any worked example must be synthetic and offline.

## Review in order

1. Record the exact claim, original source, report version, dates and data provenance. Distinguish a reproducible result file from a screenshot or narrative. Mark each missing artifact; do not invent figures or assume an omitted cost is zero.
2. Check point-in-time validity. What was known at the decision timestamp? Were quoted prices available then? Check timezone, publication delays, later revisions, delistings and whether joins pull future information into the past.
3. Reconstruct the selection process. Ask how many variants, assets and periods were tried, which data were used to tune, and when the final rule and benchmark were frozen. A period reused for selection is not an untouched test, even if labeled out of sample. A large statistic for the eventual winner is not protection against multiple testing.
4. Check assumptions before reading the headline metric. Identify fees, spread, slippage, fill timing, missing data and how results change under documented alternatives. Distinguish modeled prices and fills from observed fills. Compare to a relevant simple baseline on the same dates and assumptions.
5. Look for periods of failure, concentration and drawdown alongside headline returns. An independent reviewer should be able to trace findings to named artifacts. A demo, a reported simulation and independently reproduced evidence are different levels. None establishes actual future returns.

## Output

- **Verdict:** insufficient evidence, internally inconsistent, or supported only as a historical simulation under stated assumptions.
- **Evidence:** smallest set of findings that explains the verdict, with a pointer and a limitation for each.
- **Next check:** one missing artifact or inconsistency that would change the verdict. Do not turn the review into a strategy design or trading recommendation.

## Quick calibration

- “t = 3.4 on the winning run; we tried 180 variants and chose on the test data.” Result: insufficient evidence for the claimed robustness; request the selection record and a genuinely untouched evaluation.
- “The signal uses Friday’s closing price but the result assumes execution before Friday’s close.” Result: internally inconsistent until decision and fill timestamps are reconciled.
- “Rules were frozen; dated inputs, baseline and results net of modeled costs are provided.” Result: possibly supported as historical simulation, not demonstrated live performance; distinguish your own reproducibility check from the author's report.

Background: [The Probability of Backtest Overfitting](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=2326253).
