title: Why a search tree exists
slug: why-a-search-tree-exists
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

I'm Pranjal. A sorted array searches in log n and inserts in n, because putting a value in the middle moves everything after it. A hash map inserts and searches in constant time and throws the order away, so it cannot tell you the smallest key above the one you asked about. A search tree keeps the order and inserts without moving anything, and it pays for that with a rule you have to maintain.

Everything in a node's left subtree is smaller than the node, and everything in its right subtree is larger.

The unit of cost here is one comparison: your value against the value in a node. Every operation walks one path down from the root, so the cost is the length of that path, which is the height. The height is not a property of the code but of the order the data arrived in.

```python
import bisect

row = [10, 20, 30]
bisect.insort(row, 15)
print(row)
```

Putting 15 in its place moved 20 and 30 one slot right. On a list of a million that is a million moves, and a tree writes one pointer instead.

> We leave balancing out of this chapter. AVL and red-black trees rearrange nodes so the height stays near log n, and that is pointer work for after you can write everything here.

On paper, before any code: list the operations a search tree supports that a dict cannot. Insert 50, 30, 70, 20, 40, 60, 80 into an empty tree and draw it.
