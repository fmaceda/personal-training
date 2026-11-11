# Personal Interview Training

A structured repository for tracking technical interview preparation — algorithms, data structures, system design, and behavioral.

## Quick Start

```
# Start a study session
/daily-session

# Add a new topic to study
/add-topic <topic-name>

# Review your progress
/review-progress

# Run a quiz on a topic
/quiz <topic-name>
```

## Structure

| Folder | Purpose |
|---|---|
| [CLAUDE.md](CLAUDE.md) | Claude Code instructions and conventions |
| [memory/](memory/) | Shared knowledge base — concepts and patterns reused across all study plans |
| [study-plans/](study-plans/) | One folder per active topic with plan + session logs |
| [topics/](topics/) | Deep-dive notes organized by topic |
| [practice/](practice/) | Solved problems and mock interview logs |
| [progress/](progress/) | Dashboard and weekly reviews |
| [.claude/agents/](.claude/agents/) | Claude sub-agents (study-planner, quiz-master, etc.) |
| [.claude/skills/](.claude/skills/) | Skills, run as slash commands (`/daily-session`, `/quiz`, etc.) |

## Memory Base
The `memory/` folder is the knowledge hub. Concepts and patterns documented here are referenced by multiple study plans so knowledge isn't siloed or duplicated.

- [memory/index.md](memory/index.md) — master index of all entries
- [memory/concepts/](memory/concepts/) — foundational concepts (complexity, recursion, OOP, etc.)
- [memory/patterns/](memory/patterns/) — reusable techniques (two pointers, sliding window, BFS/DFS, DP, etc.)
