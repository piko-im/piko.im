title: A running minimum dies on a pop
slug: a-running-minimum-dies-on-a-pop
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

A stack that reports its smallest item looks like one variable and a comparison. The variable is the trap.

```python
items = []
smallest = None
for x in [5, 3, 7]:
    items.append(x)
    smallest = x if smallest is None or x < smallest else smallest
print(smallest)      # 3
items.pop()
items.pop()
print(smallest)      # 3, but the stack is [5]
```

The second print says 3 and the stack holds only 5. Nothing crashed, and the answer is a number that was on the stack a moment ago, which is the worst kind of wrong: it looks like a result.

The reason is that the minimum of the whole structure is not the minimum of what is left after a removal. Push 3, pop 3, and the old minimum is gone with it, but the variable never heard about the pop.

The fix is to remember the minimum in force at each depth, not the minimum overall. Store the pair, the value and the smallest so far, and a pop restores the pair underneath.

Before the next lesson, take any running total, maximum, count or flag you have written, and answer one question for each: what happens to it when something is removed? If the answer is nothing, the value is only true while the structure only grows. Write the four answers down. The next lesson builds the stack that survives a removal.
