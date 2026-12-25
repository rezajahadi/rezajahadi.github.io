---
title: "Stop Using Frontier Models for Everything: An Advisor-Based Workflow in Codex"
description: >-
  Use a stronger reasoning model at selected decision points while keeping
  everyday implementation and verification with one primary agent.
urlSlug: codex-advisor-workflow
pubDate: 2026-12-22
tags:
  - Codex
  - Developer Tools
contentType: article
draft: false
---
## Spend deeper reasoning where it changes the outcome

Changing an existing component, adding a route, and running a formatter usually have clear acceptance criteria. Choosing a data migration strategy or explaining an intermittent failure takes a different kind of work. Uncertainty spans more of the system, and an early mistake can make every subsequent step more expensive.

An advisor-based workflow gives one primary agent ownership of the task. It reads the repository, implements changes, runs tests, and checks the result. At a few decision points it asks a separate model for analysis. The advisor receives the relevant evidence and returns options, likely failure modes, and ways to distinguish between them. The primary agent decides what to implement and verifies it.

```text
Developer
    |
    v
Primary implementation agent
    |
    |-- Routine work ----> Implement and test directly
    |
    |-- Complex decision --> Consult frontier advisor
                                  |
                                  v
                           Return recommendations
                                  |
                                  v
                         Primary agent implements and tests
```

## Choose the primary model

In the Codex CLI, use `/model` to see what your account and workspace offer. Choose a model suited to the repository and the usual implementation tasks. GPT-6.2 Sol is one example for everyday coding. You can select it for a CLI session with:

```bash
codex --model gpt-6.2-sol
```

For a persistent CLI default, use top-level settings in your user `~/.codex/config.toml`. Start with an effort the selected model supports and adjust it when the problem calls for more analysis.

```toml
model = "gpt-6.2-sol"
model_reasoning_effort = "medium"
```

These examples target local Codex. The installed CLI tested for this draft was `codex-cli 0.179.0`. Its bundled catalog listed `gpt-6.2-sol` and `gpt-6.3-astra`, with `medium` and `high` available for both. The bundled catalog describes the CLI build. Your account’s model picker is the check for access.

## Create a dedicated advisor

Codex supports standalone TOML definitions in `~/.codex/agents/` for a personal agent and `.codex/agents/` for a project agent. In a project where the team wants a shared role, add `.codex/agents/advisor.toml`.

```toml
name = "advisor"
description = "Engineering advisor for architecture, difficult failures, and independent review."
model = "gpt-6.3-astra"
model_reasoning_effort = "high"

developer_instructions = """
Review the evidence and recommend the smallest sound approach.
Identify alternatives, assumptions, and ways to verify the recommendation.
Inspect relevant files when useful. Report findings without changing files.
"""
```

The required custom-agent fields are `name`, `description`, and `developer_instructions`. The optional model and reasoning effort settings let the advisor differ from the parent session. Confirm both choices in your environment before adopting them.

Ask the primary agent directly to delegate a question to `advisor` and wait for its response. In the interactive CLI, `/subagents` lets you inspect and switch among subagent threads. The advisor name is used in the delegation request.

Subagents inherit the parent’s sandbox and approval settings. The instruction to leave files alone is behavioral guidance. A parent with write access passes those permissions to its subagents. To enforce read-only permissions during an independent review, run that review in a read-only session under the applicable workspace policy.

## Put consultation rules in AGENTS.md

Place durable instructions in the repository’s `AGENTS.md` so they apply to future tasks. Explain when to delegate, what the advisor should receive, and who owns implementation.

```markdown
For routine changes, implement and verify directly.

Consult the advisor before choosing an architecture with lasting consequences,
when evidence supports several plausible explanations for a difficult failure,
or when a decision can affect compatibility or data integrity.

Give the advisor a focused question, relevant evidence, and the options already
considered. Wait when its recommendation affects the next change.

For significant changes, ask for an independent review after local validation.
The primary agent evaluates findings, makes edits, and reruns the relevant checks.
```

Current local Codex releases can delegate when prompted directly or when applicable project or skill instructions request it. The agent uses the file as guidance and applies judgment about when to delegate. If a decision requires consultation, ask for it directly and inspect the subagent result before proceeding.

## Use it at concrete decision points

| Situation | Give the advisor | Ask it to return |
| --- | --- | --- |
| Static site migration | Existing routes, hosting behavior, and proposed URL changes | Which URLs need compatibility and how to verify the generated site |
| Intermittent build failure | A minimal log, environment differences, and hypotheses already tested | The next diagnostic that best distinguishes the remaining causes |
| Data format change | Existing readers, older data examples, and rollback constraints | A migration sequence and checks for partial failure |
| Independent review | The diff, intended behavior, and checks already run | Regressions and gaps, prioritized by impact with file references |

For instance, a static site migration can be implemented routinely once the routing and publishing choices are settled. Before that work, an advisor can check whether direct links will survive and whether drafts could leak through a generated feed or sitemap. Afterward, send the actual checks and ask it to look for cases they missed.

For a difficult failure, share the smallest repeatable symptom and what you have already ruled out. Ask for one or two discriminating checks. The primary agent can then run them and compare the result with the hypotheses.

## Request a final review

A fresh advisor thread can look for problems the implementation conversation overlooked. Give it the task requirements, the diff, known edge cases, and the test results. Ask for findings with file references and a short explanation of the impact. Resolve each finding against the code and rerun any affected checks.

The official configuration reference also documents a separate model override for interactive `/review`:

```toml
review_model = "gpt-6.3-astra"
```

The installed CLI accepted this setting in a strict startup configuration check. Interactive `/review` model selection remains unverified here. The consultation used the configured Astra role in the task environment. The standalone TOML example follows the documented local CLI schema.

## Account for the overhead

Every consultation takes context, model work, and time. A subagent may use more total tokens than a comparable single-agent run. Prices, usage limits, and model availability depend on the account and product surface, and a second answer is useful only if it improves the decision or catches an issue worth fixing.

Try this on changes where you can compare the review findings, rework, elapsed time, and usage against your normal workflow. Keep the advisor’s question focused. A clean handoff should preserve the constraints and make it easy for the primary agent to test a recommendation.

## Conclusion

Give one agent ownership of implementation and verification. Call an advisor for specific decisions where another model can challenge an assumption, propose a better diagnostic, or find a regression. Keep the workflow only where the quality of those decisions justifies the added time and usage.

## References

- [OpenAI’s Codex subagents guide](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [OpenAI’s AGENTS.md guide](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [OpenAI’s Codex configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference)
- [OpenAI’s developer commands reference](https://learn.chatgpt.com/docs/developer-commands)
- [OpenAI’s model guide for the CLI](https://learn.chatgpt.com/docs/models?surface=cli)
