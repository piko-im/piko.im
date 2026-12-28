title: Why the array goes first
slug: why-the-array-goes-first
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

Start with the array. Every cost in the table is measured against it, so a student who has not felt the array has no unit for anything else.

The two operations that cover most of the problems in this book are reaching item i and walking the whole thing. The array makes the first free and the second linear, and that is why it goes first.

```python
items = ["a", "b", "c"]
items.insert(1, "x")
for i, v in enumerate(items):
    print(i, v)
```

It prints 0 a, then 1 x, then 2 b, then 3 c. Every item after the insert moved one place, and the list is longer by one.

That shift is the array's first weakness, and the linked list exists because of it. The second weakness is size: an array holds what it holds, and growing it means copying. A chain of nodes pays a pointer per item and never copies.

The order that follows: array, then linked list, then the stack built both ways, then the queue, the hash table, the trees. Nothing arrives before the problem it solves has been felt.

Before the next lesson, write down one problem from your own week where you reached into the middle of a list, and one where you only ever needed the end. Then say which of the two would have been cheaper with a chain of nodes, and why. Two sentences each. The point is not the answer, it is noticing that you can tell those two apart before you write any code.
