title: One array, and the chain that ruins it
slug: one-array-and-the-chain
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

The naive version is three lines long, and it has a bad day as soon as the pairs arrive in a helpful order.

Every node starts as its own parent. Find walks up until a node is its own parent. Union points one root at the other, and that is the whole structure. The cost is the height of the tree the unions happen to build, and nothing in the code chooses the shape.

```python
parent = list(range(8))
for a, b in [(1, 0), (2, 1), (3, 2), (4, 3)]:
    while parent[a] != a: a = parent[a]
    while parent[b] != b: b = parent[b]
    parent[b] = a
print(parent)
# [1, 2, 3, 4, 4, 5, 6, 7]
```

> Read that array slowly: 0 points at 1, 1 at 2, 2 at 3, 3 at 4. That is a chain, not a tree.

Finding 0 now means five reads, and on n nodes it means n-1. A thousand unions in that order give a chain a thousand long, and every later find walks it. Nothing here is a bug in the sense of a wrong answer: every find returns the right root, and the work is the problem.

The shape came from the order of the pairs. Attach the second root under the first every time and you build the tallest tree the data allows, which is the worst case hiding in plain sight.

Your turn: run the same four pairs in the opposite order, (4, 3) first and (1, 0) last, and write the array. Then say how deep the tree is now and why the order mattered. Two minutes, and you will never write union again without thinking about which root you attach.
