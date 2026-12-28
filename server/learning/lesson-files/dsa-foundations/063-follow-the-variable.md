title: Follow the variable, not the lines
slug: follow-the-variable
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

```python
def square(n):
    for i in range(n):
        for j in range(n):
            pass
```

Two loops, n passes each, so n squared. Now the one that looks cheaper.

```python
def triangle(n):
    for i in range(n):
        for j in range(i):
            pass
```

The inner loop stops at i, so the passes are 0 plus 1 up to n minus 1. At ten items that is 45, and at a thousand it is 499,500. Half of n squared is still n squared, so the triangle buys you a constant and not an order.

```python
def doublings(n):
    a = 1
    while a < n:
        a = a * 2
```

This one looks linear, because it starts at 1 and stops at n. Follow the value instead: 1, 2, 4, 8, until the doubling passes n. That is log base 2 of n, ten passes at a thousand and twenty at a million.

These are the four questions I ask of almost any loop. What does the variable do on each pass, add, multiply or halve? Does the inner bound depend on the outer one? Is a search hiding inside a single line? And what is n here, in words?

Take one loop from your own code and answer the four questions about it in writing before you run anything.
