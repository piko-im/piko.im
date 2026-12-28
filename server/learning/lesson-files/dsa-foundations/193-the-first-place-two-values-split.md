title: The first place two values split
slug: the-first-place-two-values-split
kind: code
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

The program reads a count, that many integers, and two values a and b. Build the tree by inserting the integers in the order they arrive, then print the value of the lowest node that has both a and b in its subtree. A node counts as its own ancestor, so a and b can be the same value.

One worked example. This input:

```
7
50 30 70 20 40 60 80
20 40
```

prints this:

```
30
```

Both values sit under 30, and 30 is the deepest node that holds them both. One step above it, at 50, they are on the same side of the node as each other only once.

The mistake to avoid is bringing in the general binary-tree answer, which walks both subtrees and keeps a stack of ancestors. On a search tree the rule gives the answer in one walk down, and the moment both values stop being on the same side, you are standing on the node you were looking for. The other mistake is treating a node as an ancestor of itself only when it is the root.

```problem
slug: lowest-common-ancestor-search-tree
title: Lowest common ancestor in a search tree
difficulty: medium
topic: trees
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, between 1 and 20. The second line holds n integers separated by single spaces, each between -1000000000 and 1000000000, and every value is distinct. The third line holds two integers a and b, separated by a single space, and both are values already in the list.

Insert the values into an empty search tree in the order they arrive. Print the value of the lowest node whose subtree contains both a and b. A node counts as its own ancestor.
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

def lca(root, a, b):
    node = root
    while node:
        if a < node.val and b < node.val:
            node = node.left
        elif a > node.val and b > node.val:
            node = node.right
        else:
            return node.val
    return None

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    vals = [int(x) for x in data[1:1 + n]]
    a = int(data[1 + n])
    b = int(data[2 + n])
    root = None
    for v in vals:
        root = insert(root, v)
    print(lca(root, a, b))

main()
```

```test sample
7
50 30 70 20 40 60 80
20 40
--- expected
30
```

```test sample
7
50 30 70 20 40 60 80
20 80
--- expected
50
```

```test sample
7
50 30 70 20 40 60 80
30 30
--- expected
30
```

```test hidden
1
5
5 5
--- expected
5
```

```test hidden
7
50 30 70 20 40 60 80
20 20
--- expected
20
```

```test hidden
7
50 30 70 20 40 60 80
60 80
--- expected
70
```

```test hidden
5
1 2 3 4 5
1 5
--- expected
1
```

```test hidden
6
50 30 70 40 60 80
40 60
--- expected
50
```

```test hidden
9
50 30 70 20 40 60 80 65 75
65 75
--- expected
70
```

```test hidden
20
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
5 40
--- expected
17
```

```hint
Start at the root and ask one question about a and b together, not about each one separately.
```

```hint
If both values are smaller than the node, both are on the left. If both are larger, both are on the right. What is left, when neither of those is true?
```

```hint
You do not need to remember a parent or keep a stack. The answer is the first node where the two values stop being on the same side.
```
