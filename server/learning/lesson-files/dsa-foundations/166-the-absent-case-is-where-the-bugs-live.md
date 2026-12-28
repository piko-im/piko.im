title: The absent case is where the bugs live
slug: the-absent-case-is-where-the-bugs-live
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search
unit_title: BINARY SEARCH
unit_position: 13
unit_level: beginner

A search that finds its value is the half everyone tests. The bugs sit in the case where the value is not in the list, because that is the input your tests are least likely to have.

Same list, and this time ask where a 4 would go. Probe index 2, holding 3, which is less than 4, so lo moves to 3. Probe index 4, holding 8, which is not less, so hi moves to 4. Probe index 3, holding 5, which is not less, so hi moves to 3. The bounds meet at 3, and 3 is the answer.

Nothing equals 4, and the answer is a real position holding a 5. A version that returns minus one here cannot answer the insert question, and a version that raises has the boundary bug.

```python
def first_index_early(a, x):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid
    return -1

print(first_index_early([1, 3, 3, 3, 5], 3), "should be 1")
```

```
2 should be 1
```

It returned the second 3, because it stopped at the first one it landed on. The index holds the right value, so a test that checks a[answer] == 3 passes. Never return on equality inside the loop. Equality means this half can go, not stop.

> A branch that leaves lo and hi where they were does not slow the loop down. It hangs it.

Predict what the early-return version prints for a list with one 3 before you run it, then explain the result in one sentence. After that, change the loop so that lo moves to mid instead of mid plus one, run it on a value that is not in the list, and count how many probes it makes before you stop it. The loop that never shrinks is the other half of this lesson, and it shows up as a timeout rather than as an error.
