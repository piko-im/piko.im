title: The line that hides a loop
slug: the-line-that-hides-a-loop
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

```python
def has_duplicate_list(items):
    seen = []
    for x in items:
        if x in seen:
            return True
        seen.append(x)
    return False
```

One pass, no loop inside the loop, and right on every list you can type by hand. It is also quadratic, and nothing in it says so. Here is the same function with a counter on the work that x in seen is really doing.

```python
def has_duplicate_list_hidden(items):
    hidden = 0
    seen = []
    for x in items:
        for y in seen:
            hidden += 1
            if y == x:
                return True, hidden
        seen.append(x)
    return False, hidden

for n in (10, 100, 400):
    print(n, has_duplicate_list_hidden(list(range(n))))
```

```text
10 (False, 45)
100 (False, 4950)
400 (False, 79800)
```

Four hundred items, 79,800 comparisons, from a loop that runs four hundred times. Timed against the set version at four thousand items, one machine gave 17.91 milliseconds against 0.139, and the ratio is the part that travels.

The line is identical in both versions. The object decides the cost, because a set answers "have I seen this" by hashing and a list answers it by scanning. So when a line hides a loop, count the hidden loop. A search inside a loop is a loop.

Run the instrumented version on a list of a thousand items and on a thousand and one, and say why the count barely moves.
