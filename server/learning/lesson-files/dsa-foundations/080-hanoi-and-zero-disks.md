title: Hanoi, and the case for zero disks
slug: hanoi-and-zero-disks
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

The base case is where a function is actually correct or not, and Hanoi shows the shape of it. The reduction assumes there is a largest disk, so it works for every n of at least 1 and says nothing at all about zero.

```python
moves = 0

def hanoi(n):
    global moves
    if n == 0:
        return
    hanoi(n - 1)
    moves += 1
    hanoi(n - 1)

for n in (1, 2, 3, 4):
    moves = 0
    hanoi(n)
    print(n, moves)
```

```text
1 1
2 3
3 7
4 15
```

Zero disks is moved by doing nothing, and that empty case is what makes the rest go through. T of 0 is 0, so T of 1 is twice 0 plus 1. Skip it and the recurrence has no floor.

Delete it and the failure is not a wrong answer.

```python
depth = 0
maxdepth = 0

def hanoi_bad(n):
    global depth, maxdepth
    depth += 1
    maxdepth = max(maxdepth, depth)
    hanoi_bad(n - 1)
    hanoi_bad(n - 1)
    depth -= 1

try:
    hanoi_bad(3)
except RecursionError as e:
    print(type(e).__name__, "at depth", maxdepth)
```

```text
RecursionError at depth 997
```

Three disks, and it never moved one.

Run the counter version for n from 1 to 10 and write the moves beside 2 to the n minus 1. Say whether the two columns ever differ, and what that tells you about the formula.
