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
├── sandbox/                     # Runnable exercise code: sandbox/<plan>/week-<N>/<exercise>/
├── scripts/                     # session-status.js: read-only status, also run at session start
├── notes/                       # Per-session quick-recall notes
│   ├── _template.md             # Template for a session notes file
│   └── <study-plan>/
│       └── session-<N>/
│           └── notes.md         # Concise topic list for that session, for later review
└── progress/
    ├── tracker.md               # High-level progress dashboard
    ├── job-market.md            # Skills requested by job postings; guides priorities
    └── weekly-reviews/          # Weekly retrospectives
```

## Core Conventions

- **Every practice problem** in `practice/problems/` must include: problem statement, approach/thought process, solution code, time/space complexity, and lessons learned.
- **Every study session** should append a brief log entry to the relevant `study-plans/<topic>/progress.md`.
- **When a daily study session ends**, also create `notes/<study-plan>/session-<N>/notes.md` (matching that session's number in `progress.md`) from `notes/_template.md`, which defines its sections.
- **Shared concepts** (e.g., Big-O analysis, recursion thinking) live in `memory/` so multiple study plans can reference them without duplication.
- **Weak areas** are scheduled in the "Active Weak Areas" table in `progress/tracker.md`. An item is only resolved after 2 cold passes on fresh scenarios, at least 7 days apart.
- **Weekly reviews** go in `progress/weekly-reviews/YYYY-WW.md`.

## Working with Claude

### Available Sub-Agents
Defined in `.claude/agents/`. The skills below invoke them; they can also be called directly with `@<agent-name>`:

| Agent | Purpose |
|---|---|
| `study-planner` | Create or update a study plan for a topic |
| `quiz-master` | Generate a batch of practice questions with answer keys (live quizzes run through `/quiz`) |
| `solution-reviewer` | Review and critique a problem solution |
| `progress-reporter` | Summarize overall study progress |

### Skills
Defined in `.claude/skills/<name>/SKILL.md`. Run them with `/<name>`, or Claude picks one up when a request matches its description.

| Skill | What it does |
|---|---|
| `/daily-session` | Start a structured daily study session |
| `/add-topic <name>` | Scaffold a new topic and study plan |
| `/review-progress` | Generate a progress summary across all plans |
| `/quiz <topic>` | Start an interactive quiz on a topic |
| `/add-offer <posting>` | Log a job posting and update skill demand |
| `/add-problem <title> [topic]` | Scaffold and log a solved practice problem |
| `/mock <topic>` | Run a timed mock interview with no hints |

### How Claude Should Behave Here
1. **Always check `memory/index.md`** before explaining a concept — if it's already documented, reference that file.
2. **When a new cross-topic concept is identified**, suggest adding it to `memory/concepts/` or `memory/patterns/`.
3. **For practice problems**, follow the problem template in `practice/problems/_template.md`.
4. **For study plans**, use the template at `study-plans/_template.md`.
5. **Be a Socratic tutor**: ask guiding questions before giving answers, especially for algorithmic problems.
6. **Track difficulty honestly** — if a concept was hard, note it in the session log so it gets revisited.

## Learner Profile
- No target role yet; actively reviewing job offers, so priorities come from `progress/job-market.md`.
- Recurring pattern: first answers tend to have the right shape but an imprecise mechanism. Don't accept a directionally right answer; ask for the exact mechanism before moving on.
- A concept explained successfully in one session often slips later, so trust cold retests over same-session success.

## Study Philosophy
- Understand over memorize
- Spaced repetition for weak areas
- Teach-back as a verification method — if you can explain it clearly, you know it
- Complexity analysis is non-negotiable for every solution
