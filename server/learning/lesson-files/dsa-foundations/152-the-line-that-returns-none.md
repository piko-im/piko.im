title: The line that returns None
slug: the-line-that-returns-none
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

I'm Pranjal. The first thing I warn people about when they start sorting is two calls that look interchangeable and are not. sorted(a) builds a new list and leaves a alone. a.sort() rearranges a where it sits and hands back None. So b = a.sort() leaves b as None, leaves a sorted, and raises nothing. The error turns up later, wherever b gets used, as a TypeError on None.

Two words decide which call you want, and neither is in the name. Stable means items that compare equal keep the order they arrived in. In place means the sort rearranges your list instead of building a second one.

```python
a = [5, 2, 4, 1, 3]
b = a.sort()
print(a, b)
print(sorted(a, reverse=True))
```

Say both lines before you run them.

```
[1, 2, 3, 4, 5] None
[5, 4, 3, 2, 1]
```

a is sorted and b is None. Nothing raised, which is why this survives a demo and reaches whoever calls b.

Stability is the half people meet by accident. Three people, two of them 41. Sort by age and Barbara comes before Alan because she arrived first, not because the data chose it. Put the name in the key and they swap.

> A sort inside a loop over the same rows costs n log n on every pass. Sort once, then index into the result.

Before the next lesson, run those two lines, then write one line that sorts a into a new list and leaves a alone, and a second line that sorts a in place and prints it, so you feel the difference in the same shell. Then take any list of pairs you have lying around, sort it once by the second field with a key, and write down which call kept the ties in the order they arrived. Keep that note, because the tie is what the rest of the chapter turns on.
