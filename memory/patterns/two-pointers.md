# Two Pointers Pattern

**Type**: Pattern  
**Referenced by**: arrays, strings, linked-lists

---

## When to Use
- Array or string problems involving pairs, subarrays, or in-place manipulation
- "Find two numbers that sum to X" → sorted array
- "Remove duplicates in-place"
- "Reverse a string/array in-place"
- "Palindrome check"
- "Merge two sorted arrays"

**Signal words**: "in-place", "sorted array", "pair", "without extra space"

---

## Pattern Variants

### Variant 1: Converging Pointers (opposite ends)
```python
left, right = 0, len(arr) - 1
while left < right:
    if condition_met(arr[left], arr[right]):
        # process
        left += 1
        right -= 1
    elif need_larger_sum:
        left += 1
    else:
        right -= 1
```
**Use for**: two-sum on sorted array, palindrome check, container with most water

### Variant 2: Same Direction (fast/slow)
```python
slow = 0
for fast in range(len(arr)):
    if condition(arr[fast]):
        arr[slow] = arr[fast]
        slow += 1
```
**Use for**: remove duplicates, partition array, move zeros

### Variant 3: Two Separate Arrays
```python
i, j = 0, 0
while i < len(a) and j < len(b):
    if a[i] <= b[j]:
        process(a[i]); i += 1
    else:
        process(b[j]); j += 1
# handle remainders
```
**Use for**: merge sorted arrays, intersection/union of arrays

---

## Complexity
- Time: O(n) — each element visited at most once per pointer
- Space: O(1) — no auxiliary structures

---

## Classic Problems
- Two Sum II (sorted) — Variant 1
- 3Sum — sort + Variant 1 inside a loop
- Remove Duplicates from Sorted Array — Variant 2
- Container With Most Water — Variant 1
- Merge Sorted Array — Variant 3
