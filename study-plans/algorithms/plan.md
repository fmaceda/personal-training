# Study Plan: Algorithms

**Created**: 2026-11-01  
**Target completion**: TBD  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: None set. `progress/job-market.md` has no postings yet, so scope follows [`topics/algorithms/README.md`](../../topics/algorithms/README.md) plus graph traversal and shortest paths. Reprioritize when postings arrive.

**Prerequisite plan**: finish [Data Structures](../data-structures/plan.md) first. This plan reuses its structures and does not re-teach them. When this plan starts, fill in `Current level` (from that plan's final mock and this plan's Week 1 checkpoint), `Hours/week available`, and `Target completion`.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Implement merge sort, quicksort, and heapsort from memory, and compare their worst case, extra space, and stability. Explain the Ω(n log n) lower bound for comparison sorts and how counting sort avoids it.
- [ ] Write binary search from a stated invariant, including lower bound, upper bound, rotated arrays, and binary search on the answer, and explain why it terminates.
- [ ] Draw the recursion tree for a backtracking solution, derive its complexity from that tree, and explain each choose, explore, and undo step.
- [ ] Derive a divide-and-conquer recurrence and solve it with the Master Theorem or a recursion tree.
- [ ] Justify a greedy choice with an exchange argument or a counterexample, rather than because it seems plausible.
- [ ] Use BFS, DFS, and topological sort for graph problems, and choose among BFS, Dijkstra, and Bellman-Ford by the edge weights, explaining why each one's guarantee holds.
- [ ] Use union-find with path compression and union by rank, and build a minimum spanning tree with Kruskal's algorithm, explaining why adding the cheapest safe edge works.
- [ ] Solve DP problems by stating the state in words, the transition, the base cases, and the fill order, then move between top-down and bottom-up and reduce space.
- [ ] Recognize the pattern in an unlabeled Medium, and state complexity without being asked.

**Definition of "ready"**, in two stages, because the template's single 20-minute target is more than this plan can deliver alone:
- **Plan-end ready**: I solve at least 6 of Week 10's 8 fresh Mediums within 25 minutes with no hints, clean code, and correct complexity. I can also answer the checkpoints cold, stating the exact mechanism rather than just the general shape, and I have passed a timed `/mock algorithms` with no hints.
- **Interview-speed ready**: I solve at least 8 of 10 consecutive fresh, unlabeled Mediums within 20 minutes. This comes after the plan.

**How many problems the 20-minute target requires**: my estimate is roughly 100–150 Mediums in total, with at least the last 30 timed. That is coaching judgment, not measured data, and your own timed results should replace it. This plan has 51 Mediums, only 8 of them on a 20-minute clock, and Data Structures adds 22, for 73 in all. Expect about 30–75 more after this plan, from the NeetCode 150 or from postings' priorities, at about 35–40 minutes each including review. That is roughly 20–50 more hours, which the totals below do not include. Keep doing them timed and unlabeled, and stop when the benchmark is met.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting. Check a box only after explaining the concept cold, since earlier success often slips:
- [ ] [Data Structures plan](../data-structures/plan.md) — complete, including its final mock, or with its gaps logged. Weeks 2, 5, and 6 use its `MinHeap` and adjacency-list `Graph`.
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — required throughout. Its recurrence table is central to Weeks 1–3.
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — use it on every problem, and say the Match step aloud, since recognizing the pattern is what Week 10 tests.
- [ ] [Recursion Fundamentals](../../memory/concepts/recursion-fundamentals.md) — used in Week 1, and in everything after.
- [ ] [BFS/DFS Templates](../../memory/patterns/bfs-dfs-template.md) — applied in Data Structures Week 6, and needed from Week 5.

Taught in this plan, so it doesn't need to be known beforehand:
- [DP Patterns](../../memory/patterns/dp-patterns.md) — Weeks 7–9

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [LeetCode](https://leetcode.com/) — problems named in the weekly tasks | Website | High |
| [NeetCode](https://neetcode.io/) — the NeetCode 150 for post-plan practice, and walkthroughs after an attempt. Many videos use Python, so translate rather than copy | Website | High |
| [VisuAlgo](https://visualgo.net/) — sorting, recursion trees, graph traversal, and shortest paths | Website | High |
| *The Algorithm Design Manual* (Steven Skiena) — sorting, backtracking, graph, and DP sections. Read by topic, since chapter numbers vary by edition | Book | Medium |
| *Introduction to Algorithms* (CLRS) — recurrences, comparison-sort lower bound, and Dijkstra's correctness, as a reference when a proof is the sticking point. Don't read it through | Book | Medium |
| [Algorithms, 4th ed. (Sedgewick & Wayne) booksite](https://algs4.cs.princeton.edu/) — sorting and shortest paths; code is in Java, so use it for the explanations | Website | Low |
| [MDN Web Docs](https://developer.mozilla.org/) — `Array.prototype.sort` comparator rules | Website | Low |

---

## Week-by-Week Plan

**Pacing**: hours per week are unknown, so this plan gives effort rather than a schedule. Set the pace at start time from the total below. A "week" here is a unit of scope, not a calendar commitment.

| Week | Focus | Estimate | What drives it |
|---|---|---|---|
| 1 | Recursion & Backtracking | 7–8 h | Tree-drawing lab; 5 Mediums |
| 2 | Sorting & Divide and Conquer | 8–9 h | Above the usual range: several sorts from scratch, and the plan's required Hard |
| 3 | Binary Search & Variants | 7–8 h | Invariant lab; 6 problems |
| 4 | Greedy | 6–7 h | Counterexample lab; 5 Mediums |
| 5 | Graph Traversal & Topological Sort | 8–9 h | Two topological sorts; union-find; 6 Mediums |
| 6 | Shortest Paths | 8–9 h | Dijkstra and Bellman-Ford builds; Kruskal; 5 Mediums |
| 7 | DP I: From Recursion to Tables | 7–8 h | Learning to define state; 5 problems |
| 8 | DP II: Grids & Knapsack | 7–8 h | Loop-direction lab; 5 Mediums |
| 9 | DP III: Sequences & Intervals | 7–8 h | 2D state definitions; 4 Mediums |
| 10 | Timed Mediums & Mock | 7–8 h | 8 timed Mediums with review, plus the mock |
| **Total** | | **72–82 h** | 54 problems (2 Easy, 51 Medium, 1 Hard), plus optional Hards not counted in the hours |

Estimates assume about 40–45 minutes per problem, including `/add-problem` logging and review. Post-plan practice toward the 20-minute target is separate.

**What gets cut first, in order** (saves about 5 hours in total). Each problem cut also moves the 20-minute target further out:
1. Week 2: heapsort and counting sort become explain-only.
2. Week 6: skip Path With Minimum Effort.
3. Week 3: skip Capacity To Ship Packages Within D Days, since Koko Eating Bananas teaches the same variant.
4. Week 4: skip Gas Station.
5. Week 8: skip Minimum Path Sum and Target Sum.
6. Week 9: skip Longest Palindromic Substring.
7. Week 6: Kruskal becomes explain-only, and skip Min Cost to Connect All Points.

**Never cut**: weekly cold recall, the binary search invariant, the backtracking recursion tree, Dijkstra and why it fails on negative edges, DP state definitions, Week 10's timed set, and the mock.

**Rules for every week**:
- **Do not re-teach Data Structures**: copy `MinHeap`, ring deque, and `Graph` from `sandbox/data-structures/` into your exercise folder. If one has faded, that's a tracker row and a short review, not a new lesson. On LeetCode, its TypeScript environment has offered a priority queue library, so check its current language notes, and in an interview ask whether you can assume a heap.
- **Language**: TypeScript. Code in `memory/` is written in Python, so treat it as pseudocode and translate it.
- **Cold recall**: each week opens with 15 minutes of closed-book recall, answered before looking anything up. Apply the tracker's "Active Weak Areas" rule: log a hint or miss there as a new or reset row. A row resolves only after 2 cold passes on fresh scenarios, at least 7 days apart.
- **Checkpoints**: run them cold, at least a day after the last study session, with no notes or IDE. Use `/quiz algorithms` so problems are fresh, and predict before running. A correct result without the exact mechanism is not a pass; a failed checkpoint item goes into the tracker and the next week's recall.
- **Problem timers**: a clock ladder builds toward the target. Stop and review at 35 minutes in Weeks 1–3, 30 in Weeks 4–6, and 25 in Weeks 7–9. Week 10 runs a 20-minute clock with a hard stop at 25. A problem solved after seeing a hint or walkthrough is logged as such, and is not evidence of a cold pass. Neither is a named problem you have already seen elsewhere, such as in the Java plan.
- **Code and logs**: runnable code goes in `sandbox/algorithms/week-<N>/<exercise>/`. Log problems to `practice/problems/` with `/add-problem <title> algorithms`. Each session gets a `progress.md` entry and session notes.
- **Shared memory**: once you can explain each one cold, suggest adding it to `memory/` and `memory/index.md`: `sorting-tradeoffs` (Week 2), `binary-search-variants` (Week 3), `greedy-exchange-argument` (Week 4), `topological-sort` (Week 5), and `shortest-paths` (Week 6).

---

### Week 1: Recursion & Backtracking
**Goal**: Draw the recursion tree for any backtracking solution, and derive its time and space from that tree.  
**Tasks**:
- [ ] Cold recall: no plan material exists yet, so take the 3 oldest due rows from the tracker's "Active Weak Areas", then write the recurrence table from [Complexity Analysis](../../memory/concepts/complexity-analysis.md). Cover the naive Fibonacci row first: derive its recurrence, then explain why O(2ⁿ) is a valid upper bound but not tight.
- [ ] Review: [Recursion Fundamentals](../../memory/concepts/recursion-fundamentals.md), including its backtracking template, and the backtracking section of Skiena.
- [ ] Trace: in `sandbox/algorithms/week-1/recursion-trace/`, predict then run subsets with `results.push(path)` against `results.push([...path])`, and explain the output in terms of references. Remove the `pop()` and predict again.
- [ ] Trace: in the same folder, predict then find the depth at which Node throws `RangeError` for a simple recursive function, then again with more local variables per frame. Compare the result with the "~10,000" rule of thumb in Recursion Fundamentals.
- [ ] Practice: draw the recursion tree on paper for Subsets and for Permutations at n = 3. Count the nodes and leaves, and derive O(n · 2ⁿ) and O(n · n!), including the cost of copying each result.
- [ ] Solve: Pow(x, n), Subsets, Permutations, Combination Sum, and Word Search, with complexity analysis. Optional: N-Queens (Hard).

**Checkpoint**: Given a fresh backtracking problem, can I draw the first levels of its tree, name what one level represents, and derive the complexity from branching factor and depth? Why does Combination Sum recurse with `i`, not `i + 1`, and what bug appears if the loop always restarts from 0? Why must Word Search undo its visited mark, and what exactly goes wrong if it doesn't? Timed, 35 minutes: one fresh backtracking Medium, no hints.

---

### Week 2: Sorting & Divide and Conquer
**Goal**: Implement the core sorts from memory, compare them on the properties that decide between them, and solve divide-and-conquer recurrences.  
**Tasks**:
- [ ] Cold recall (Week 1): the backtracking tree for a fresh small input, and why results must be copied. Then state the three parts of divide and conquer, and how it differs from backtracking.
- [ ] Read: sorting sections of Skiena or Sedgewick, the comparison-sort lower bound in CLRS, and step through the sorts on VisuAlgo.
- [ ] Implement: in `sandbox/algorithms/week-2/sorts/`, merge sort, quicksort with a random pivot and an in-place partition, heapsort (using the array-backed sift logic from your `MinHeap`), and counting sort, sharing one test suite that includes empty, duplicate-heavy, sorted, and reversed input.
- [ ] Trace: in `sandbox/algorithms/week-2/quicksort-worst-case/`, predict then count comparisons and maximum recursion depth for a first-element pivot on sorted input, against a random pivot. Then predict how an all-equal array behaves with your partition, and fix it if it degrades.
- [ ] Trace: in `sandbox/algorithms/week-2/sort-traps/`, predict then run: `[10, 9, 1].sort()`; a comparator returning a boolean; a comparator with `NaN`; and sorting records by one field to show stability. Say what the language guarantees for each.
- [ ] Practice: from memory, write the table of best, average, and worst time, extra space, and stability for each sort. Then derive merge sort and quickselect from their recurrences using a recursion tree or the Master Theorem.
- [ ] Solve: Sort an Array (with your own sort), Sort Colors, Kth Largest Element in an Array (quickselect; test it on many duplicates), Construct Binary Tree from Preorder and Inorder Traversal, and Merge k Sorted Lists (Hard; by pairwise merging, then compare with a heap), with complexity analysis.

**Checkpoint**: Why is any comparison sort Ω(n log n) in the worst case? Give the decision-tree argument. Given fresh requirements on stability, memory, or a key range, can I choose a sort and defend it? Why is quickselect O(n) on average while quicksort is O(n log n), from the recurrences? For Sort Colors, state the invariant for each region, and why `mid` doesn't advance after a swap with `high`.

---

### Week 3: Binary Search & Variants
**Goal**: Write any binary search from a stated invariant, rather than adjusting `+1`s until the tests pass.  
**Tasks**:
- [ ] Cold recall (Weeks 1–2): quickselect's recurrence, merge sort vs. heapsort trade-offs, and which comparator mistake breaks `sort`.
- [ ] Read: binary search sections of Skiena or Sedgewick. Be able to state what `lo` and `hi` mean at every step before writing any code.
- [ ] Implement: in `sandbox/algorithms/week-3/bounds/`, `lowerBound` and `upperBound` over a sorted array with a loop invariant in a comment, tested on empty, one-element, all-equal, and not-present input. Then write `partitionPoint(pred)`, and rewrite the first two with it.
- [ ] Trace: in `sandbox/algorithms/week-3/binary-search-traps/`, predict then run: `lo = mid` with a floored midpoint on a two-element range; `(lo + hi) / 2` without flooring in JS; and `(lo + hi) >> 1` above 2³¹. Say exactly why each loops or returns a wrong value, and which midpoint form is safe.
- [ ] Practice: on a fresh rotated array, write out which half is sorted at each step, by hand.
- [ ] Solve: Binary Search, Find First and Last Position of Element in Sorted Array, Search in Rotated Sorted Array, Find Minimum in Rotated Sorted Array, Koko Eating Bananas, and Capacity To Ship Packages Within D Days, with complexity analysis. Optional: Median of Two Sorted Arrays (Hard).

**Checkpoint**: Given a fresh variant, can I state the invariant, the loop condition, and the update rules before coding, then explain why the search range strictly shrinks? What must be true of a predicate for binary search on the answer to work, and what are the search bounds and total cost for a fresh example? Why can't Find Minimum in Rotated Sorted Array simply compare against `nums[lo]` in every case, and what do duplicates break? Timed, 35 minutes: one fresh Medium, no hints.

---

### Week 4: Greedy
**Goal**: Decide whether a greedy choice is safe, proving it with an exchange argument or refuting it with a counterexample.  
**Tasks**:
- [ ] Cold recall (Weeks 1–3): the lower bound invariant, binary search on the answer, and the backtracking complexity derivation.
- [ ] Read: greedy sections of Skiena or CLRS (activity selection, and the exchange argument).
- [ ] Trace: in `sandbox/algorithms/week-4/greedy-counterexamples/`, predict the result of largest-coin-first on coins `[1, 3, 4]` and amount 6, then run it alongside a brute force. Then do the same for interval scheduling sorted by earliest start, by shortest length, and by earliest end, finding a counterexample for each one that fails.
- [ ] Practice: write out an exchange argument for earliest-end-time-first in your own words, and say which step would fail for earliest start.
- [ ] Solve: Jump Game, Merge Intervals, Non-overlapping Intervals, Gas Station, and Partition Labels, with complexity analysis. For each, write one sentence on why the local choice is safe.

**Checkpoint**: Given a fresh optimization problem, can I propose a greedy rule, then either find a counterexample or give the exchange argument? Why is a Gas Station starting point after a failed stretch safe to skip, and which stations does the argument rule out? Why does Non-overlapping Intervals sort by end while Merge Intervals sorts by start? Timed, 30 minutes: one fresh Medium, no hints.

---

### Week 5: Graph Traversal & Topological Sort
**Goal**: Choose BFS or DFS for what each one guarantees, detect cycles correctly, and produce a topological order in two ways.  
**Tasks**:
- [ ] Cold recall (Weeks 1–4): an exchange argument for a fresh scheduling problem, a greedy counterexample, and rotated-array binary search.
- [ ] Review: [BFS/DFS Templates](../../memory/patterns/bfs-dfs-template.md). It lists topological sort under DFS, and this week adds Kahn's BFS-style alternative.
- [ ] Implement: in `sandbox/algorithms/week-5/topo-sort/`, using your `Graph`, both Kahn's algorithm and DFS post-order. Test each on a DAG, a cyclic graph, and a disconnected graph.
- [ ] Trace: in `sandbox/algorithms/week-5/traversal-lab/`, predict then run: the order of iterative vs. recursive DFS on a fresh graph, and why they can differ; and directed cycle detection with a two-state `visited` set vs. three states, on a diamond-shaped DAG that the two-state version wrongly reports as cyclic.
- [ ] Trace: in the same folder, predict then run multi-source BFS against repeated single-source BFS on a fresh grid, comparing the cost and the distances.
- [ ] Implement: in `sandbox/algorithms/week-5/union-find/`, union-find with path compression and union by rank, with tests. State what each optimization does to tree height, and solve Redundant Connection.
- [ ] Solve: Max Area of Island, Rotting Oranges, Pacific Atlantic Water Flow, Course Schedule, and Course Schedule II, with complexity analysis. Optional: Word Ladder (Hard).

**Checkpoint**: Why does BFS give shortest paths on an unweighted graph? State the property of the queue that makes it true. Why does directed cycle detection need three states when an undirected one needs only a parent check? How does Kahn's algorithm detect a cycle, and why does reversed DFS post-order give a valid order? Timed, 30 minutes: one fresh graph Medium, no hints, stating V and E for it.

---

### Week 6: Shortest Paths
**Goal**: Choose the shortest-path algorithm from the edge weights, and explain why each one's guarantee holds or fails.  
**Tasks**:
- [ ] Cold recall (Weeks 1–5): three-state cycle detection, Kahn's algorithm, and why BFS finds shortest unweighted paths.
- [ ] Read: shortest-path sections of Skiena, Sedgewick, or CLRS; step through Dijkstra and Bellman-Ford on VisuAlgo.
- [ ] Implement: in `sandbox/algorithms/week-6/dijkstra/`, Dijkstra with your `MinHeap` and lazy deletion, returning distances and a reconstructed path. Explain what the stale-entry check does, and derive O(E log V).
- [ ] Implement: in `sandbox/algorithms/week-6/bellman-ford/`, Bellman-Ford with negative-cycle detection, deriving O(VE). Explain why V − 1 rounds are enough.
- [ ] Trace: in `sandbox/algorithms/week-6/dijkstra-negative/`, construct a small graph with one negative edge where Dijkstra returns a wrong distance. Predict the wrong value first, then run both algorithms.
- [ ] Trace: in the Bellman-Ford project, predict then run a limited-edge relaxation that updates in place against one that uses a copy of the previous round, on a graph where they differ.
- [ ] Read: Floyd-Warshall, recognition level only: when all-pairs is the right question, and its O(V³) cost.
- [ ] Implement: in `sandbox/algorithms/week-6/kruskal/`, Kruskal's algorithm using your union-find, derive O(E log E), and solve Min Cost to Connect All Points. Explain why a shortest-path tree and a minimum spanning tree can differ, on a small fresh graph.
- [ ] Solve: Shortest Path in Binary Matrix, Network Delay Time, Path With Minimum Effort, and Cheapest Flights Within K Stops, with complexity analysis. Optional: Swim in Rising Water (Hard).

**Checkpoint**: Why is a popped distance final in Dijkstra? Name the assumption, and show exactly where a negative edge breaks it. Given a fresh graph description, can I choose among BFS, Dijkstra, and Bellman-Ford, and state each cost? Why does Cheapest Flights Within K Stops need the previous round's distances, and what does in-place updating allow? Timed, 30 minutes: one fresh Medium, no hints.

---

### Week 7: DP I: From Recursion to Tables
**Goal**: Turn a recursive solution into a memoized one and then a table, by first defining the state in words.  
**Tasks**:
- [ ] Cold recall (Weeks 1–6): why Dijkstra fails on negative edges, a recursion tree for a fresh problem, and a greedy counterexample.
- [ ] Review: [DP Patterns](../../memory/patterns/dp-patterns.md), the identification section and top-down vs. bottom-up. Its memoization template relies on Python's `lru_cache`, so write the `Map`-based TypeScript equivalent.
- [ ] Trace: in `sandbox/algorithms/week-7/memo-traps/`, predict then run: a `Map` keyed by `[i, j]` arrays, and why it never hits; and `new Array(n).fill(new Array(m).fill(0))`, and what writing one cell does. Then count calls for naive vs. memoized Fibonacci before running.
- [ ] Practice: for each problem this week, write these four items before any code: the state in one sentence, the transition, the base cases, and the fill order. Then give the number of states times the work per state.
- [ ] Solve: Climbing Stairs, House Robber, Coin Change, Word Break, and Longest Increasing Subsequence, with complexity analysis. Solve House Robber and Coin Change top-down, then bottom-up. Reduce House Robber to O(1) space. Coin Change is also Week 4's greedy counterexample, so say why DP handles what greedy could not.
- [ ] Read: the O(n log n) Longest Increasing Subsequence using your `lowerBound`, and be able to say what the `tails` array means and doesn't mean.

**Checkpoint**: Given a fresh problem, can I state the state, transition, base cases, and fill order before coding, and derive complexity from them? What do overlapping subproblems and optimal substructure each mean, and how can I show a fresh problem has them? What exactly does memoization change in the recursion tree? Timed, 25 minutes: one fresh 1D DP Medium, no hints.

---

### Week 8: DP II: Grids & Knapsack
**Goal**: Solve 2D state problems, and explain how loop direction and order encode the problem's meaning.  
**Tasks**:
- [ ] Cold recall (Weeks 1–7): the four-part DP statement for a fresh problem, why array memo keys fail, and what `tails` means.
- [ ] Review: the knapsack and grid sections of [DP Patterns](../../memory/patterns/dp-patterns.md). Its 0/1 and unbounded forms loop capacity in opposite directions. This week's lab shows why.
- [ ] Trace: in `sandbox/algorithms/week-8/knapsack-direction/`, on a small fresh input, write out the 1D table by hand with capacity looping backward and forward, predicting which one reuses an item. Then run both.
- [ ] Trace: in the same folder, predict the result of Coin Change II with coins in the outer loop vs. amount in the outer loop, then run both, and say what each one counts.
- [ ] Practice: reduce a grid DP from a 2D table to one row, and say exactly which earlier values each cell is reading at the moment it is overwritten.
- [ ] Solve: Unique Paths, Minimum Path Sum, Partition Equal Subset Sum, Coin Change II, and Target Sum, with complexity analysis. For Partition Equal Subset Sum, explain why O(n · sum) is pseudo-polynomial.

**Checkpoint**: Why does 0/1 knapsack loop capacity backward in 1D? Name the exact cell that would be wrong otherwise, on a fresh input. Why does the outer loop decide between combinations and permutations in Coin Change II? Given a fresh subset problem, can I reduce it to a knapsack form and state the target? Timed, 25 minutes: one fresh Medium, no hints.

---

### Week 9: DP III: Sequences & Intervals
**Goal**: Define state over two indexes, and recognize when the state needs more than a position.  
**Tasks**:
- [ ] Cold recall (Weeks 1–8): 0/1 vs. unbounded loop direction, combinations vs. permutations, and rolling-row reduction.
- [ ] Review: the LCS and interval sections of [DP Patterns](../../memory/patterns/dp-patterns.md).
- [ ] Trace: in `sandbox/algorithms/week-9/lcs-table/`, fill an LCS table by hand for two fresh strings, predict the length, then reconstruct one subsequence from the table and run it to compare.
- [ ] Practice: for Edit Distance, say which operation each of the three neighboring cells represents, and fill a small table by hand.
- [ ] Practice: draw the state machine for Best Time to Buy and Sell Stock with Cooldown before writing any code. This state-machine form isn't in `dp-patterns.md`.
- [ ] Read: Burst Balloons, recognition level only: why the state is built around the balloon burst *last* in an interval, rather than first.
- [ ] Solve: Longest Common Subsequence, Edit Distance, Longest Palindromic Substring (expand around center, then compare it with the table form on space), and Best Time to Buy and Sell Stock with Cooldown, with complexity analysis.

**Checkpoint**: For Edit Distance, what does `dp[i][j]` mean exactly, and why does each transition correspond to an operation? Why must interval DP fill by increasing length, and what breaks if it fills by `i` from left to right? Given a fresh problem, can I say which DP family it belongs to and why, before writing a state? Timed, 25 minutes: one fresh 2D DP Medium, no hints.

---

### Week 10: Timed Mediums & Mock
**Goal**: Test pattern recognition and speed on mixed problems, and record an honest baseline against the 20-minute target.  
**Tasks**:
- [ ] Cold recall (Weeks 1–9): one item from each of backtracking, binary search, greedy, Dijkstra, and DP. Concepts from early weeks are the ones most likely to have slipped.
- [ ] Solve (timed): in random order, so the plan's sequence doesn't cue the pattern, attempt Generate Parentheses, Top K Frequent Words, Search a 2D Matrix, Maximum Subarray, Task Scheduler, Surrounded Regions, Path with Maximum Probability, and Maximal Square. Use a 20-minute clock, record the finish time, and hard stop at 25. Swap in a fresh NeetCode 150 Medium for any you've seen before.
- [ ] Log: for each attempt, record the finish time, whether it was within 20 or 25 minutes, the pattern, and how long it took to recognize that pattern. Slow recognition and slow implementation need different fixes, so note which one it was.
- [ ] Mock interview: `/mock algorithms`, Coding format, 40 minutes, no hints. It saves to `practice/mock-interviews/`.
- [ ] Log: review the debrief and open tracker rows, and list what remains. Items first flagged this week cannot reach 2/2 before the plan ends because of the 7-day rule, so schedule them beyond it. Then plan post-plan timed practice, weighted toward your slowest patterns and any postings logged by then.

**Checkpoint**: Plan-end ready is met if at least 6 of 8 were solved within 25 minutes, with no hints and correct complexity. Record how many finished within 20 minutes, as the baseline for Interview-speed ready. For any solution, can I state why the pattern applies, and why the complexity holds, without being asked? Final: the mock is passed with no hints, or its gaps are logged and scheduled.

---

## Resources Used
*(Track what actually helped)*
