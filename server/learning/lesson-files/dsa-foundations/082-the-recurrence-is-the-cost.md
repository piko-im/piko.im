title: The recurrence is the cost
slug: the-recurrence-is-the-cost
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Every recursion carries its cost in its shape, and you can read it off the code: count the calls on a problem one size smaller, and the work outside them. That sentence is a recurrence, and a recurrence has a closed form.

Hanoi is the cleanest case. To move n disks you move n minus 1 aside, move the largest once, and move n minus 1 back, so T of n is twice T of n minus 1 plus 1, with T of 0 equal to 0. Unroll it and T of n is 2 to the n minus 1.

```python
moves = 0

def hanoi(n):
    global moves
    if n == 0:
        return
    hanoi(n - 1)
    moves += 1
    hanoi(n - 1)

for n in (1, 2, 3, 4, 19, 20):
    moves = 0
    hanoi(n)
    print(n, moves, 2 ** n - 1)
```

```text
1 1 1
2 3 3
3 7 7
4 15 15
19 524287 524287
20 1048575 1048575
```

Every row matches, so the closed form is right. Now the number that makes the argument.

```python
moves64 = 2 ** 64 - 1
print(moves64)
print(round(moves64 / (3600 * 24 * 365.2425) / 1e9, 1), "billion years")
```

```text
18446744073709551615
584.6 billion years
```

Sixty-four disks at one move a second is 584.6 billion years. Twenty disks is 12.14 days and thirty is 34.0 years, because each extra disk doubles the total.

Write the recurrence for fib, then for a function that makes one call on n minus 1. Say which one is exponential and which is linear, and why the difference lives in the number of calls rather than the depth.
