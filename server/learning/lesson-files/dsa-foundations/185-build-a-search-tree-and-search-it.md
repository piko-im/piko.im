title: Build a search tree and search it
slug: build-a-search-tree-and-search-it
kind: code
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

The program reads a count on the first line, that many integers on the second, and one target value on the third. Insert the integers into an empty search tree in the order they arrive, and skip a value that is already in the tree. Print the values in ascending order on one line, separated by single spaces. Print found on the next line when the target is in the tree, otherwise not found. With no values to insert, print an empty line, then not found.

One worked example. This input:

```
5
50 30 70 40 60
40
```

prints this:

```
30 40 50 60 70
found
```

The values come out in order because of the rule, not because of the order they arrived in.

The mistake to avoid is in the walk down. It has two branches, and a value equal to the node you are standing on belongs to neither of them, so decide what an equal value does before you write the loop and keep that decision everywhere. The other mistake is the empty tree, where there is nothing to compare against and the new node has to become the root.

```problem
slug: bst-insert-and-search
title: Insert and search in a search tree
difficulty: medium
topic: trees
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of values, between 0 and 20. The second line holds n integers separated by single spaces, each between -1000000000 and 1000000000. When n is 0 this line is empty. The third line holds one target integer.

Insert the values into an empty search tree in the order they arrive, skipping any value already in the tree. Print the values in ascending order on one line, separated by single spaces, and print nothing for that line when there are no values. Print found on the second line when the target is in the tree, otherwise print not found.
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

def search(root, val):
    while root:
        if val == root.val:
            return True
        root = root.left if val < root.val else root.right
    return False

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
    out = inorder(root, [])
    if out:
        print(" ".join(str(v) for v in out))
    print("found" if search(root, target) else "not found")

main()
```

```test sample
7
50 30 70 20 40 60 80
40
--- expected
20 30 40 50 60 70 80
found
```

```test sample
7
50 30 70 20 40 60 80
45
--- expected
20 30 40 50 60 70 80
not found
```

```test sample
0
5
--- expected
not found
```

```test hidden
1
7
7
--- expected
7
found
```

```test hidden
6
50 30 70 40 40 30
40
--- expected
30 40 50 70
found
```

```test hidden
5
1 2 3 4 5
5
--- expected
1 2 3 4 5
found
```

```test hidden
4
0 -5 5 -10
0
--- expected
-10 -5 0 5
found
```

```test hidden
6
1000000000 -1000000000 0 999999999 -999999999 5
-999999999
--- expected
-1000000000 -999999999 0 5 999999999 1000000000
found
```

```test hidden
5
1 2 3 4 5
3
--- expected
1 2 3 4 5
found
```

```test hidden
20
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
12
--- expected
1 2 4 5 7 8 9 11 12 14 17 18 20 22 23 26 29 31 35 40
found
```

```hint
The tree is empty before the first insert, so ask what the function has to return in that case.
```

```hint
The walk down in insert and the walk down in search are the same walk until the last step. What does each one do when it runs out of nodes?
```

```hint
A value equal to the node you are standing on needs one place to go, and the choice has to match the one your search makes.
```
