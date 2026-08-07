# Problem-Solving Framework

**Type**: Concept  
**Referenced by**: all coding topics, system-design

---

## The UMPIRE Method

Use this for every coding problem in an interview. Walk through it **out loud**.

### U — Understand
- Restate the problem in your own words
- Identify: inputs, outputs, constraints
- Ask clarifying questions:
  - "Can the input be empty?"
  - "Are there duplicate values?"
  - "What's the expected input size?"
  - "Should I optimize for time or space?"

### M — Match
- Which data structure(s) fit this problem?
- Which algorithmic pattern does this resemble? (check `memory/patterns/`)
- Have I seen a similar problem before?

### P — Plan
- Write pseudocode or describe the approach verbally before coding
- State the expected complexity upfront
- Confirm with the interviewer: "Does this approach sound reasonable?"

### I — Implement
- Code the solution cleanly
- Use meaningful variable names
- Avoid clever one-liners that sacrifice readability

### R — Review
- Trace through at least one example manually
- Check edge cases: empty input, single element, all-same values, negatives, max values

### E — Evaluate
- State time and space complexity
- Discuss trade-offs: "This is O(n²) but uses O(1) space. I could improve time to O(n log n) using a heap, at the cost of O(n) space."

---

## Edge Cases Checklist
- [ ] Empty input / null
- [ ] Single element
- [ ] All elements identical
- [ ] Negative numbers / zero
- [ ] Integer overflow
- [ ] Unsorted input (if sorting is assumed)
- [ ] Very large input (n = 10⁵ or 10⁶)

---

## Complexity ↔ Input Size Guide
Use this to gauge what complexity is acceptable:

| n | Max acceptable complexity |
|---|---|
| ≤ 20 | O(2ⁿ) or O(n!) |
| ≤ 500 | O(n²) |
| ≤ 10,000 | O(n²) is borderline |
| ≤ 10⁶ | O(n log n) |
| ≤ 10⁸ | O(n) |
| Any | O(log n) or O(1) always fine |
