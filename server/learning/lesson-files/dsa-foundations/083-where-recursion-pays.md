title: Where recursion pays
slug: where-recursion-pays
kind: reading
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

After the bill, the conclusion arrives on its own: recursion is the slow way and a loop is always faster. On a flat list the loop is faster, and it is also the right tool.

On a tree or a nested list, a loop has to keep its own stack of pending work, which is the same stack with more code and more ways to get it wrong. The cost lives in the shape of the data and in the copies you make, not in the word recursion.

So use recursion when the data is nested or branching: lists inside lists, trees, folders, a search that tries a choice and takes it back. Use a loop on a flat list, where the frames buy nothing.

One case where recursion is the clearer code at a cost you can state is a search that halves its range.

```python
calls = 0

def bsearch(items, target, lo, hi):
    global calls
    calls += 1
    if lo > hi:
        return -1
    mid = (lo + hi) // 2
    if items[mid] == target:
        return mid
    if items[mid] < target:
        return bsearch(items, target, mid + 1, hi)
    return bsearch(items, target, lo, mid - 1)

items = list(range(10 ** 6))
print(bsearch(items, 999999, 0, len(items) - 1), calls)
```

```text
999999 20
```

Twenty calls, twenty frames deep. The loop version is also twenty passes and needs no frames, so the recursion here buys the shape and not the speed.

Take one function you wrote as a loop and one you wrote as a recursion. For each, say in one sentence what the frames buy you.
