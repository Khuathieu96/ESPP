# GitHub Copilot Awesome Toolkits Guide

You mentioned 6 toolkits (the intro text lists 5, but I'll also include "Chat Modes / Configurations" as a 6th). For each, I'll give you:

- What it is (in plain language)
- Daily use case
- 1–2 concrete actions you can start doing today

---

## 1. Awesome Agents

**Specialized Copilot agents that integrate with MCP servers and tools.**

### What this means for you

These are special-purpose Copilot "personas" or "bots" that are really good at certain workflows (e.g., testing, refactoring, API calls, data analysis, etc.).

Instead of talking to a generic Copilot, you ask a specific agent that is tuned for a job.

### Daily use case

- Need a test-writing buddy
- Need a refactoring partner
- Need a documentation writer
- You pick the agent that matches the job

### Actions to start using them

#### 1. Identify available agents in the repo

Look for something like:

- `agents/`
- `awesome-agents/`
- or docs listing agent names and purposes

Typical examples: `test-agent`, `docs-agent`, `refactor-agent`, `api-agent`, etc.

#### 2. Form a daily habit: "Always call the right agent for the job"

In Copilot Chat (IDE or GitHub), when you start a task:

**For tests:**

```
Use the testing agent. Generate unit tests for this function following our project's test style and edge cases.
```

**For refactors:**

```
Use the refactor agent. Refactor this function for readability and maintainability without changing behavior. Explain your changes.
```

**For documentation:**

```
Use the documentation agent. Generate docstrings and a short usage example for this module based on the source code.
```

> **Note:** Once you know the exact syntax for invoking agents in this repo (e.g., `/agent test` or a specific prompt template), we can tighten this further.

---

## 2. Awesome Prompts

**Focused, task-specific prompts for generating code, docs, or solving problems.**

### What this means for you

These are "prompt recipes": copy-paste-able instructions you use with Copilot to get good results for common tasks.

You don't have to invent the prompt each time; you reuse a proven template.

### Daily use case

- You're starting a new feature, bugfix, test, migration, or doc.
- Instead of typing something vague ("help me fix this"), you use a sharp, structured prompt.

### Actions to start using them

#### 1. Locate the prompts

Look for directories/files like:

- `awesome-prompts/`
- `prompts/`
- `*.prompt.md` or `*.prompt.json`

Each prompt usually has:

- A name (`bugfix`, `write-tests`, `api-endpoint`, `doc-summary`, etc.)
- A template with placeholders (e.g., `<PASTE_CODE_HERE>`, `<GOAL>`)

#### 2. Create a small "prompt library" for yourself

Pick 3 prompts most relevant to your daily work (for example):

- "Implement a small feature"
- "Write tests for a function"
- "Explain a legacy file"

Save them in a personal note or a `copilot-cheatsheet.md` file.

#### 3. Use them intentionally every day

Examples you might actually run:

**For adding a small feature:**

```
You are an expert in this codebase. Goal: Implement <FEATURE_DESCRIPTION>. Constraints: Follow existing patterns, keep changes minimal, and suggest tests. Here is the relevant file:

```<PASTE FILE>```
```

**For tests:**

```
Generate comprehensive unit tests for the following function. Cover edge cases and failure scenarios, and follow the existing test patterns in this project:

```<PASTE FUNCTION>```
```

**For understanding code:**

```
Explain the responsibility of this file, its key functions, and how it fits into the overall system. Point out any potential risks or smells:

```<PASTE FILE>```
```

---

## 3. Awesome Instructions

**Coding standards and best practices for certain files or the whole project.**

### What this means for you

These are rules + style guides that you can "feed" to Copilot so it writes code like your team wants.

Examples:

- "All React components must use hooks X and pattern Y"
- "All APIs must validate input in this standard way"
- "File naming / folder organization rules"

### Daily use case

- You're creating or editing files that match a pattern (e.g., `*.service.ts`, `routes/*.py`, `components/*.tsx`).
- You want Copilot to follow your team's standards by default.

### Actions to start using them

#### 1. Find the instruction sets

Look for:

- `awesome-instructions/`
- `instructions/`
- Configs that map file globs to instructions (e.g., `.copilot-instructions.json` or similar)

You'll often see:

- A description of when the instruction applies (file patterns)
- Specific rules to follow

#### 2. When editing a file that matches a pattern, remind Copilot of the instructions

Before you ask for help in that file, prompt:

```
For this file, use the Awesome Instructions for <PATTERN_NAME> from our repo. Follow those standards when you generate or refactor code below:

```<PASTE FILE>```
```

Then ask for the task:

- "Add a new method to handle X."
- "Refactor this logic to follow SRP and our error-handling convention."
- "Generate docstrings and logging according to the instructions."

#### 3. Turn this into a habit: "Always mention instructions for new code"

Anytime you create new files or big features, make it a ritual:

Ask Copilot:

```
Summarize the relevant Awesome Instructions that apply to this directory or file type.
```

Then:

```
Now generate the implementation following those instructions.
```

---

## 4. Awesome Skills

**Self-contained folders with instructions + resources for specialized tasks.**

### What this means for you

These are like mini-plugins made out of files + docs: each "skill" teaches Copilot how to do something specialized.

Examples of skills:

- "Migrate SQL schema changes safely"
- "Analyze performance traces"
- "Generate OpenAPI endpoints with strict validation"
- "Write threat models"

Each skill usually has:

- A README / instructions
- Sample inputs/outputs
- Maybe configs/scripts

### Daily use case

You're doing non-trivial tasks that repeat over time, like:

- Database migrations
- API design
- Security reviews
- CI/CD edits

Instead of figuring it out again from scratch, you "activate" the relevant skill.

### Actions to start using them

#### 1. Explore the available skills

Look for a directory like:

- `awesome-skills/`
- `skills/`

Each subfolder is typically one skill: `db-migration/`, `api-design/`, `performance-debug/`, etc.

#### 2. Pick 1 skill that matches things you actually do weekly

For example, if you often touch database code:

- Read the skill's README or main instruction file.
- Note:
  - What context it expects (e.g., schema, existing migrations).
  - Example prompts.

#### 3. Use that skill next time you do that task

Example with a DB migration skill:

```
Use the 'db-migration' Awesome Skill from our repo. I need to add a new column foo to table bar with minimal downtime. Here is the current schema and the constraints:

```<SCHEMA>```

Generate a migration plan and the actual migration scripts, following the skill's best practices.
```

#### 4. Turn it into a routine

> "Every time I do X, I use the matching skill and its prompt template."

---

## 5. Awesome Collections

**Curated sets of prompts, instructions, and chat modes around themes.**

### What this means for you

These are pre-bundled workflows. Instead of manually combining:

- a prompt
- an agent
- an instruction set
- a skill

…the collection gives you a ready-to-use "mode" for a specific theme:

- "Testing Mode"
- "Refactoring Mode"
- "Onboarding / Learning the Codebase"
- "Security Review"
- "API Design"

### Daily use case

You have a theme for your current session:

- "Today I'm mostly writing tests."
- "This afternoon I'm refactoring legacy code."
- "I'm onboarding to this service."

You enter the corresponding "collection mode" and stay in it for that work block.

### Actions to start using them

#### 1. Locate the collections

Look for:

- `awesome-collections/`
- `collections/`

Each collection usually:

- Lists which prompts, agents, and instructions it bundles.
- Has a "how to use" or "start here" prompt.

#### 2. Choose a collection that matches your current focus

Examples of how you might use them in Copilot Chat:

**Testing day:**

```
Activate the 'Testing Collection' from our Awesome Collections. I'm working on <MODULE> today. Guide me through reviewing existing tests, identifying gaps, and writing new tests step by step.
```

**Refactor session:**

```
Activate the 'Refactoring Collection'. I want to clean up this legacy module with minimal behavior change. Start by analyzing risks, then suggest a sequence of safe refactors.
```

#### 3. Work in "modes" instead of ad-hoc prompts

> Think: "Now I'm in Testing Mode" rather than "I'll just randomly ask Copilot something."

---

## 6. Chat Modes / Configurations

**_(implicit 6th toolkit)_**  
_(Often part of agents/collections, but worth calling out as its own "thing.")_

### What this means for you

These are pre-configured chat personas/settings:

- **Tone** (strict / exploratory / concise / verbose)
- **Goals** (reviewer, teacher, implementer, planner)
- **Risk tolerance** (very safe vs. exploratory refactor)

### Daily use case

You want Copilot to behave as:

- A **teacher** when learning a new area
- A **strict reviewer** when checking production-critical code
- A **generator** when exploring new ideas

### Actions to start using them

#### 1. Find any defined chat modes

Look in:

- `chat-modes/`
- `modes/`
- Or see mode descriptions under `awesome-collections`.

These might be defined as:

- Named configurations (`reviewer-mode`, `mentor-mode`, etc.)
- Or specific "system prompts" included in the repo.

#### 2. Pick a default mode for each regular activity

**When reading unfamiliar code:**

```
Use the 'Mentor' mode from this repo. Explain this module like I'm new, and quiz me with a few questions at the end to check my understanding.
```

**When reviewing:**

```
Use the 'Strict Reviewer' mode. Review this PR focusing on correctness, performance, and security. Be explicit and critical.
```

**When coding:**

```
Use the 'Pair Programmer' mode. Suggest refactors and tests as we go, but ask clarifying questions before major changes.
```

---

**End of Guide**
