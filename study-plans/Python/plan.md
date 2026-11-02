# Study Plan: Python

**Created**: 2026-09-28  
**Target completion**: TBD  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: ?

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain dynamic typing, duck typing, LEGB scoping/closures, decorators, and context managers (`with`, `__enter__`/`__exit__`) with correct code-trace examples.
- [ ] Use core data structures idiomatically — list/tuple/dict/set semantics and complexity, plus `collections` types (`deque`, `defaultdict`, `Counter`, `namedtuple`) — choosing the right one under time pressure.
- [ ] Explain Python OOP mechanics — `__init__`/dunder methods, inheritance/MRO, properties, `@staticmethod` vs `@classmethod` — mapped onto the general OOP model (see [OOP Principles](../../memory/concepts/oop-principles.md)).
- [ ] Use type hints, `dataclasses`, and `Protocol`, and explain what type checking does and doesn't do at runtime.
- [ ] Write and reason about generators/`yield`, comprehensions, `lambda`, and `map`/`filter`/`functools.reduce`, including lazy-evaluation trade-offs.
- [ ] Explain the GIL and correctly choose between `threading`, `multiprocessing`, and `asyncio` for a given workload (I/O-bound vs CPU-bound).
- [ ] Identify and avoid idiomatic gotchas — mutable default arguments, shallow vs. deep copy, `is` vs `==`, EAFP vs. LBYL exception handling.
- [ ] Solve algorithmic coding problems in Python with idiomatic built-in usage and correct complexity analysis.

**Definition of "ready"**: Given a fresh snippet, I can predict the exact output and explain the mechanism (scoping, mutability, or MRO), justify a concurrency model for a workload, and solve a timed coding problem idiomatically with correct complexity, without hints. General Medium-problem speed comes from the [Algorithms](../algorithms/plan.md) plan.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md)
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md)
- [ ] [Recursion Fundamentals](../../memory/concepts/recursion-fundamentals.md)
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — general model that Python's class/`__init__`/dunder/MRO mechanics map onto
- [ ] *(add others as relevant)*

**Note**: No Python-specific `memory/concepts/` or `memory/patterns/` entries exist yet. As they come up during sessions, propose new shared entries per the `CLAUDE.md` convention — likely candidates: GIL/concurrency model (`threading` vs `multiprocessing` vs `asyncio`), the mutable-default-argument gotcha, and generators/iterators mechanics.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Python official docs — Language Reference](https://docs.python.org/3/reference/) | Website | High |
| [Python official docs — `collections`, `itertools`, `functools`](https://docs.python.org/3/library/) | Website | High |
| *Fluent Python* (Luciano Ramalho, book) | Book | High |
| [Real Python](https://realpython.com) | Website | Medium |
| *Effective Python* (Brett Slatkin, book) | Book | Medium |
| [Python `asyncio` docs](https://docs.python.org/3/library/asyncio.html) | Website | Medium |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Language Mechanics — Typing, Scoping, Closures, Decorators, Context Managers
**Goal**: Be able to trace scoping/closures from memory, explain dynamic vs. duck typing, and implement a decorator and a context manager from scratch.  
**Tasks**:
- [ ] Read: Python docs — Data model, scopes and namespaces (LEGB)
- [ ] Set up: a `venv` and `pyproject.toml`, installing a dependency with `pip`. Compare them with `node_modules` and `package.json`, and say what activating an environment changes
- [ ] Read: Real Python — closures, decorators, context managers
- [ ] Trace: 5–6 "what does this print?" snippets covering closures, late-binding in loops, and decorator ordering
- [ ] Implement: a parameterized decorator (e.g., timing/retry) and a custom context manager via `__enter__`/`__exit__` and via `contextlib.contextmanager`
- [ ] Review: [Recursion Fundamentals](../../memory/concepts/recursion-fundamentals.md) as a warm-up refresher

**Checkpoint**: Given an unfamiliar snippet mixing closures in a loop and a stacked decorator, can I predict the exact output and explain why?

---

### Week 2: Data Structures, `collections`, and Idiomatic Gotchas
**Goal**: Choose the right built-in or `collections` type under time pressure, and avoid the classic Python correctness traps.  
**Tasks**:
- [ ] Read: Python docs — list/tuple/dict/set complexity (CPython implementation notes), `collections` (`deque`, `defaultdict`, `Counter`, `namedtuple`)
- [ ] Practice: rewrite 3–4 "manual" solutions using idiomatic `collections`/built-ins instead
- [ ] Trace/debug: mutable default argument gotcha, shallow vs. deep copy (`copy.copy` vs `copy.deepcopy`), `is` vs `==` on small ints/strings and custom objects
- [ ] Practice: EAFP vs. LBYL exception handling — rewrite an LBYL snippet as EAFP and justify the choice
- [ ] Flag: propose a `memory/concepts/` or `memory/patterns/` entry for the mutable-default-argument gotcha if it proves broadly reusable

**Checkpoint**: Given a snippet with a mutable default argument or an `is`/`==` trap, can I spot the bug and fix it without hints?

---

### Week 3: OOP, Functional Features, and Generators/Iterators
**Goal**: Fluently use Python's OOP mechanics and functional/lazy-evaluation features.  
**Tasks**:
- [ ] Read: Python docs — classes, dunder methods, MRO (`__mro__`, `super()` in multiple inheritance), `@staticmethod`/`@classmethod`/`@property`
- [ ] Review: [OOP Principles](../../memory/concepts/oop-principles.md) and map each concept onto its Python syntax
- [ ] Implement: a small class hierarchy using properties, classmethods as alternate constructors, and dunder methods (`__eq__`, `__repr__`, `__iter__`)
- [ ] Implement: rewrite one class as a `dataclass`, add type hints with a `Protocol`, and run `mypy`. Show a value that passes at runtime but fails type checking, and say why
- [ ] Implement: a generator-based iterator (`yield`) for a custom sequence, and compare against an eager (list-building) equivalent for memory/time trade-offs
- [ ] Practice: comprehensions (list/dict/set/generator) vs. equivalent `map`/`filter`/`functools.reduce`, and readability trade-offs
- [ ] Flag: propose a `memory/concepts/` entry for generators/iterators mechanics if it proves broadly reusable

**Checkpoint**: Can I implement a custom iterable/iterator (or generator equivalent) and explain lazy vs. eager evaluation trade-offs on the spot?

---

### Week 4: Concurrency (GIL), Practical Coding, and Mock Interview
**Goal**: Correctly reason about the GIL and pick the right concurrency model, then perform under interview conditions.  
**Tasks**:
- [ ] Read: Python docs / reputable references — the GIL, `threading` vs `multiprocessing` vs `asyncio`, when each applies (I/O-bound vs CPU-bound)
- [ ] Practice: convert a blocking I/O-bound script to `asyncio`, and a CPU-bound script to `multiprocessing`, explaining why `threading` alone wouldn't help the CPU-bound case
- [ ] Practice: `asyncio.gather` vs. awaiting sequentially, and a `time.sleep` inside a coroutine. Predict the timings, and explain what blocks the event loop, compared with Node
- [ ] Trace: a shared `count += 1` across threads. Explain from its separate read, add, and write steps why the GIL does not make it atomic, then fix it with `threading.Lock`. A run may not show lost updates, so don't treat a correct total as proof
- [ ] Implement: `pytest` tests for one practice problem using a fixture, `parametrize`, and `monkeypatch`
- [ ] Flag: propose a `memory/concepts/` entry for the GIL/concurrency model if it proves broadly reusable
- [ ] Implement (timed, 15–20 min each): 2–3 algorithmic coding problems in Python with idiomatic built-in usage and correct complexity analysis
- [ ] Log: any weak areas surfaced this week in the tracker's "Active Weak Areas"
- [ ] Mock interview: run a Python-focused mock session (see `practice/mock-interviews/`) covering language-trace questions + one live-coding problem
- [ ] Log a session entry in `progress.md` and session notes under `notes/Python/session-<N>/notes.md`

**Checkpoint**: Can I correctly justify a concurrency model choice for a given workload and complete a live-coding problem within time limits with correct complexity analysis?

---

## Resources Used
*(Track what actually helped)*
