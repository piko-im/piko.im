title: A ceiling, not a description
slug: a-ceiling-not-a-description
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

A function f is big O of g when there are constants c and n0 such that f(n) is at most c times g(n) for every n from n0 upwards.

Three parts of that matter. It is a promise about every input past a point, not about the inputs you tried. The constants leave on purpose: a count of 2n plus 3 is at most 5n for every n from 1 up, so c is 5, n0 is 1, and the answer is O(n). And it is a ceiling, which is not a description. That same 2n plus 3 is also at most 5n squared, so O(n squared) is true as well, and useless.

```python
n = 1000
exact = n * (n - 1) * (n - 2) // 6
print(exact, n ** 3 // 6)
print(round((n ** 3 / 6) / exact * 100, 2))
```

```text
166167000 166666666
100.3
```

The leading term is 166,666,666 and the exact count is 166,167,000, so the leading term is 0.3 percent too big and the two dropped terms are what it overshoots by. That is why the leading term stays and the rest goes. It is a division, not a convention. I write the closest bound I can, because a true bound that changes no decision is arithmetic.

Take a function you have written and put the tightest bound on it you can defend in one sentence, naming what n counts.
