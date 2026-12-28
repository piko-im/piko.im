title: The formula and the counter
slug: the-formula-and-the-counter
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

Comparing every pair is correct, and it is slow in a way you can write down. The outer loop runs n times, the inner loop runs from the next item to the end, so the comparisons total n times n minus one, over two. At a thousand items that is 499,500. I trust the formula only when a counter agrees with it.

```python
def has_duplicate_counted(items):
    checks = 0
    for i in range(len(items)):
        for j in range(i + 1, len(items)):
            checks += 1
            if items[i] == items[j]:
                return True, checks
    return False, checks

for n in (10, 100, 1000):
    print(n, has_duplicate_counted(list(range(n))))
```

```text
10 (False, 45)
100 (False, 4950)
1000 (False, 499500)
```

Ten items, 45 comparisons. A thousand, 499,500, which is 1000 times 999 over 2. Now the timings on the same laptop: 0.015 seconds at a thousand items, 0.235 at four thousand, 0.923 at eight thousand. Four times the items, sixteen times the work, which is what a square does.

A million items is 125 times as many as eight thousand, so the work is about 15,600 times as much, which lands near four hours. Same code, useless at that size.

Predict the count at two thousand items before you run the counter, then check it.
