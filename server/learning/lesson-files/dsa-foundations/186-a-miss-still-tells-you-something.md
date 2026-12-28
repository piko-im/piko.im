title: A search that misses still tells you something
slug: a-miss-still-tells-you-something
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

A miss is not an empty answer. When a search falls off the bottom of a tree, the walk has already passed the two keys that would sit either side of the value you asked for.

Every time the walk turns left, the node it turned at is the smallest key above your value so far. Every time it turns right, that node is the largest key below it. At the end of a failed search the two remembered nodes are the successor and the predecessor. This is the question a hash map cannot answer at any price, because a hash of a key says nothing about the keys near it.

```python
tree = {"v": 50, "l": {"v": 30, "l": None, "r": {"v": 40, "l": None, "r": None}}, "r": {"v": 70, "l": None, "r": None}}
best, node, x = None, tree, 45
while node:
    if x < node["v"]:
        best, node = node["v"], node["l"]
    else:
        node = node["r"]
print(best)
```

That prints 50, the smallest value above 45.

> Aryan and I asked the same question both ways on 20,000 values. Every key between 5000 and 5010 took 22 node visits, and the version that walks every node took 20,000.

On paper: build a tree from 7, 3, 11, 1, 5, 9, 13, 4, 6, 8, 12, 14. Search for 10 and write down the two keys the walk leaves behind. Then search for 2 and do the same. Both walks take three comparisons, and neither value is in the tree.
