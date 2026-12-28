title: The distance is not the route
slug: the-distance-is-not-the-route
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Margin needs directions, not a number. The reader wants the order to study the topics in, and a cost table answers a different question.

The route is one extra array. When a topic's cost improves, write down which topic improved it. That array is a tree in disguise: one entry per node, pointing at whoever made it cheaper, and the route to any topic is the walk back from that topic until you reach the source.

```python
parent = [-1, 2, 0, 1]        # written only when a cost improves
path, cur = [], 3
while cur != -1:
    path.append(cur)
    cur = parent[cur]
print(path[::-1])
# [0, 2, 1, 3]
```

> A route is a tree, and the parent array is that tree written down.

The bug that eats an evening is putting that assignment outside the if. Then the array records the last topic that looked at a node rather than the one that made it cheaper, and it stops describing a tree. It can describe a loop, and the walk back from the target never reaches the source, so the function does not return a wrong route. It hangs.

Aryan's way of saying it: the parent array is the answer to a question about the past, so it may only be written when the past changes.

Your turn, on the four-topic graph from the first lesson: write the parent array by hand after each pop, then move the assignment outside the if and write it again. Note which entry changed, and say in one line why the walk back from topic 3 would now never end. Ten minutes with a pencil is worth more than reading this twice.
