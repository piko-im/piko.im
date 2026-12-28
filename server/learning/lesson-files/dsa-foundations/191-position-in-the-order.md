title: Position in the order, without walking the order
slug: position-in-the-order
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

The program reads a count, that many scores, then k and x. Print the kth smallest score, then how many scores are strictly below x. A duplicate takes its own position, so with the scores 72, 88, 91, 64, 88, 100, 55 the fourth smallest is 88, and three scores are below 88.

Each node in this tree stores one extra number: how many nodes sit under it, itself included. Keep that number correct on the way back up from every insert, and both questions become one walk down instead of a walk through everything.

One worked example. This input:

```
7
72 88 91 64 88 100 55
4
88
```

prints this:

```
88
3
```

The mistake to avoid is answering either question by walking the values in order. That works and it is O(n) every time, which is what the extra number exists to avoid. The other mistake is storing the count and forgetting to refresh it after an insert, which leaves a number that is right on the first day and wrong on the second.

```problem
slug: kth-score-and-count-below
title: Kth smallest score and how many are below
difficulty: hard
topic: trees
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of scores, between 1 and 20. The second line holds n integers separated by single spaces, each between -1000000000 and 1000000000. The third line holds k, between 1 and n, and x, the value to count against, separated by a single space.

Print the kth smallest score on the first line, counting duplicates as separate positions. Print how many scores are strictly smaller than x on the second line.
```

```solution python
import sys

class Node:
    __slots__ = ("val", "left", "right", "size")

    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None
        self.size = 1

def size(node):
    return node.size if node else 0

def put(root, val):
    if root is None:
        return Node(val)
    if val < root.val:
        root.left = put(root.left, val)
    else:
        root.right = put(root.right, val)
    root.size = 1 + size(root.left) + size(root.right)
    return root

def kth(root, k):
    while root:
        left = size(root.left)
        if k == left + 1:
            return root.val
        if k <= left:
            root = root.left
        else:
            k -= left + 1
            root = root.right
    return None

def rank(root, val):
    count = 0
    node = root
    while node:
        if val <= node.val:
            node = node.left
        else:
            count += 1 + size(node.left)
            node = node.right
    return count

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    scores = [int(x) for x in data[1:1 + n]]
    k = int(data[1 + n])
    x = int(data[2 + n])
    root = None
    for s in scores:
        root = put(root, s)
    print(kth(root, k))
    print(rank(root, x))

main()
```

```test sample
7
72 88 91 64 88 100 55
4
88
--- expected
88
3
```

```test sample
7
72 88 91 64 88 100 55
1
55
--- expected
55
0
```

```test sample
7
72 88 91 64 88 100 55
7
100
--- expected
100
6
```

```test hidden
1
5
1
5
--- expected
5
0
```

```test hidden
5
3 3 3 1 2
2
3
--- expected
2
2
```

```test hidden
5
1 2 3 4 5
5
3
--- expected
5
2
```

```test hidden
5
5 4 3 2 1
1
1
--- expected
1
0
```

```test hidden
4
10 10 10 10
1
10
--- expected
10
0
```

```test hidden
5
-3 -1 -2 0 5
3
-2
--- expected
-1
1
```

```test hidden
20
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
10
17
--- expected
14
10
```

```hint
Sorting the scores would answer both questions in one line, and it throws away the reason this chapter exists. What could a node hold that makes the answer a walk instead of a count?
```

```hint
The left subtree of a node is everything smaller than it. If you knew how many nodes were in there, what would that tell you about where position k lives?
```

```hint
Compare k with the size of the left subtree plus one. If k is smaller, go left. If it is larger, subtract that much and go right. For the count, every right turn adds a whole subtree at once.
```
