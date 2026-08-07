# Sliding Window Pattern

**Type**: Pattern  
**Referenced by**: arrays, strings

---

## When to Use
- Problems involving **contiguous subarrays or substrings**
- "Longest/shortest subarray/substring with property X"
- "Maximum sum subarray of size k"
- "Minimum window containing all characters"

**Signal words**: "subarray", "substring", "contiguous", "window", "consecutive"

---

## Pattern Variants

### Variant 1: Fixed-Size Window
```python
window_sum = sum(arr[:k])
max_sum = window_sum

for i in range(k, len(arr)):
    window_sum += arr[i] - arr[i - k]   # slide: add right, remove left
    max_sum = max(max_sum, window_sum)
```
**Use for**: max/min/avg of all windows of size k

### Variant 2: Variable-Size Window (expand/shrink)
```python
left = 0
result = 0
window_state = {}   # track counts, sums, etc.

for right in range(len(arr)):
    # Expand: add arr[right] to window
    update(window_state, arr[right])

    # Shrink: while window is invalid, move left
    while not valid(window_state):
        remove(window_state, arr[left])
        left += 1

    # Window [left..right] is now valid — update result
    result = max(result, right - left + 1)
```
**Use for**: longest substring without repeating chars, minimum window substring

---

## Complexity
- Time: O(n) — each element enters and leaves the window exactly once
- Space: O(k) for the window state (often O(1) or O(alphabet size))

---

## Classic Problems
| Problem | Variant |
|---|---|
| Maximum Sum Subarray of Size K | Fixed |
| Longest Substring Without Repeating Characters | Variable |
| Minimum Window Substring | Variable |
| Longest Subarray with Sum ≤ K | Variable |
| Permutation in String | Fixed |

---

## Common Mistakes
- Using a nested loop instead of the shrink step (turns O(n) into O(n²))
- Off-by-one in window size: `right - left + 1` is the window size
- Not resetting state correctly when shrinking
