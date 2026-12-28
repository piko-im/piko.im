title: What a tree is, and the three numbers
slug: what-a-tree-is-and-the-three-numbers
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: trees-and-traversal
unit_title: TREES AND TRAVERSAL
unit_position: 14
unit_level: beginner

I'm Aryan. Margin stores topics as a tree: a subject holds units, a unit holds topics, and every node has one parent except the root. A file system is the same shape, and so is the plan you get when you narrow a subject down to one topic.

Nodes hold values. A node with no children is a leaf. The depth of a node is how many edges separate it from the root. The height of a tree is the number of nodes on the longest path down from the root, so a leaf has height 1 and an empty tree has height 0.

```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

print(height(root))
```

```
3
```

Three numbers describe any tree and every cost in this chapter is written in them: n, the number of nodes, which is 7 here; h, the height, which is 3; and w, the widest level, which is 4.

> A balanced tree has h near log n. A tree built from sorted inserts has h equal to n, and the same code then costs n instead of log n.

Add 8 as the right child of 7 on paper before the next lesson, and say what n, h and w become without running anything.
