title: Check the rule against every ancestor, not the parent
slug: check-the-rule-against-every-ancestor
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

The program reads a tree in level order. The first token is the root, or x when the tree is empty. After that, every node in the order it was discovered contributes two tokens, its left child and its right child, and x means that child is missing. Print True when the tree satisfies the search rule for every node against every descendant, otherwise print False.

One worked example. This input:

```
10 5 x x 12
```

prints this:

```
False
```

Read the tree it describes. 10 is the root, 5 is its left child, and 12 is the right child of 5. Every parent and child pair in it looks fine, and 12 sits in the left subtree of 10, which is the wrong side of the root.

The mistake to avoid is stopping at the parent. A node's limit comes from every ancestor that sent it down a branch, not from the node directly above it, so a check that compares only children against parents will pass a tree that is wrong five levels down.

```problem
slug: is-this-tree-a-search-tree
title: Is this tree a search tree
difficulty: medium
topic: trees
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is a tree written in level order as whitespace-separated tokens. The first token is the root value, or x when the tree is empty. Then, for each node in the order it is discovered (left to right, level by level), the next two tokens are its left child and its right child, and x means that child is missing.

Every value is an integer between -1000000000 and 1000000000. The tree holds at most 15 nodes. Print True when every node's value is greater than everything in its left subtree and smaller than everything in its right subtree. Otherwise print False.
```

```solution python
import sys
from collections import deque

class Node:
    __slots__ = ("val", "left", "right")

    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def build(tokens):
    if not tokens or tokens[0] == "x":
        return None
    root = Node(int(tokens[0]))
    q = deque([root])
    i = 1
    while q and i < len(tokens):
        node = q.popleft()
        if i < len(tokens):
            t = tokens[i]
            i += 1
            if t != "x":
                node.left = Node(int(t))
                q.append(node.left)
        if i < len(tokens):
            t = tokens[i]
            i += 1
            if t != "x":
                node.right = Node(int(t))
                q.append(node.right)
    return root

def valid(node, low, high):
    if node is None:
        return True
    if not (low < node.val < high):
        return False
    return valid(node.left, low, node.val) and valid(node.right, node.val, high)

def main():
    tokens = sys.stdin.read().split()
    root = build(tokens)
    print(valid(root, float("-inf"), float("inf")))

main()
```

```test sample
10 5 x x 12
--- expected
False
```

```test sample
10 5 12
--- expected
True
```

```test sample
x
--- expected
True
```

```test hidden
2 1 3
--- expected
True
```

```test hidden
5 1 4 x x 3 6
--- expected
False
```

```test hidden
7
--- expected
True
```

```test hidden
1 1 x
--- expected
False
```

```test hidden
100 50 x 25 x 10 x x 200
--- expected
False
```

```test hidden
8 4 12 2 6 10 14 1 3 5 7 9 11 13 15
--- expected
True
```

```hint
Every parent-child pair in the example is fine. So the bug is not in the comparison, it is in what you are comparing.
```

```hint
The number a node has to respect is not its parent's value. It is a window, and each step down narrows one side of that window.
```

```hint
Carry two bounds down the walk: one from the last ancestor that sent you left, one from the last ancestor that sent you right. Test the node against both before you recurse.
```
