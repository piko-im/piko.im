title: It only unions
slug: it-only-unions
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

This structure only ever joins. There is no split, no undo, and no removal, and no amount of care turns it into something that has one.

The array is a record of merges, not of edges. Once two groups have merged there is no memory of which pair caused it, and path halving overwrites the pointers that might have hinted at it. Try to undo one merge by resetting a single slot and the structure starts disagreeing with itself: one node looks like a root, another still points into the old group, and the counter of groups is a third opinion.

```python
edges = [(0, 1), (1, 2), (2, 3)]      # added in this order
removed = [1]                          # the middle edge was removed at the end
for e in reversed(edges):
    print("add", e)
# add (2, 3)
# add (1, 2)
# add (0, 1)
```

> The fix for a problem with deletions is not a better implementation. It is reading the operations backwards.

That reversal is a change of direction rather than a trick. Take a graph, a sequence of deletions and questions about connectivity after each one. Start from the graph with every deletion applied, add the deleted edges back one at a time, and each addition is a union. The answers come out in reverse, so reverse the list of answers at the end. Problems that look impossible become bookkeeping.

Your turn: take three entries and the pairs 0 1 then 1 2, and write the array after each union. Then reset the slot for entry 1 and list every way the structure now contradicts itself. Three contradictions is the right answer, and finding them takes five minutes.
