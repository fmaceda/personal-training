# Dynamic Programming Patterns

**Type**: Pattern  
**Referenced by**: algorithms

---

## Identifying a DP Problem
Ask: "Can this problem be broken into **overlapping subproblems** with **optimal substructure**?"
- **Overlapping subproblems**: same sub-calculations appear multiple times
- **Optimal substructure**: optimal solution built from optimal sub-solutions

**Signal words**: "minimum/maximum number of ways", "count all paths", "can we achieve X", "longest/shortest subsequence"

---

## 5 Common DP Sub-Patterns

### 1. Linear DP (1D)
State depends on previous 1–2 states.
```python
dp[i] = f(dp[i-1], dp[i-2], ...)
```
Examples: Fibonacci, Climbing Stairs, House Robber

### 2. Knapsack (0/1 and Unbounded)
Choosing items with constraints (weight/capacity).
```python
# 0/1 Knapsack
for i in range(n):          # items
    for w in range(W, weight[i]-1, -1):   # iterate backwards!
        dp[w] = max(dp[w], dp[w - weight[i]] + value[i])

# Unbounded Knapsack (each item can be reused)
for i in range(n):          # items
    for w in range(weight[i], W+1):   # iterate forwards!
        dp[w] = max(dp[w], dp[w - weight[i]] + value[i])
```
0/1 examples: 0/1 Knapsack, Partition Equal Subset Sum

Unbounded examples: Coin Change, Coin Change II

### 3. Longest Common Subsequence (LCS) Family
2D DP on two sequences.
```python
for i in range(1, m+1):
    for j in range(1, n+1):
        if s1[i-1] == s2[j-1]:
            dp[i][j] = dp[i-1][j-1] + 1
        else:
            dp[i][j] = max(dp[i-1][j], dp[i][j-1])
```
Examples: LCS, Edit Distance, Longest Common Substring

### 4. Matrix/Grid DP
State = cell, transitions from adjacent cells.
```python
dp[i][j] = f(dp[i-1][j], dp[i][j-1], ...)
```
Examples: Unique Paths, Minimum Path Sum, Dungeon Game

### 5. Interval DP
State = subarray [i..j], built from smaller intervals.
```python
for length in range(2, n+1):
    for i in range(n - length + 1):
        j = i + length - 1
        for k in range(i, j):
            dp[i][j] = min/max(dp[i][j], dp[i][k] + dp[k+1][j] + cost)
```
Examples: Burst Balloons, Matrix Chain Multiplication, Palindrome Partitioning

---

## Top-Down (Memoization) vs Bottom-Up (Tabulation)

| | Top-Down | Bottom-Up |
|---|---|---|
| Style | Recursive + cache | Iterative |
| Ease | Easier to write | Harder to write, easier to optimize |
| Space | O(n) + call stack | O(n), can often optimize to O(1) |
| When to use | When sub-problems aren't all needed | When all sub-problems are needed |

**Memoization template**:
```python
from functools import lru_cache

@lru_cache(maxsize=None)
def dp(state):
    if base_case(state):
        return base_value
    return combine(dp(smaller_state_1), dp(smaller_state_2))
```

---

## Space Optimization
Many 2D DP tables can be reduced to 1D (or even two variables) by recognizing that only the previous row is needed:
```python
# Full 2D: dp[i][j]  →  Rolling array: dp[j] (update in correct order)
```
