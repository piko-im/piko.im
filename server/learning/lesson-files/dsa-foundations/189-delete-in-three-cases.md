title: Delete, in three cases that are one idea
slug: delete-in-three-cases
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

Delete has three cases, and one of them is not obvious.

If the node is a leaf, remove it. If it has one child, put that child where the node was, because the child is already on the correct side of everything above it. If it has two children, the position needs a value that keeps the rule true, and there is one convenient choice: the smallest value in the right subtree, which is the successor. Copy it up, then delete the successor from the right subtree. The successor has no left child by definition, so that second deletion is one of the easy cases.

```python
node = {"v": 50, "l": None, "r": {"v": 70, "l": {"v": 60, "l": None, "r": None}, "r": None}}
succ = node["r"]
while succ["l"]:
    succ = succ["l"]
node["v"] = succ["v"]
print(node["v"])
```

That prints 60. The successor was the leftmost node of the right subtree.

> This is the warning I keep giving about this section: the three cases look like three separate things until you can say the sentence that makes them one.

The sentence is this. When you remove a node with two children, you are not deleting a node. You are replacing a value with the next value in order, and then deleting that one, which is the easy case. The successor fits because it is bigger than everything in the left subtree and smaller than every other value on the right.

On paper: build a tree from 50, 30, 70, 20, 40, 60, 80. Delete 50, which has two children, and write down the value that lands at the root and the value that leaves the tree.
