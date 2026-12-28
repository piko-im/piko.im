title: A list inside a list
slug: a-list-inside-a-list
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

You can add up a list of numbers in one line with sum. Now hand me a list where some of the entries are lists themselves, and ask for the total of every number inside it, at any depth.

```python
data = [1, 2, [3, 4], [5, [6, 7]]]
print(sum(data))
```

```text
TypeError: unsupported operand type(s) for +: 'int' and 'list'
```

A loop over data hands you 1, 2, [3, 4], [5, [6, 7]], and the third item is where the loop runs out. You could write a second loop for the second level and a third for the third. The day someone hands you a list five levels deep, you write a fifth loop, because the depth is not known when you write the code.

I met this first on a week plan where subjects held units and units held topics. One number, the total minutes, sat at the bottom of a shape whose depth I could not see.

Before you read on, write down how many loops you would need for a list nested three deep, and for one nested ten deep. Keep both numbers, because the next lesson shows why the second one is the whole problem.
