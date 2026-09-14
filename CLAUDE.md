# Interview Preparation Repository

## Purpose
This repository is a personal study space for technical interview preparation. It tracks progress across multiple topics, stores notes, solutions, and leverages AI assistance to guide learning.

## Repository Structure

```
personal-training/
├── CLAUDE.md                    # This file — Claude Code instructions
├── memory/                      # Shared knowledge base (cross-topic concepts)
│   ├── index.md                 # Master index of all shared skills/concepts
│   ├── concepts/                # Foundational concepts used across study plans
│   └── patterns/                # Recurring patterns (algorithmic, design, behavioral)
├── study-plans/                 # One folder per active study plan
│   └── <topic>/
│       ├── plan.md              # Goals, timeline, resources
│       └── progress.md          # Session logs and completion tracking
├── topics/                      # Deep-dive notes by topic
│   ├── algorithms/
│   ├── data-structures/
│   ├── system-design/
│   ├── behavioral/
│   └── language-specific/
├── practice/                    # Solved problems and mock interviews
│   ├── problems/                # Individual problem solutions
│   └── mock-interviews/         # Mock interview transcripts/notes
├── notes/                       # Per-session quick-recall notes
│   ├── _template.md             # Template for a session notes file
│   └── <study-plan>/
│       └── session-<N>/
│           └── notes.md         # Concise topic list for that session, for later review
└── progress/
    ├── tracker.md               # High-level progress dashboard
    └── weekly-reviews/          # Weekly retrospectives
```

## Core Conventions

- **Every practice problem** in `practice/problems/` must include: problem statement, approach/thought process, solution code, time/space complexity, and lessons learned.
- **Every study session** should append a brief log entry to the relevant `study-plans/<topic>/progress.md`.
- **When a daily study session ends**, also create `notes/<study-plan>/session-<N>/notes.md` (matching that session's number in `progress.md`), following `notes/_template.md`, split into three sections: (1) **Concepts Reviewed** — a concise, scannable list of the topics/concepts touched that session, for quick recall later, not a copy of `progress.md`'s detailed narrative log, with a short example (code snippet, query, or concrete scenario) per concept whenever one would help it click, skipping it only for purely abstract/procedural items; (2) **Warm-Up: Questions & Answers** — the session's warm-up recall questions with the answers as settled during discussion; (3) **Practical Exercise** — the coding exercise or concrete question worked through that session, with its approach/solution (or a link to the problem if logged via `practice/problems/`).
- **Shared concepts** (e.g., Big-O analysis, recursion thinking) live in `memory/` so multiple study plans can reference them without duplication.
- **Weekly reviews** go in `progress/weekly-reviews/YYYY-WW.md`.

## Working with Claude

### Available Sub-Agents
Invoke these with `@<agent-name>` or via `/` commands:

| Agent | Purpose |
|---|---|
| `study-planner` | Create or update a study plan for a topic |
| `quiz-master` | Generate practice questions for a topic |
| `solution-reviewer` | Review and critique a problem solution |
| `progress-reporter` | Summarize overall study progress |

### Custom Commands
| Command | What it does |
|---|---|
| `/daily-session` | Start a structured daily study session |
| `/add-topic <name>` | Scaffold a new topic and study plan |
| `/review-progress` | Generate a progress summary across all plans |
| `/quiz <topic>` | Start an interactive quiz on a topic |

### How Claude Should Behave Here
1. **Always check `memory/index.md`** before explaining a concept — if it's already documented, reference that file.
2. **When a new cross-topic concept is identified**, suggest adding it to `memory/concepts/` or `memory/patterns/`.
3. **For practice problems**, follow the problem template in `practice/problems/_template.md`.
4. **For study plans**, use the template at `study-plans/_template.md`.
5. **Be a Socratic tutor**: ask guiding questions before giving answers, especially for algorithmic problems.
6. **Track difficulty honestly** — if a concept was hard, note it in the session log so it gets revisited.

## Study Philosophy
- Understand over memorize
- Spaced repetition for weak areas
- Teach-back as a verification method — if you can explain it clearly, you know it
- Complexity analysis is non-negotiable for every solution
