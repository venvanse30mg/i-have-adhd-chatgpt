# I Have ADHD — ChatGPT adaptation

Action-first responses, clear steps, and fewer distractions.

[Português (Brasil)](README.pt-BR.md) · [Original project](https://github.com/ayghri/i-have-adhd) · [MIT License](LICENSE)

This is an unofficial, AI-assisted adaptation of Ayoub Ghriss's **i-have-adhd** skill (v0.5.0) for ChatGPT. The original skill and license are unchanged.

## What it does

- Leads with the answer or next action.
- Breaks complex tasks into numbered steps.
- Keeps progress visible and reduces tangents.
- Ends unfinished tasks with a concrete next step.
- Preserves detail when a question requires it.

## Use in ChatGPT

If your account supports custom plugin creation/import, download this repository as a ZIP (Code → Download ZIP) and use the custom plugin workflow available in your account. Select the plugin in a conversation and ask it to activate i-have-adhd. Say `normal mode` to request normal responses again.

The source is public, but this is not a public listing in the ChatGPT plugin directory. Custom plugin availability depends on your account. As a fallback, copy the contents of [SKILL.md](skills/i-have-adhd/SKILL.md) into a chat and ask ChatGPT to follow the instructions for that conversation.

## Example

**Before:** There are several possible reasons your script might fail. We should consider the configuration, inputs and dependencies.

**After:** Check the script's inputs first. 1. Open the settings. 2. Verify the required inputs. 3. Run the script again. Next: share the first error if it fails.

## Changes from upstream

The portable manifest and compatibility metadata are adapted for ChatGPT. The skill and explicit-invocation policy are retained; local execution hooks and host-specific installers are omitted. No external server, executable, or credentials are included.

A private package was successfully created in ChatGPT; behavioral validation and public distribution through its plugin directory are not yet verified.

## Credits

Original author: [Ayoub Ghriss](https://github.com/ayghri). Original repository: [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd). Adaptation maintained by [venvanse30mg](https://github.com/venvanse30mg), with AI assistance. Licensed under the original [MIT License](LICENSE). This is not a medical tool or an official OpenAI or upstream-author product.
