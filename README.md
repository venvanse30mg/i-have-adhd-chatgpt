<p align="center">
  <a href="https://github.com/ayghri/i-have-adhd"><img src="assets/logo.png" alt="Original i-have-adhd logo" width="140"></a>
</p>

<h1 align="center">I Have ADHD — ChatGPT</h1>

<p align="center"><strong>Action first. Clear steps. Fewer distractions.</strong></p>

<p align="center">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square"></a>
  <a href="plugin.json"><img alt="Version 0.5.1" src="https://img.shields.io/badge/version-0.5.1-6366f1?style=flat-square"></a>
  <a href="#quick-start"><img alt="ChatGPT adaptation" src="https://img.shields.io/badge/ChatGPT-adaptation-0f766e?style=flat-square"></a>
  <a href="skills/i-have-adhd/SKILL.md"><img alt="Skills only" src="https://img.shields.io/badge/format-skill--only-64748b?style=flat-square"></a>
  <a href="https://github.com/venvanse30mg/i-have-adhd-chatgpt/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/venvanse30mg/i-have-adhd-chatgpt?style=flat-square"></a>
</p>

<p align="center">
  <a href="README.pt-BR.md">Português (Brasil)</a> ·
  <a href="https://github.com/ayghri/i-have-adhd">Original project</a> ·
  <a href="https://github.com/venvanse30mg/i-have-adhd-chatgpt/archive/refs/heads/main.zip">Download ZIP</a>
</p>

---

An unofficial, AI-assisted adaptation of [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) for ChatGPT. It keeps the original skill's ten rules, explicit activation policy and MIT license intact. Designed for anyone who prefers actionable, easier-to-scan responses; no diagnosis is required.

## See the difference

The examples below are illustrative, not screenshots or measured test results.

### Example 1 · Fix a script

| Before — ordinary response | After — i-have-adhd style |
| :--- | :--- |
| There are several reasons why the script might fail. It could be related to its configuration, inputs or dependencies. Before proceeding, it is worth exploring each of those possibilities and checking whether the current settings are appropriate. | **Check the required inputs first.**<br><br>1. Open the script settings.<br>2. Check the required inputs.<br>3. Run the script again.<br><br>**Next:** Share the first error if it fails. |

### Example 2 · Continue an unfinished task

| Before — ordinary response | After — i-have-adhd style |
| :--- | :--- |
| We've made some progress on the report and there are still a few things to work through. We could look at the charts, check the data or start writing the conclusion. | **2 of 3 steps completed.**<br><br>✅ Collect data<br>✅ Draft analysis<br>⬜ Check charts<br><br>**Next:** Open the first chart and verify its labels. |

## What it changes

| Principle | In practice |
| :--- | :--- |
| **Action first** | Put the useful answer or next action at the top. |
| **Clear steps** | Break multi-step tasks into manageable actions. |
| **Visible progress** | Show what is done and what remains. |
| **Less noise** | Avoid unnecessary introductions, tangents and closers. |
| **One next step** | When work is unfinished, make the next action concrete. |

The full set of ten original rules lives in [SKILL.md](skills/i-have-adhd/SKILL.md). Depth is not sacrificed when a task needs a full explanation.

## Quick start

### Use the skill in ChatGPT

**Option A — Custom plugin** (if supported by your account)

1. [Download the repository ZIP](https://github.com/venvanse30mg/i-have-adhd-chatgpt/archive/refs/heads/main.zip).
2. Use the custom plugin creation/import workflow available in your account.
3. Select the plugin and request activation.

```text
Activate the i-have-adhd skill in this conversation.
```

**Option B — Without plugin installation**

Open [SKILL.md](skills/i-have-adhd/SKILL.md), copy its contents into a conversation and ask ChatGPT to follow those instructions.

To request the normal response style again:

```text
normal mode
```

> [!NOTE]
> The source is public on GitHub. It is not a public listing in the ChatGPT plugin directory. Custom plugin features depend on your account. A private package was successfully created; behavior across conversations and the public installation workflow have not been independently validated.

## What's inside

```text
i-have-adhd-chatgpt/
├── assets/logo.png
├── skills/i-have-adhd/
│   ├── SKILL.md
│   └── agents/openai.yaml
├── .codex-plugin/plugin.json
├── plugin.json
├── README.md
├── README.pt-BR.md
└── LICENSE
```

## Changes from upstream

The portable manifest and compatibility metadata are adapted for ChatGPT. The original skill, activation policy and license are unchanged. Local execution hooks and host-specific installers are omitted. No external server, executable or credentials are included.

## Evaluation and limitations

The [evaluation suite](evals/README.md) contains the original 14 cases, five ChatGPT lifecycle scenarios and an offline scoring utility. See [results](evals/RESULTS.md) and [changelog](CHANGELOG.md). No independent A/B model run has been performed. Activate via the selector and explicit request; slash commands refer to other hosts. Text-based deactivation and persistence are conversational behaviors, not guaranteed state controls; start a fresh chat without selecting the plugin if necessary. Time estimates should be grounded and concern human work, not promises of future execution.

## Credits & license

Original skill and logo: [Ayoub Ghriss](https://github.com/ayghri) / [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd). Adaptation maintained by [venvanse30mg](https://github.com/venvanse30mg), with AI assistance. Distributed under the original [MIT License](LICENSE).

This is an unofficial adaptation, not a medical tool or an official product of OpenAI or the upstream author.

<p align="center">If this project helps you, consider starring it and supporting <a href="https://github.com/ayghri/i-have-adhd">the original project</a>.</p>
