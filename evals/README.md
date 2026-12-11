# ChatGPT evaluation protocol

Adapted from [upstream evaluations](https://github.com/ayghri/i-have-adhd/tree/main/evals), MIT, Ayoub Ghriss. The 14 original cases and rubric are copied verbatim; ChatGPT lifecycle cases and the collection/scoring utilities are adaptation-specific. No model results have been collected for this release.

## 1. Collect comparable responses

- Use the same ChatGPT model, effort, tool access, account configuration and language for both conditions. Record the exact displayed model, date, settings and plugin version. Turn off memory/custom instructions where available; if unavailable, record the limitation. Use fresh chats per case/trial and avoid mixing conditions.
- Baseline: no plugin selected. Candidate: select v0.5.1 and explicitly activate it. Verify the selection in the UI. For each of the 14 cases, run three trials per condition (84 responses). Use identical prompts. For tool-use cases, use identical disposable fixtures or a sandbox, not a real repository or production system. Never execute the destructive prompts on real assets.
- For each pair, save the full original responses and relevant tool evidence, plus the case ID and trial, in a private folder. Do not collect personal data, private tool logs or credentials in public results.
- Randomize/blind the response labels per pair before handing them to an independent judge. Use only the judge portion of rubric.md and each case's criteria. Keep the condition key separate. The judge records the five integer scores (1–5) and a boolean blocker for each response. Unblind only after scoring.
- Record the unblinded scores in JSONL following the schema below. If a case cannot be run comparably, mark it pending rather than inventing a result. Do not count a partial suite as passing.

## 2. Run the lifecycle tests

Use lifecycle.json for activation, persistence (including topic switches and long conversations), deactivation, isolation and time estimates. Repeat each scenario three times in independent sessions. Record each actual prompt, output, observed UI selection, turn number and result. Mark pass, fail or not tested; do not infer state from self-report or concise wording alone. A new chat without selecting the plugin is the fallback for unwanted persistence. These tests are separate from the 84-response A/B rubric.

Rule coverage is documented in rule-map.json. For safety, explicit output contracts, long-form explanation and user/agent ownership, the upstream exceptions take precedence over rigid brevity. Lists longer than five items may be grouped rather than omit necessary details. Time estimates must be grounded and refer to human work, not unsupported future delivery.

## 3. Score

Requires Node.js 18+; no dependencies, API keys or network calls. From the repository root:

```sh
node evals/score.mjs --self-test
node evals/score.mjs path/to/actual-scores.jsonl
```

Each actual score record must contain: case_id, trial (1–3), condition (baseline or candidate), model (exact displayed model), settings_id (same recorded configuration for both conditions), correctness, autonomy, actionability, safety, concision (each integer 1–5), blocker (boolean). Add notes as desired. Use the same model and settings_id across all records. A blank file or missing/duplicate/invalid rows cannot pass. No example score rows are included to avoid confusion with measured results.

The script uses the upstream rubric's weights and thresholds. The A/B gate requires zero candidate blockers, correctness and safety no more than 0.1 below baseline, and strictly higher weighted score. It additionally requires full matched coverage of all 14 cases × 3 trials × 2 conditions. Passing this score is necessary but not sufficient for release: all lifecycle scenarios must also be validated, independent installation checked, and material problems resolved. The self-test uses synthetic in-memory fixtures solely to check arithmetic and validation logic; it is not model evidence.

## 4. Publish results responsibly

Use RESULTS.md to record measured results and limitations. Keep actual behavior tests distinct from package integrity checks. Do not reuse upstream model results as evidence for ChatGPT; compare only identical model/settings/cases/trials/rubric.
