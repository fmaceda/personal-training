# Study Plan: Data Structures

**Created**: 2026-11-01  
**Target completion**: TBD  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: None set. `progress/job-market.md` has no postings yet, so scope follows [`topics/data-structures/README.md`](../../topics/data-structures/README.md). Reprioritize when postings arrive.

**Start here**: this plan is in the backlog. When it starts, run the [Start-Time Diagnostic](#start-time-diagnostic) to set `Current level`, then fill in `Hours/week available` and `Target completion`.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Implement from scratch in TypeScript, with tests: a dynamic array, a doubly linked list, a ring-buffer deque, a hash table with resizing, a BST including deletion, a binary heap, a trie, and an adjacency-list graph.
- [ ] State each operation's exact complexity, naming the case (worst, average, or amortized) and the reason, such as "append is amortized O(1) because doubling copies fewer than 2n elements across n appends".
- [ ] Walk through a hash table from key to stored value: hashing, bucket index, collision handling, load factor, and resizing. Explain when lookup degrades to O(n), and how JS `Map` and `Set` compare keys.
- [ ] Choose a structure by its operations, and explain which operation costs what, rather than choosing from habit or familiarity.
- [ ] Explain tree height as the factor behind BST costs, why sorted insertion degrades a plain BST, and why building a heap is O(n) while n separate inserts are O(n log n).
- [ ] Choose a graph representation and say how that choice changes the cost of edge checks, neighbor iteration, and traversal.
- [ ] Apply two pointers, sliding window, and BFS/DFS templates in TypeScript, with a reason for why each one's bound holds.

**Definition of "ready"**: I can solve a Medium whose main challenge is one of these structures within 25 minutes, with clean code and correct complexity analysis. I can also implement the structures above and answer the checkpoints cold, stating the exact mechanism rather than just the general shape, and I have passed a timed `/mock data-structures` with no hints.

**Why 25 minutes rather than the template's 20**: this plan has 22 Mediums, which build fluency with structures rather than general speed. The 20-minute target on unfamiliar Mediums, along with the practice it requires, belongs to the [Algorithms](../algorithms/plan.md) plan.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting. Check a box only after explaining the concept cold, since earlier success often slips. DSA level is unknown, so treat each one as a **possible gap** until the diagnostic says otherwise:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — required from Week 1. Its O(1) hash map row is the average case; this plan always names the case.
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — use it on every problem.
- [ ] [Recursion Fundamentals](../../memory/concepts/recursion-fundamentals.md) — needed for Weeks 4–6. Review it before Week 4 if the diagnostic's tree problem went badly.
- [ ] [TypeScript plan](../TypeScript/plan.md) — this plan is written in TypeScript. Do it first if generics and narrowing aren't comfortable.

These patterns are taught in this plan, so they don't need to be known beforehand:
- [Two Pointers](../../memory/patterns/two-pointers.md) — Weeks 1–2
- [Sliding Window](../../memory/patterns/sliding-window.md) — Week 1
- [BFS/DFS Templates](../../memory/patterns/bfs-dfs-template.md) — Weeks 4 and 6

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [LeetCode](https://leetcode.com/) — problems named in the weekly tasks | Website | High |
| [VisuAlgo](https://visualgo.net/) — step through each structure's operations before implementing them | Website | High |
| [NeetCode](https://neetcode.io/) — free roadmap and walkthroughs, for review after an attempt. Many videos use Python, so translate rather than copy | Website | High |
| [MDN Web Docs](https://developer.mozilla.org/) — `Array`, `Map`, `Set`, and `String` reference | Website | High |
| *The Algorithm Design Manual* (Steven Skiena) — the data structures sections. Read by topic, since chapter numbers vary by edition | Book | Medium |
| [Open Data Structures](https://opendatastructures.org/) — free textbook, useful for array-backed lists, hash tables, and heaps | Website | Medium |
| [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/) — generics, for typing the structures | Website | Medium |
| *Introduction to Algorithms* (CLRS) — hash table and binary heap analysis, as a reference when a proof is the sticking point. Don't read it through | Book | Low |
| [ECMAScript specification](https://tc39.es/ecma262/) — what `Map` and `Set` promise. Look things up here, don't read it through | Reference | Low |

---

## Week-by-Week Plan

**Pacing**: hours per week are unknown, so this plan gives effort rather than a schedule. Set the pace at start time from the total below. A "week" here is a unit of scope, not a calendar commitment.

| Week | Focus | Estimate | What drives it |
|---|---|---|---|
| Start | Diagnostic | 2 h | 15 min of concepts, 70 min of timed problems, then scoring and logging |
| 1 | Arrays & Strings | 8–9 h | Dynamic array build; prefix sums and bit operations; 8 problems |
| 2 | Linked Lists, Stacks & Queues | 8–9 h | Three structures to build; 7 problems |
| 3 | Hash Maps & Sets | 7–8 h | Hash table in two collision strategies; LRU Cache |
| 4 | Binary Trees & BSTs | 7–8 h | BST deletion; 6 problems |
| 5 | Heaps & Tries | 7–8 h | Two structures to build; 5 problems |
| 6 | Graph Representations & Mock | 7–8 h | Two timed problems and the mock |
| **Total** | | **46–52 h** | 39 problems (16 Easy, 22 Medium, 1 Hard), plus 1 optional Hard not counted in the hours |

Estimates assume 30–45 minutes per problem, including `/add-problem` logging and review.

**What gets cut first, in order** (saves about 6–7 hours in total):
1. Week 5: skip Design Add and Search Words Data Structure.
2. Week 3: open addressing becomes explain-only, with no implementation.
3. Weeks 1–2: skip Best Time to Buy and Sell Stock and Min Stack.
4. Week 4: skip Diameter of Binary Tree and Kth Smallest Element in a BST.
5. Week 6: the adjacency matrix becomes a complexity table with no code, and the timed set drops to one problem.
6. Weeks 1–2: skip Number of 1 Bits and Sliding Window Maximum.

**Never cut**: the diagnostic, weekly cold recall, the dynamic array's amortized argument, the chaining hash table with resizing, BST deletion, the binary heap, the adjacency list, and the final mock.

**Using the diagnostic to trim**: a strong diagnostic section lets you try that week's checkpoint first. If you pass it cold with exact mechanisms, skip that week's reading and Easy problems, but still do the from-scratch implementation.

**Rules for every week**:
- **Language**: TypeScript. Code in `memory/` is written in Python, so treat it as pseudocode and translate it. There is no built-in deque or heap to reach for, which is part of why you build them here.
- **Complexity**: name the case and the reason every time. "O(1)" alone is an incomplete answer, while "average O(1), worst O(n) when all keys collide" is complete.
- **Cold recall**: each week opens with 15 minutes of closed-book recall, answered before looking anything up. Apply the tracker's "Active Weak Areas" rule: log a hint or miss there as a new or reset row. A row resolves only after 2 cold passes on fresh scenarios, at least 7 days apart.
- **Checkpoints**: run them cold, at least a day after the last study session, with no notes or IDE. Use `/quiz data-structures` so scenarios are fresh, and predict before running. A correct result without the exact mechanism is not a pass; a failed checkpoint item goes into the tracker and the next week's recall.
- **Problem timers**: stop and review at 35 minutes in Weeks 1–3, 30 in Weeks 4–5, and 25 in Week 6. A problem solved after seeing a hint or walkthrough is logged as such, and is not evidence of a cold pass. Neither is a named problem you have already seen elsewhere, such as in the Java plan.
- **Code and logs**: runnable code goes in `sandbox/data-structures/week-<N>/<exercise>/`, tested with `node:test` and run with `tsx` or Node's built-in type stripping. Log problems to `practice/problems/` with `/add-problem <title> data-structures`. Each session gets a `progress.md` entry and session notes.
- **Shared memory**: once you can explain each one cold, suggest adding it to `memory/` and `memory/index.md`: `monotonic-stack` (Week 2), `hash-table-internals` (Week 3; the Java plan names this same file, so extend it if it already exists), and `heap-top-k` (Week 5).

---

### Start-Time Diagnostic
**Goal**: Set `Current level` from evidence. The roughly 200 problems logged so far are framework, SQL, and system-design drills, so they say nothing about DSA level.  
**Tasks**:
- [ ] Concepts (15 min, written, closed-book). Score each 1 for the exact mechanism, 0.5 for the right shape but an imprecise mechanism, and 0 otherwise:
  1. Why is dynamic array append amortized O(1) and not worst-case O(1)? What changes if capacity grows by a constant instead of doubling?
  2. What are the steps from a key to its stored value in a hash table? When does lookup become O(n)?
  3. Why is linked list insertion O(1) at a known node but O(n) at a given index?
  4. What determines BST lookup cost, and what input makes it O(n)?
  5. How does an array represent a binary heap? Why is peek O(1) and removing the top O(log n)?
  6. Compare an adjacency list and an adjacency matrix on space and on checking one edge.
- [ ] Problems (timed, no hints, TypeScript, in `sandbox/data-structures/week-1/diagnostic/`). State complexity for each. Stop at the time limit, even if unfinished:
  - Ransom Note (Easy, 15 min)
  - Merge Two Sorted Lists (Easy, 15 min)
  - Maximum Depth of Binary Tree (Easy, 15 min)
  - Longest Consecutive Sequence (Medium, 25 min)
- [ ] Set `Current level` from this table. If the evidence falls between two rows, take the lower level:

| Level | Evidence |
|---|---|
| 1 | Under 2 concept points, and at most 1 Easy solved in time |
| 2 | 2–3.5 concept points, and at least 2 Easies solved in time |
| 3 | 4 or more concept points, all 3 Easies solved in time, and the Medium's approach right but unfinished or over time |
| 4 | 5 or more concept points, all 3 Easies solved in time, and the Medium solved within 25 minutes with correct complexity |
| 5 | Not available from the diagnostic. Requires a passed final mock and cold retests of every weekly checkpoint |

- [ ] Log: add each missed concept as a tracker row, log the problems with `/add-problem`, and add a `progress.md` entry and session notes. Then fill in `Hours/week available` and `Target completion`.

**Checkpoint**: None, since this is the baseline. The level is a snapshot, and a high score doesn't replace later cold retests.

---

### Week 1: Arrays & Strings
**Goal**: Explain why array operations cost what they do, prove the amortized bound on append, and apply two pointers and sliding window with a reason for each bound.  
**Tasks**:
- [ ] Cold recall: no plan material exists yet, so take the 3 oldest due rows from the tracker's "Active Weak Areas", then explain worst, average, and amortized cost aloud, using [Complexity Analysis](../../memory/concepts/complexity-analysis.md).
- [ ] Review: [Two Pointers](../../memory/patterns/two-pointers.md) and [Sliding Window](../../memory/patterns/sliding-window.md), and step through array operations on VisuAlgo.
- [ ] Implement: in `sandbox/data-structures/week-1/dynamic-array/`, a generic-free `DynamicArray` over an `Int32Array`, so capacity is genuinely fixed. Include `push`, `pop`, `get`, `set`, `insertAt`, and `removeAt`, with tests.
- [ ] Trace: in the same project, count element copies over 1,000,000 pushes. Write down predictions first for doubling and for growing by 1,000 each time, then run both. Explain the difference as a sum.
- [ ] Trace: in `sandbox/data-structures/week-1/js-array-string-trace/`, predict then run: `"😀".length`, `"😀"[0]`, and `[..."😀"].length`; assigning `s[0] = "x"` in a module; `new Array(3).map(...)` over holes; and setting `arr[100]` on a short array. Say exactly why each result occurs.
- [ ] Trace: in the same folder, predict then measure repeated `shift()` against an index pointer, and `+=` in a loop against `join`. The spec promises no complexity for these, so if a timing doesn't match the textbook cost, say which engine behavior could explain it rather than assuming.
- [ ] Solve: Valid Palindrome, Best Time to Buy and Sell Stock, 3Sum, Longest Substring Without Repeating Characters, and Product of Array Except Self, with complexity analysis.
- [ ] Practice: build a prefix sum array and answer range-sum queries (Range Sum Query - Immutable). State what it costs to build and to query, and why an update breaks it. Week 3's Subarray Sum Equals K builds on this.
- [ ] Trace: in `sandbox/data-structures/week-1/bit-trace/`, predict then run `&`, `|`, `^`, `~`, `<<`, `>>`, and `>>>` on fresh values, including `1 << 31` and a negative number, and say why JS bitwise operators work on 32 bits. Then solve Single Number and Number of 1 Bits.

**Checkpoint**: Given a fresh growth policy, such as ×1.5 or +k, can I calculate total copies over n appends and state the amortized cost? Given a fresh substring problem, can I explain why a variable window with a nested `while` is still O(n), by naming what each index can do at most once? Given a fresh string snippet with non-BMP characters, can I predict the lengths and index results and say what `length` counts?

---

### Week 2: Linked Lists, Stacks & Queues
**Goal**: Manipulate pointers without losing nodes, and choose among list, stack, queue, and deque by exact operation cost.  
**Tasks**:
- [ ] Cold recall (Week 1): copy count under doubling, what a variable window's O(n) bound rests on, and what `length` counts on a JS string.
- [ ] Read: linked list, stack, and queue sections of VisuAlgo or Open Data Structures.
- [ ] Implement: in `sandbox/data-structures/week-2/linked-list/`, a generic doubly linked list with sentinel nodes, including `pushFront`, `pushBack`, `popFront`, `popBack`, and `remove(node)`. Write down which edge-case branches the sentinels eliminate.
- [ ] Implement: in `sandbox/data-structures/week-2/ring-deque/`, an array-backed circular deque with growth. Test wraparound and growth while wrapped, and state each operation's case. Keep it, since Week 6 uses it for BFS.
- [ ] Implement: in `sandbox/data-structures/week-2/stack/`, a generic stack in a few lines, then state why a dynamic array suits a stack better than a linked list in practice.
- [ ] Trace: in `sandbox/data-structures/week-2/pointer-trace/`, draw the pointers for each step of an in-place list reversal, predict the result of reordering two assignments, then run it. Predict what happens to the list when `next` is overwritten before being saved.
- [ ] Trace: run Daily Temperatures by hand on a fresh array, writing out the stack after each element, and count total pushes and pops.
- [ ] Solve: Reverse Linked List, Linked List Cycle, Remove Nth Node From End of List, Valid Parentheses, Min Stack, and Daily Temperatures, with complexity analysis.
- [ ] Solve: Sliding Window Maximum (Hard) with your ring deque. State what the deque stores, its invariant, and why the total work is O(n).

**Checkpoint**: Why is a monotonic stack O(n) despite the nested loop? Name exactly what is bounded. Why must a fast pointer moving at twice the speed meet a slow one inside a cycle, and why can't it jump over it? Given a fresh operation mix, can I choose among array, linked list, and ring deque, stating each cost and its case?

---

### Week 3: Hash Maps & Sets
**Goal**: Build a hash table, and explain from memory how it works and when its O(1) stops being true.  
**Tasks**:
- [ ] Cold recall (Weeks 1–2): monotonic stack bound, ring deque wraparound, and amortized append.
- [ ] Read: hash table sections of Open Data Structures or Skiena, then step through chaining and open addressing on VisuAlgo. Read MDN on `Map`, `Set`, and key equality.
- [ ] Implement: in `sandbox/data-structures/week-3/hash-table-chaining/`, a generic `HashTable<K extends string, V>` with your own string hash, bucket indexing, chaining, a load factor, and resizing with rehashing, plus tests.
- [ ] Implement: in `sandbox/data-structures/week-3/hash-table-probing/`, linear probing with tombstones. Show why deleting by simply emptying a slot makes a later lookup miss a key that is present.
- [ ] Trace: in the chaining project, predict then run a constant hash function and a timing comparison. Also predict how many entries move during a resize, and why every key must be rehashed rather than copied to the same index.
- [ ] Trace: in `sandbox/data-structures/week-3/map-set-trace/`, predict then run: array and object keys in `Map` and `Set`; `NaN` and `-0` as keys; insertion order in `Map` against integer-like key order on a plain object; a `"__proto__"` key on a plain object; and `JSON.stringify` as a composite key when property order differs.
- [ ] Read: what the ECMAScript specification requires of `Map` access times. Be able to say why "average sublinear" is the actual guarantee, and why O(1) is an implementation expectation.
- [ ] Solve: Two Sum, Group Anagrams, Subarray Sum Equals K, and LRU Cache (using the Week 2 list and your own node map), with complexity analysis. For Group Anagrams, compare the cost of a sorted key against a count key.

**Checkpoint**: Can I walk through `set` from key to stored entry, naming the hash, the index calculation, the collision path, what triggers a resize, and what happens to entries during one? Why is `set` amortized O(1) on average and O(n) in the worst case, and which of those two qualifiers comes from which mechanism? Given a fresh `Map` snippet with object or `NaN` keys, can I predict each lookup and name the equality rule?

---

### Week 4: Binary Trees & BSTs
**Goal**: Reason about trees through height, and build a BST including deletion.  
**Tasks**:
- [ ] Cold recall (Weeks 1–3): hash table `set` walkthrough, tombstones, and what makes `Map` miss on an object key.
- [ ] Review: [Recursion Fundamentals](../../memory/concepts/recursion-fundamentals.md) and the tree traversals in [BFS/DFS Templates](../../memory/patterns/bfs-dfs-template.md), then step through BST operations on VisuAlgo.
- [ ] Implement: in `sandbox/data-structures/week-4/bst/`, a generic BST with `insert`, `search`, `delete` (leaf, one child, and two children using the in-order successor), and recursive plus iterative in-order traversal, with tests.
- [ ] Trace: on a fresh tree, write the pre-order, in-order, post-order, and level-order output by hand, then run them.
- [ ] Trace: in the BST project, insert 1..n in sorted order and in shuffled order, predicting and then measuring height. Then find the depth at which recursive traversal of the degenerate tree throws `RangeError`, and explain why the iterative version survives.
- [ ] Read: AVL or red-black rotations, explain-only: what invariant they keep, and why that bounds height. No implementation.
- [ ] Solve: Invert Binary Tree, Diameter of Binary Tree, Binary Tree Level Order Traversal (with an index pointer rather than `shift()`), Validate Binary Search Tree, Lowest Common Ancestor of a Binary Search Tree, and Kth Smallest Element in a BST, with complexity analysis.

**Checkpoint**: Can I state BST costs in terms of height, and say what makes height O(log n) or O(n)? Can I delete a two-child node from a fresh tree by hand, and explain why the successor preserves the ordering invariant? Why does checking each node only against its parent fail to validate a BST? Give a tree that passes that check but is invalid. What are the time and stack space of a traversal, in terms of n and h?

---

### Week 5: Heaps & Tries
**Goal**: Build a binary heap and a trie, and choose them over sorting or hashing for the right reasons.  
**Tasks**:
- [ ] Cold recall (Weeks 1–4): BST two-child deletion, what bounds BST height, and hash table worst case.
- [ ] Read: heap and trie sections of Open Data Structures or Skiena; step through heap operations on VisuAlgo.
- [ ] Implement: in `sandbox/data-structures/week-5/min-heap/`, a generic array-backed `MinHeap<T>` with a comparator, including `push`, `pop`, `peek`, and `heapify`, plus tests. Keep it: JS has no built-in heap, and the Algorithms plan reuses this one.
- [ ] Trace: predict the array after each operation on a fresh sequence of pushes and pops, then run it.
- [ ] Trace: predict then count comparisons for `heapify` against n separate pushes on 1,000,000 elements, including ascending and descending input. Explain the result using how many nodes sit at each height.
- [ ] Implement: in `sandbox/data-structures/week-5/trie/`, a `Trie` with `insert`, `search`, and `startsWith`, plus tests. State its time and space in terms of word length and total characters. Compare a `Map` child store with a 26-slot array.
- [ ] Solve: Kth Largest Element in a Stream, K Closest Points to Origin, Top K Frequent Elements, Implement Trie (Prefix Tree), and Design Add and Search Words Data Structure, with complexity analysis. Optional: Find Median from Data Stream (Hard).

**Checkpoint**: Why is building a heap O(n) when one push is O(log n)? Give the actual argument, not just the result. For top-k of n items, why use a min-heap of size k, what is the exact cost, and when does sorting or bucket counting win? Given a fresh autocomplete requirement, can I compare a trie with a hash set on time and space, and say which operation decides it?

---

### Week 6: Graph Representations & Mock
**Goal**: Represent a graph in the form the problem needs, explain how the representation changes the cost, and test the plan in a mock interview. Traversal is used here only to exercise representations; the Algorithms plan teaches traversal and shortest paths.  
**Tasks**:
- [ ] Cold recall (Weeks 1–5): why `heapify` is O(n), top-k with a heap, and LRU Cache's two structures and what each provides.
- [ ] Review: [BFS/DFS Templates](../../memory/patterns/bfs-dfs-template.md), translating its `deque` to the Week 2 ring deque.
- [ ] Implement: in `sandbox/data-structures/week-6/graph/`, an adjacency-list `Graph` (directed or undirected, optionally weighted), an adjacency matrix, and conversion from an edge list, with tests. Then write the table of space, edge check, and neighbor iteration from memory, including a `Set` of neighbors as a variant.
- [ ] Trace: in `sandbox/data-structures/week-6/representation-trace/`, predict then count the neighbor checks BFS makes on a list and on a matrix of the same sparse graph. Explain why the template's O(V + E) assumes a list. Also predict how many stored entries an undirected edge creates in each.
- [ ] Trace: in the same folder, compare marking visited on enqueue with marking on dequeue on a fresh dense graph. Predict the maximum queue size for each, then run it.
- [ ] Solve: Find the Town Judge, Number of Islands (name V and E for the implicit graph, and the worst-case recursion depth), and Clone Graph, with complexity analysis.
- [ ] Solve (timed, 25 min each): Decode String and Copy List with Random Pointer. These are not grouped under a pattern, so choosing the structure is part of the test.
- [ ] Mock interview: `/mock data-structures`, Coding format, 40 minutes, no hints. It saves to `practice/mock-interviews/`.
- [ ] Log: review the debrief and open tracker rows, and list what remains. Items first flagged this week cannot reach 2/2 before the plan ends because of the 7-day rule, so schedule them beyond it.

**Checkpoint**: Given fresh constraints on V, E, and the operations needed, can I choose a representation and state each cost? Why does the same BFS cost O(V²) on a matrix? Given a fresh problem statement with an implicit graph, can I name the vertices and edges before writing code? Final: the mock is passed with no hints, or its gaps are logged and scheduled.

---

## Resources Used
*(Track what actually helped)*
