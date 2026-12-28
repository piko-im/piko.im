title: Work out the order before you write the loop
slug: work-out-the-order-before-the-loop
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

In the grid the arrows pointed the way, so backwards was obvious. In a line of numbers the order is the thing you work out, and it changes with the problem.

Climbing a staircase one or two steps at a time, how many ways to reach step ten. The answer for step k comes from steps k minus one and k minus two.

```python
a, b = 1, 1
for k in range(2, 11):
    a, b = b, a + b
print(b)  # 89
```

Left to right, each step using the two before it, no recursion and nothing to cache. The table is eleven cells wide and only two cells are ever read, so two variables hold the whole thing.

That is not a contest trick. It is the same table with the unused cells dropped, and it is what you do once you can see which cells a step actually reads.

Your turn. Do the same reduction for the grid: find which cells a single step of the loop reads, and decide how many rows you would need to keep instead of the whole table. Write down the rule you used. Then check it on a grid four rows tall, where keeping two rows is not enough if you get the rule wrong.
