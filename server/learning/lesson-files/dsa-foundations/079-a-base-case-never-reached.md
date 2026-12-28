title: A base case that never gets reached
slug: a-base-case-never-reached
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

A base case has to cover every way the recursion can reach the bottom. That is a count, not a guess.

```python
def fib(n):
    if n == 1:
        return 1
    return fib(n - 1) + fib(n - 2)

print(fib(5))
```

```text
RecursionError: maximum recursion depth exceeded in comparison
```

Trace it and the reason arrives before the error does. 2 asks for 0, 0 asks for -1, and there is no base case down there, so it never stops.

The fix is to cover both ways down.

```python
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(10))
```

```text
55
```

Now n equal to 0 returns 0, n equal to 1 returns 1, and every other n asks for two smaller ones.

Write a recursion whose base case covers one way down only, run it, and say which input goes wrong first. Then add the missing case and run the same input again.
