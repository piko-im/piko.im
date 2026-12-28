title: Delete a value and keep the order
slug: delete-a-value-and-keep-the-order
kind: code
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

The program reads a count, that many integers, and one value to delete. Build the tree by inserting the integers in the order they arrive, skipping duplicates. Delete the value, then print what is left in ascending order on one line, separated by single spaces. If the value is not in the tree, print the tree unchanged. If nothing is left, print an empty line.

One worked example. This input:

```
7
50 30 70 20 40 60 80
50
```

prints this:

```
20 30 40 60 70 80
```

The deleted node had two children, so one value moved into its place and one leaf left the tree.

The mistake to avoid is promoting a child when there are two of them. Writing the left child into the hole keeps the node count right and quietly breaks the order for everything below it, because the right subtree now holds values smaller than the new root. The other mistake is forgetting that the successor is removed from where it was, not copied and left behind twice.

```problem
slug: delete-from-search-tree
title: Delete a value from a search tree
difficulty: medium
topic: trees
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, between 0 and 20. The second line holds n integers separated by single spaces, each between -1000000000 and 1000000000, and it is empty when n is 0. The third line holds the value to delete.

Insert the values into an empty search tree in the order they arrive, skipping duplicates. Delete the value if it is present, then print the remaining values in ascending order on one line, separated by single spaces. Print an empty line when no values remain, and print the tree unchanged when the value is not there.
```

```solution python
import sys

class Node:
    __slots__ = ("val", "left", "right")

    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def insert(root, val):
    if root is None:
        return Node(val)
    node = root
    while True:
        if val < node.val:
            if node.left is None:
                node.left = Node(val)
                return root
            node = node.left
        elif val > node.val:
            if node.right is None:
                node.right = Node(val)
                return root
            node = node.right
        else:
            return root

def delete(root, val):
    if root is None:
        return None
    if val < root.val:
        root.left = delete(root.left, val)
    elif val > root.val:
        root.right = delete(root.right, val)
    else:
        if root.left is None:
            return root.right
        if root.right is None:
            return root.left
        succ = root.right
        while succ.left:
            succ = succ.left
        root.val = succ.val
        root.right = delete(root.right, succ.val)
    return root

def inorder(node, out):
    if node:
        inorder(node.left, out)
        out.append(node.val)
        inorder(node.right, out)
    return out

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    vals = [int(x) for x in data[1:1 + n]]
    target = int(data[1 + n])
    root = None
    for v in vals:
        root = insert(root, v)
    root = delete(root, target)
    print(" ".join(str(v) for v in inorder(root, [])))

main()
```

```test sample
7
50 30 70 20 40 60 80
50
--- expected
20 30 40 60 70 80
```

```test sample
7
50 30 70 20 40 60 80
20
--- expected
30 40 50 60 70 80
```

```test sample
7
50 30 70 20 40 60 80
70
--- expected
20 30 40 50 60 80
```

```test hidden
1
5
5
--- expected

```

```test hidden
5
50 30 70 40 60
45
--- expected
30 40 50 60 70
```

```test hidden
6
50 30 70 40 40 30
40
--- expected
30 50 70
```

```test hidden
5
1 2 3 4 5
3
--- expected
1 2 4 5
```

```test hidden
9
50 30 70 20 40 60 80 65 75
70
--- expected
20 30 40 50 60 65 75 80
```

```test hidden
0
5
--- expected

```

```test hidden
20
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
17
--- expected
1 2 4 5 7 8 9 11 12 14 18 20 22 23 26 29 31 35 40
```

```hint
Write the leaf case first and run it. Then delete a value whose node has one child and see what the parent needs back.
```

```hint
The case that breaks is two children. The node has to keep the rule, so the replacement value has to sit between everything on its left and everything on its right.
```

```hint
The replacement is the leftmost node of the right subtree, and it has no left child, so removing it from there is one of the easy cases.
```
