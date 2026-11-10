# Study Plan: Engineering Fundamentals

**Created**: 2026-11-10  
**Target completion**: TBD  
**Current level** (1–5): 2  
**Hours/week available**: 3–5  
**Target role/company**: None yet; priorities come from `progress/job-market.md`

---

## Scope note
This plan owns the concepts underneath the framework and provider plans, as scoped in [`topics/engineering-fundamentals/README.md`](../../topics/engineering-fundamentals/README.md). Where another plan already covers something, this plan links to it instead of re-teaching it. Express and Vitest appear below only as a convenient vehicle for the labs.

| Area | This plan owns | Owned elsewhere |
|---|---|---|
| Git and Linux | Object model, recovery, shell, processes, signals, permissions | Handling `SIGTERM` in a Node server: [Node.js](../Node.js/plan.md) post-plan follow-ups. `.env` and `.gitignore` hygiene: [Express](../Express/plan.md) Week 2 |
| Docker and CI/CD | Layers and caching, isolation, PID 1, pipeline ordering, build once and promote | Containerizing Angular and Express with Compose: [MEAN Stack](../mean-stack/plan.md) Week 2. Orchestration, IaC, rolling/blue-green/canary, CI/CD as a design exercise: [Cloud Computing](../cloud-computing/plan.md) Weeks 1, 4, 5. Provider pipelines: [AWS](../AWS/plan.md) Week 4, [Azure](../Azure/plan.md) |
| Testing | Choosing test levels, test doubles, assertion precision, flakiness | Vitest timers and mocked I/O: [Node.js](../Node.js/plan.md) Week 4. Supertest: [Express](../Express/plan.md) Week 3. Cross-stack tests: [MEAN Stack](../mean-stack/plan.md) Week 2. Spring test slices: [Java](../Java/plan.md) Week 7. `pytest`: [Python](../Python/plan.md) Week 4 |
| OS | Processes vs. threads, virtual memory, races at the instruction level, deadlock conditions | Database deadlocks and isolation levels: [Databases](../databases/plan.md) Week 2. Language concurrency: [Java](../Java/plan.md) Week 5, [Python](../Python/plan.md) Week 4, [Node.js](../Node.js/plan.md) Week 4, [C#](../C-Sharp/plan.md). Garbage collection: [Node.js](../Node.js/plan.md) Week 4, [Java](../Java/plan.md) Week 6 |
| Networking | The request path: DNS, TCP, TLS, HTTP versions, observed with real tools | VPCs, load balancer placement, DNS routing policies, CDNs: [Cloud Computing](../cloud-computing/plan.md) Week 2, [AWS](../AWS/plan.md) Week 2. L4 vs. L7 and WebSockets: [System Design](../system-design/plan.md) Weeks 1, 4 |
| Application security | Attack mechanisms for injection, XSS, CSRF, and broken access control; secrets after a leak | `eval`, dependency CVEs, NoSQL injection: [Node.js](../Node.js/plan.md) Week 4. Sessions vs. JWT, `helmet`, rate limiting: [Express](../Express/plan.md) Weeks 2–3. Token storage, CORS, refresh tokens: [MEAN Stack](../mean-stack/plan.md) Week 1. Framework defenses: [Django](../Django/plan.md), [Prisma](../Prisma/plan.md). IAM and WAF: [AWS](../AWS/plan.md) Week 3 |

Designing for failure (circuit breakers, retries, observability) stays with [System Design](../system-design/plan.md) Week 4.

**Priorities**: [`progress/job-market.md`](../../progress/job-market.md) has no postings yet, so the five areas get equal weight. Reweight once `/add-offer` shows real demand.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] **Git**: for commit, merge, rebase, and reset, state exactly which objects and refs change, and recover work lost to a hard reset, a deleted branch, a bad rebase, or a dropped stash, cold, in under 10 minutes each.
- [ ] **Linux**: predict the result of an operation from mode bits (including on directories), inspect and signal a process, find what holds a port, and write a pipeline that answers a question about a log file.
- [ ] **Docker**: predict which layers rebuild after a given change, write a multi-stage, non-root Dockerfile from scratch, and explain what namespaces and cgroups each do and why PID 1 changes signal handling.
- [ ] **CI/CD**: build a working pipeline whose stages gate each other, justify the stage order, and explain why the artifact is promoted by digest rather than rebuilt.
- [ ] **Testing**: choose the lowest test level that can catch a given bug, justify each mock, rewrite weak assertions until a reintroduced bug fails them, and fix a flaky test at its root cause without retries or sleeps.
- [ ] **OS**: trace a race at the load/add/store level and list the possible results, name the four deadlock conditions and break one, and explain a page fault and RSS vs. virtual size.
- [ ] **Networking**: narrate a URL request from DNS through TCP, TLS, and HTTP, and find the slow phase from `curl` timing output.
- [ ] **Application security**: exploit and then patch SQL injection, XSS, CSRF, and broken access control in a local app, stating exactly what each attack relies on, and label every field in an API spec as client-supplied or server-derived before any code exists.

**Definition of "ready"**: Given a fresh scenario in any of the five areas, I can explain the exact mechanism and do the hands-on task cold, with no hints, in about 10 minutes per scenario. I have also passed the Week 6 mixed mock. A directionally right answer without the mechanism does not count.

**What 6 weeks can honestly deliver**: roughly level 3 to 3.5 of 5, meaning credible interview answers and working hands-on skill, not production operations experience. OS and networking share one week, so that week reaches core-mechanism depth only.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md) — reviewed in Week 4 and reused for the Week 6 regression tests.
- [ ] [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) — **not a pre-read.** Its tracker row is 0/2, so attempt the Week 4 checkpoint cold first, then review it in Week 6.
- [ ] Working Node.js and Express basics, from the completed [Node.js](../Node.js/plan.md) and [Express](../Express/plan.md) plans — used only to build lab apps.
- [ ] WSL2 with Ubuntu, Docker Desktop on the WSL2 backend, and a GitHub account — install before Week 2, since slow installs are not in the weekly estimates. Week 2 installs the remaining command-line tools.

**Gap flagged**: `memory/` has nothing yet on Git, the shell, containers, test strategy, OS concepts, networking, or web attacks. Seed these later, once each can be explained cold, and register them in `memory/index.md`. Only topics other plans would reuse are candidates:
- `memory/patterns/test-assertion-precision.md` and flaky-test root causes (Node.js, Express, Angular, Java, Python; the tracker's assertion row has no memory file)
- `memory/concepts/races-and-deadlocks.md` (Java, Python, C#, Databases; coordinate with the `threads-vs-event-loop` entry the [Java](../Java/plan.md) plan proposes)
- `memory/concepts/web-attack-mechanisms.md` for injection, XSS, and CSRF (Express, MEAN Stack, Django, Prisma)
- `memory/concepts/url-request-lifecycle.md` (System Design, Cloud Computing, AWS, Azure)
- `memory/concepts/container-image-layers.md` (MEAN Stack, Prisma, Java)

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Pro Git](https://git-scm.com/book/en/v2) — chapters named in Week 1 | Book (free) | High |
| [The Missing Semester of Your CS Education](https://missing.csail.mit.edu/) — shell, scripting, and command-line material | Course (free) | High |
| Linux `man` pages: `chmod(1)`, `signal(7)`, `proc(5)` | Reference | High |
| [Docker documentation](https://docs.docker.com/) — build cache, multi-stage builds, build secrets | Docs | High |
| [GitHub Actions documentation](https://docs.github.com/en/actions) | Docs | High |
| [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html) (Ham Vocke) | Article | High |
| [Mocks Aren't Stubs](https://martinfowler.com/articles/mocksArentStubs.html) and [Eradicating Non-Determinism in Tests](https://martinfowler.com/articles/nonDeterminism.html) (Martin Fowler) | Articles | High |
| [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) — chapters named in Week 5 | Book (free) | High |
| [High Performance Browser Networking](https://hpbn.co/) — chapters named in Week 5; predates HTTP/3 and TLS 1.3 as a final standard | Book (free) | High |
| [MDN HTTP documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP) — fills in HTTP/3 | Docs | Medium |
| [OWASP Top 10](https://owasp.org/www-project-top-ten/) — read the current edition | Website | High |
| [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) — SQL injection, XSS, CSRF | Website | High |
| [PortSwigger Web Security Academy](https://portswigger.net/web-security) — free labs for extra exploit practice | Course (free) | Medium |
| [Software Engineering at Google](https://abseil.io/resources/swe-book) — testing chapters | Book (free) | Low |
| [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) — only if postings ask for socket-level depth | Book (free) | Low |
| [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/) — extra target after Week 6 | Tool | Low |

---

## Week-by-Week Plan

**Pacing**: this plan sits in Backlog and is meant to run beside a main plan. Each week is sized at about 3 h 50 min (23 hours in total), including cold recall and the checkpoint. It fits 4 h/week with little slack.

| Week | Estimate | Verdict |
|---|---|---|
| 1 | 3 h 50 | Achievable; daily Git use helps |
| 2 | 3 h 50 | Achievable once WSL2 is installed |
| 3 | 3 h 50 | **Tight**: many small labs, and CI debugging can overrun |
| 4 | 3 h 50 | Achievable; existing test experience helps |
| 5 | 3 h 50 | **Tight**: two subjects, core mechanisms only |
| 6 | 3 h 50 | **Tight**: the lab and the mock leave no slack |

At 3 h/week, cuts will not close the gap, so extend to 8 weeks by giving Weeks 5 and 6 two weeks each. With no deadline, extending is better than rushing.

**What gets cut first, in order**: the Week 1 `git bisect` task, the Week 3 isolation lab, the Week 5 failure-modes lab, and the Week 4 mock-boundaries lab.

**Never cut**: cold recall, reflog recovery, the weak-assertions lab, exploit-then-patch, and the final mock.

**Rules for every week**:
- **Cold recall every week**: open each week with 10 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".
- **Checkpoints**: run them cold, at least a day after that week's last study session, with no notes, using `/quiz engineering-fundamentals` so scenarios are fresh. Do not reuse a scenario from this plan or from a lab. The exact mechanism is required: a right answer with the wrong or a vague cause fails, and needing a nudge counts as a hint. Log failed items in the tracker and carry them into the next week's recall.
- **Lab fixtures**: have the session tutor generate buggy or vulnerable code with the bugs undisclosed. A bug you planted yourself is not a real test. Predict before running anything.
- **Where labs live**: scripts and notes go in `sandbox/engineering-fundamentals/week-<N>/<exercise>/`. Keep shell scripts on LF line endings, because CRLF breaks them under Linux.
- **Logs**: each session gets a `progress.md` entry and session notes. These labs are not algorithm problems, so they stay in `sandbox/` rather than `practice/problems/`.

---

### Week 1: Git Internals and Recovery
**Goal**: Reason about Git as a graph of objects and refs, and recover lost work without guessing.  
**Safety**: run every lab in a throwaway repo under `~/ef-labs/`, never in this repository. A nested `.git` here would be picked up as an embedded repo, and these labs destroy history. Save only a script that recreates the scenario, plus notes.  
**Tasks**:
- [ ] Baseline (10 min): there are no earlier weeks yet, so write down from memory what a branch is on disk, what `reset --hard` changes, and what rebase does to existing commits. Keep the answers to compare at the checkpoint.
- [ ] Read (65 min): Pro Git 10.1–10.3 (plumbing, objects, references), 7.7 (Reset Demystified), and 3.6 (Rebasing).
- [ ] Trace (35 min), `week-1/object-model/`: create a commit using only `hash-object`, `update-index`, `write-tree`, `commit-tree`, and `update-ref`. Inspect each object with `cat-file -p`, and predict each hash change before making it.
- [ ] Lab (50 min), `week-1/reflog-recovery/`: recover from a hard reset, a deleted branch, a bad rebase, and a dropped stash using `reflog` and `fsck`. Then expire the reflog and prune to find the exact point where recovery stops being possible.
- [ ] Lab (30 min), `week-1/rebase-vs-merge/`: predict which commit hashes survive a merge and a rebase of the same history, then check. Show what `--force-with-lease` refuses that `--force` allows, and why rewriting shared history breaks teammates.
- [ ] Lab (15 min, cut first), `week-1/bisect/`: find a bad commit with `git bisect run`, and state how the number of steps grows with history length.

**Checkpoint** (25 min): Given a fresh sequence of Git commands and a drawing of the graph, can I redraw the graph afterward, naming every ref that moved and every object created? Can I say exactly why a given commit is or is not still recoverable, and do the recovery at the keyboard? "Git keeps history" is not a pass. Compare with the Week 1 baseline.

---

### Week 2: Linux, Shell, Processes, and Permissions
**Goal**: Work from the shell with an exact model of permissions, processes, signals, and streams.  
**Environment**: run the labs in the WSL home directory, because `/mnt/c` and `/mnt/e` do not show normal Unix permission behavior by default.  
**Tasks**:
- [ ] Cold recall (10 min, Week 1): what a branch is on disk, which objects a commit creates, and what keeps an unreferenced commit alive.
- [ ] Set up (15 min): confirm WSL2 works and install `strace`, `lsof`, and `dnsutils`.
- [ ] Read (30 min): The Missing Semester's shell and scripting material; `signal(7)` on the default actions.
- [ ] Lab (40 min), `week-2/permissions-lab/`: predict then run read, write, and execute on files and directories across modes and users. Find a case where you can delete a file you cannot write to, and explain why. Include `umask` and the sticky bit on `/tmp`.
- [ ] Lab (50 min), `week-2/process-signals/`: use `ps` and `/proc/<pid>/`, and trace a command with `strace -f -e trace=process` to see fork and exec. Write a script that traps `SIGTERM`, then compare `SIGTERM` with `SIGKILL`. Create a zombie and explain why it cannot be killed. Explain why `cd` has to be a shell builtin.
- [ ] Lab (40 min), `week-2/log-pipeline/`: answer "top 5 IPs by count of 5xx responses" on a sample access log with `grep`, `awk`, `sort`, and `uniq`. Predict the difference between `> f 2>&1` and `2>&1 > f`. Make a pipeline fail silently, then catch it with `set -euo pipefail`.
- [ ] Lab (20 min), `week-2/ports-and-fds/`: start a server, identify it with `ss -ltnp` and `lsof`, list its open descriptors in `/proc/<pid>/fd`, and explain the "address already in use" error.

**Checkpoint** (25 min): Given a fresh `ls -l` listing, user, and operation, can I predict the result and name the exact bit on the exact path component that decides it? Can I state what a process does on `SIGTERM` with and without a handler? At the keyboard: answer a fresh log question with one pipeline, and find what holds a given port.

---

### Week 3: Docker and CI/CD
**Goal**: Predict how images build and run, and build a pipeline whose order can be defended.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–2): reflog expiry, the directory execute bit, and `SIGTERM` vs. `SIGKILL`.
- [ ] Read (30 min): Docker docs on the build cache, multi-stage builds, and build secrets; the GitHub Actions overview of workflows, jobs, and `needs`.
- [ ] Lab (35 min), `week-3/layer-cache/`: containerize a tiny HTTP app badly on purpose. Predict which layers rebuild after a source change and after a lockfile change, verify with plain build output and `docker history`, then reorder the Dockerfile and add `.dockerignore`.
- [ ] Lab (25 min), `week-3/multi-stage/`: split build and runtime stages, run as non-root, and compare image sizes. This is about the mechanism; applying it to Angular and Express belongs to [MEAN Stack](../mean-stack/plan.md) Week 2.
- [ ] Lab (20 min), `week-3/pid1-signals/`: time `docker stop` with shell-form and exec-form `CMD`, with and without a signal handler and `--init`. Explain each timing using Week 2's signal model.
- [ ] Lab (15 min, cut first), `week-3/isolation-limits/`: show the container's isolated process list, then exceed a `--memory` limit and explain the exit code. State what namespaces provide, what cgroups provide, and what a VM has that a container does not.
- [ ] Lab (10 min), `week-3/secret-in-layer/`: add a fake token in one layer, delete it in the next, and recover it from the image. Relate this to Week 1's unreachable-but-present commits.
- [ ] Lab (50 min), `week-3/ci-workflow/`: in a throwaway GitHub repo, since workflows only run from `.github/workflows/` at a repo root, build lint → test → image build with dependency caching and a minimal `permissions:` block. Break a test and confirm that later jobs do not run. Keep a copy of the YAML in the sandbox.
- [ ] Drill (10 min): explain why to build once and promote by digest, why `latest` is unsafe for rollback, and which secrets a pull request from a fork receives. Rollout strategies belong to [Cloud Computing](../cloud-computing/plan.md) Week 4.

**Checkpoint** (25 min): Given a fresh Dockerfile and a specific file change, can I name the first layer that misses the cache and why? Can I explain why a fresh container takes 10 seconds to stop? At the keyboard: write a multi-stage Dockerfile from scratch, then justify the stage order of a fresh pipeline. A cold, correct ordering answer also counts as a fresh scenario for the tracker's pipeline-ordering row.

---

### Week 4: Testing as a Skill
**Goal**: Write tests that prove behavior, and treat flakiness as a bug with a specific cause.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–3): layer invalidation, PID 1 signal behavior, and bad vs. correct uses of `reset`.
- [ ] Read (35 min): The Practical Test Pyramid, Mocks Aren't Stubs (stubs vs. mocks, state vs. behavior verification), and Eradicating Non-Determinism in Tests. Review [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md).
- [ ] Drill (20 min): for 5 fresh bugs, choose the lowest test level that could catch each one, and say what that level cannot see.
- [ ] Lab (50 min), `week-4/weak-assertions/`, targeting the tracker's weak-assertion row: take a generated module with a passing suite built on `toBeTruthy`, `toBeDefined`, `not.toHaveProperty`, and broad snapshots, with undisclosed bugs. Find what the suite misses, then rewrite each assertion to state the exact expected shape. Prove each one works by reintroducing the bug and watching it fail.
- [ ] Lab (45 min), `week-4/flaky-tests/`: reproduce and fix generated flaky tests by running them repeatedly and in shuffled order. Cover at least clock dependence, shared state between tests, and an unawaited async result. Name the source of non-determinism for each. Retries and sleeps are not fixes.
- [ ] Lab (15 min), `week-4/forged-identity-test/`, targeting the tracker's trust-boundary row: on a fresh endpoint where the server must own a field, send a valid user with a forged value. Assert the exact stored value derived from the authenticated identity, not just that the forged value is absent.
- [ ] Lab (25 min, cut first), `week-4/mock-boundaries/`: test the same behavior with an over-mocked suite and with an in-memory fake. Refactor without changing behavior and see which suite breaks, then change the dependency's real response shape and see which suite misses it.

**Checkpoint** (30 min): Using fresh scenarios from a different domain than the labs:
- Given a test file, can I name each assertion that would still pass with the bug present, and rewrite it? *(Counts toward the assertion row in the tracker.)*
- Given a flaky failure report, can I name the exact shared state or interleaving? "Timing issue" is not a pass.
- Given a new API design, can I say where each field must come from before any code exists, and specify the test that proves a forged value has no effect? *(Counts toward the trust-boundary row.)*
- Can I justify each mock by the specific boundary it isolates?

---

### Week 5: OS and Networking Basics
**Goal**: Explain what the machine and the network actually do, and verify it with tools.  
**Depth**: core mechanisms only. Language concurrency and provider networking stay with the plans in the Scope note.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–4): the difference between a stub and a mock, the fix for a named kind of flaky test, and what a multi-stage build removes.
- [ ] Read (55 min): OSTEP chapters 26 (concurrency intro) and 32 (common concurrency problems, the deadlock half), and skim 4 (processes) and 13 (address spaces).
- [ ] Trace (30 min), `week-5/race-deadlock-trace/`, on paper: interleave two threads running `counter++` at the load/add/store level and list every possible final value. Then build a two-lock deadlock, mark where each of the four conditions holds, and remove one. For how a database detects and resolves deadlocks, see [Databases](../databases/plan.md) Week 2.
- [ ] Lab (20 min), `week-5/memory/`: compare virtual size and RSS in `/proc/<pid>/status` for a process that allocates memory and then touches it. Explain the gap using page faults, and explain what threads share that processes do not.
- [ ] Read (30 min): HPBN chapters 2 (TCP), 3 (UDP), and 4 (TLS); MDN on the evolution of HTTP for HTTP/3.
- [ ] Lab (45 min), `week-5/trace-a-request/`: predict then run `dig +trace` and read the TTLs, then use `curl -v` and `curl -w` with the timing variables to separate DNS, connect, TLS, and first byte. Fetch two URLs in one `curl` run and explain the second one's timings. Inspect a certificate chain with `openssl s_client`, and compare `--http1.1` with `--http2`. Sanity-check the numbers against the latency table in the [System Design Checklist](../../memory/patterns/system-design-checklist.md).
- [ ] Lab (15 min, cut first), `week-5/failure-modes/`: produce a connection refused and a connection timeout, and explain what each one says about the remote side. Observe socket states with `ss -tan`.

**Checkpoint** (25 min): Can I narrate a fresh URL request in order, naming what each step sends and how many round trips it costs? Given a fresh `curl -w` output, can I name the slow phase and what that phase includes? Given fresh two-thread code, can I give an interleaving that produces a wrong result, and name the deadlock condition a given fix removes? Can I explain exactly why a threaded counter loses updates, not merely that it "isn't thread-safe"?

---

### Week 6: Application Security and Cold Mixed Mock
**Goal**: Exploit and patch the core web vulnerabilities, catch trust-boundary bugs at design time, and pass a cold mixed mock across all five areas.  
**Safety**: bind the vulnerable app to `127.0.0.1` only, use fake credentials, and never deploy it.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–5): the four deadlock conditions, the TLS handshake order, and the flaky-test root causes.
- [ ] Read (25 min): the OWASP Top 10 at summary level, then the OWASP cheat sheets for SQL injection, XSS, and CSRF.
- [ ] Review (5 min): [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md), only after the Week 4 checkpoint has been attempted.
- [ ] Design review (15 min), `week-6/design-review/`, on a fresh API spec with no code: label each request field as client-supplied or server-derived, and mark every field that feeds an authorization decision.
- [ ] Lab (100 min, about 25 per class), `week-6/vulnerable-app/`: on a generated local app with undisclosed flaws, exploit first, then patch at the root cause, then re-run the exploit. Use the [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md) so regression tests need no real port. Add a regression test with an exact assertion for the SQL injection and access-control fixes.
  - [ ] SQL injection: state why a parameterized query cannot be reinterpreted as SQL.
  - [ ] Stored XSS: state what the browser did with the attacker's text, and which output-encoding context fixes it.
  - [ ] CSRF: serve the attacker page from a different site (`localhost` vs. `127.0.0.1`). Predict which requests `SameSite=Lax` blocks and which it allows, using a state-changing `GET` and a `POST`, then add the proper fix.
  - [ ] Broken access control: read another user's record, then forge an ownership or role field, and fix both.
- [ ] Drill (10 min): a real-looking key has been committed and pushed. Give the correct order of actions, say why rewriting history does not undo the leak, and tie it back to Weeks 1 and 3.
- [ ] Mock (40 min, plus 15 for the debrief): `/mock engineering-fundamentals`, Mixed format, no hints, on a separate day from the lab and at least 7 days after the Week 4 checkpoint. Cover one fresh scenario per area, with at least two done at the keyboard. Include a fresh assertion review and a fresh trust-boundary design, and pull in the tracker's JWT signing-secret row.
- [ ] Close out (10 min): update the tracker rows tested, list what remains, and note which of the flagged `memory/` gaps can now be seeded.

**Checkpoint** (the mock): For each area, did I state the exact mechanism and complete the task, with no hints? Passing the assertion and trust-boundary items here gives those tracker rows their second cold pass, provided the Week 4 pass happened and the 7-day gap holds. Items first flagged in Weeks 5–6 cannot reach 2/2 before the plan ends, so schedule them beyond it. Any failed area goes to the tracker, and that area's week is repeated in a shortened form.

---

## Resources Used
*(Track what actually helped)*
