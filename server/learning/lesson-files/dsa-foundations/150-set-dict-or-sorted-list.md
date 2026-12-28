title: Set, dict, or sorted list
slug: set-dict-or-sorted-list
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

The week view wants the topics a reader touched this week, once each, in the order they touched them. Two structures answer that, and the split between them is the point.

```python
seen = set()
order = []
for x in [3, 1, 3, 2, 1]:
    if x not in seen:
        seen.add(x)
        order.append(x)
print(order)
print(len(seen))
```

That prints [3, 1, 2] then 3. The set removes the duplicate and the list keeps the order, because a set's iteration order is an accident of its hash table rather than a promise. If you said 2 for the second line you counted the duplicates thrown away instead of the distinct values kept.

> I keep the set for the plan check and the sorted list for the week view, and the reason is the question each one answers, not the speed of either.

Memory is the price of the first two. An empty dict is 64 bytes here, a dict with one key is 232, and a thousand entries is about 37 kilobytes. A sorted list of the same integers is smaller, and bisect answers a range question in about twenty comparisons per million items.

One sentence decides it. A set for is this here. A dict for is this here and what is attached. A sorted list for what sits between two values, or what is smallest.

Margin's week view, on paper: a reader touches topics in the order a, b, a, c, b. Write what the set holds and what the list holds after each touch, then say which one you would print and which one you would search. Then add a question the week view cannot answer with either structure, name the structure that would answer it, and give the cost of each of the three per question.
