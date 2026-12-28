title: The function with nothing to cache
slug: the-function-with-nothing-to-cache
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

A subproblem overlaps when two different paths through the recursion arrive at the same state. A function that calls itself once cannot do that: the calls form a line, every state is visited once, and there is nothing to remember. A function that calls itself twice branches, and one branch can walk into a state the other has already finished.

You can make this mistake for a year and never notice. You see two recursive calls, recognise the shape you were told to look for, and reach for a table. Two calls make overlap possible, not certain. This function calls itself twice and has nothing to cache.

```python
calls = 0
def walk(lo, hi):
    global calls
    calls += 1
    if hi - lo <= 1: return
    mid = (lo + hi) // 2
    walk(lo, mid); walk(mid, hi)
walk(0, 4)
print(calls)  # 7
```

Seven calls over four leaves, and not one interval repeats, because the two halves never meet. Put a cache in front of it and the cache never gets a hit.

> Two recursive calls is not the signal. Two routes to the same state is.

Your turn. Take a recursive function you have written and count its calls on a small input with a counter inside it. Then count the distinct arguments it was called with. If the two numbers are equal, there is nothing to cache and a table would be wasted work. If they are far apart, you have found a table.
