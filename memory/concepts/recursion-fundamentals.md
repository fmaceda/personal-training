# Recursion Fundamentals

**Type**: Concept  
**Referenced by**: algorithms, trees, graphs, dynamic-programming

---

## Mental Model
Every recursive function needs:
1. **Base case(s)**: the condition(s) that stop recursion
2. **Recursive case**: the problem broken into a smaller version of itself
3. **Progress toward base case**: every call must move closer to the base case

---

## Call Stack Visualization
```
factorial(4)
  └─ 4 * factorial(3)
         └─ 3 * factorial(2)
                └─ 2 * factorial(1)
                       └─ returns 1   ← base case
                returns 2
         returns 6
  returns 24
```
**Space complexity**: O(depth of recursion) — each frame stays on the stack until it returns.

---

## Template
```python
def solve(input, state):
    # 1. Base case
    if base_condition(input):
        return base_value

    # 2. Recursive case — reduce input
    result = solve(smaller_input, updated_state)

    # 3. Combine and return
    return combine(result, current_value)
```

---

## Common Pitfalls
- **Missing base case** → infinite recursion / stack overflow
- **Base case never reached** → check that input is strictly shrinking
- **Forgetting to return** the recursive result
- **Mutating shared state** without restoring it (backtracking requires undo)

---

## Recursion vs Iteration
| | Recursion | Iteration |
|---|---|---|
| Readability | Often clearer for tree/graph problems | Clearer for simple loops |
| Space | O(depth) call stack overhead | O(1) if no auxiliary structures |
| Risk | Stack overflow for deep inputs | None |
| Conversion | Always convertible using explicit stack | — |

**Rule of thumb**: If recursion depth could exceed ~10,000, convert to iterative with an explicit stack.

---

## Backtracking Pattern
Backtracking = recursion + undo. Used for permutations, combinations, constraint satisfaction.
```python
def backtrack(path, choices):
    if is_complete(path):
        results.append(path[:])   # snapshot, not reference
        return

    for choice in choices:
        path.append(choice)       # choose
        backtrack(path, remaining_choices)
        path.pop()                # undo (backtrack)
```
