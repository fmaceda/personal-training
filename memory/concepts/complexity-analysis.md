# Complexity Analysis

**Type**: Concept  
**Referenced by**: algorithms, data-structures, all coding topics

---

## Big-O Notation
Describes the **upper bound** of growth rate as input size `n` → ∞. Ignores constants and lower-order terms.

### Common Classes (fastest → slowest)
| Notation | Name | Example |
|---|---|---|
| O(1) | Constant | Array index access, hash map lookup |
| O(log n) | Logarithmic | Binary search, balanced BST operations |
| O(n) | Linear | Single loop, linear scan |
| O(n log n) | Linearithmic | Merge sort, heap sort, most efficient sorting |
| O(n²) | Quadratic | Nested loops, bubble sort |
| O(2ⁿ) | Exponential | Recursive subsets, naive DP without memoization |
| O(n!) | Factorial | Permutations |

---

## Analysis Rules

### Time Complexity
- **Sequential statements**: add → take the dominant term
- **Nested loops**: multiply
- **Recursive functions**: use the recurrence relation — Master Theorem or draw the recursion tree
- **Drop constants**: O(2n) → O(n)
- **Drop lower-order terms**: O(n² + n) → O(n²)

### Space Complexity
- Counts **extra** memory allocated (not input size, unless asked)
- Includes: variables, data structures, **call stack** (recursive depth!)
- Example: recursive DFS on a tree of height h → O(h) space from call stack

---

## Recurrence Relations (Quick Reference)
| Recurrence | Result | Example |
|---|---|---|
| T(n) = T(n/2) + O(1) | O(log n) | Binary search |
| T(n) = T(n-1) + O(1) | O(n) | Linear recursion |
| T(n) = 2T(n/2) + O(n) | O(n log n) | Merge sort |
| T(n) = 2T(n-1) + O(1) | O(2ⁿ) | Towers of Hanoi |
| T(n) = T(n-1) + T(n-2) + O(1) | O(φⁿ) ≈ O(1.618ⁿ); O(2ⁿ) is a valid but loose upper bound | Naive Fibonacci |

---

## Common Mistakes
- Forgetting call stack space in recursive solutions
- Confusing average-case with worst-case (always state worst-case unless asked)
- Not accounting for input-reading cost when n is part of the input size

---

## Interview Tip
State complexity **before** an interviewer asks. Say it as soon as you finish coding:
> "This runs in O(n log n) time and O(n) space because..."
