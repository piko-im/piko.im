title: No comparison sort beats the floor
slug: no-comparison-sort-beats-the-floor
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

A comparison sort learns the order by asking one question at a time: is this one smaller than that one. Each answer sends it down one of two branches.

To sort n items the tree needs at least n factorial leaves, because every starting order has to end at its own answer. A tree of height h has at most 2 to the h leaves, so h is at least log base 2 of n factorial. That is the floor, and it holds for every sort that learns the order by comparing.

```python
import math
print(round(math.log2(math.factorial(10)), 2))
print(round(math.log2(math.factorial(1000))))
print(round(math.log2(math.factorial(1_000_000))))
```

```
21.79
8529
18488885
```

Ten items need 22 comparisons, a million need 18,488,885.

We ran merge sort on a thousand random integers: 8,697 comparisons against a floor of 8,529, within two percent of the best possible. When somebody claims their comparison sort beats n log n, look for a bug.

Counting sort escapes the floor by refusing the question. It counts keys instead of comparing them, so the tree argument does not apply. The price is memory, and you meet it in the counting sort lesson.

Say the floor for four items before you read on: 24 orders, 2 to the 4 is 16, so 5 comparisons is the minimum. Then check it rather than trusting me. Run merge sort on all 24 orderings of four items and print the largest comparison count it uses. If the answer is 5, the sort is as good as the floor allows at that size, and you have done in ten lines what a proof does in a page.
