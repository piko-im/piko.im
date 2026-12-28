title: The one pass, and the trace that checks it
slug: the-one-pass-and-the-trace
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

The fix keeps two facts and never looks back, which is what the narration promised at the waste beat.

```python
def best(prices):
    if not prices:
        return 0
    low = prices[0]
    best = 0
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best

print(best([7, 1, 5, 3, 6, 4]))
print(best([7, 6, 4, 3, 1]))
print(best([5]))
print(best([]))
```

It prints 5, 0, 0, 0. The last two are the edge cases the narration promised to handle. One pass, two variables, linear time and constant space, all of it said before the code existed.

Here is the trace of the first list, with low and best after each price. Seven gives low 7, best 0. One gives low 1, best 0. Five gives low 1, best 4. Three gives low 1, best 4. Six gives low 1, best 5. Four gives low 1, best 5.

Read the row where the price is 3. The low is already 1, so nothing changes, and 3 minus 1 is 2, which does not beat 4. The rescanning is gone because the cheapest day so far is remembered instead of recomputed.

Your turn. Trace the same function on 3, 1, 4, 1, 5 by hand, writing low and best after every price, before you run anything. Then compare your table with the machine row by row.
