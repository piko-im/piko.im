title: The height function, and the chain that kills it
slug: the-height-function-and-the-chain
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: trees-and-traversal
unit_title: TREES AND TRAVERSAL
unit_position: 14
unit_level: beginner

The height of a tree is one plus the height of its taller child, with an empty tree at zero. That sentence is the algorithm, and it is postorder, because a node needs its children's answers before it has its own.

```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))

def height_iter(root):
    best, stack = 0, [(root, 1)]
    while stack:
        node, depth = stack.pop()
        best = max(best, depth)
        if node.left:
            stack.append((node.left, depth + 1))
        if node.right:
            stack.append((node.right, depth + 1))
    return best

chain = Node(0)
node = chain
for i in range(1, 2000):
    node.right = Node(i)
    node = node.right

try:
    print(height(chain))
except RecursionError:
    print("RecursionError")
print(height_iter(chain))
```

```
RecursionError
2000
```

The tree is legal and the function is right. Python's default limit is a thousand frames, and a chain of two thousand nodes needs two thousand of them, so the program dies on input that a database can hand you in one query.

Raising the limit is not a fix. It turns a clear failure into a slower one, decided by how much memory the machine happens to have.

> Any recursive tree function needs a sentence about its depth. If the depth is the height, a skewed input is the case that breaks it.

Build a chain of 1,500 nodes, run the recursive height on it, then run the iterative version and compare the two answers. Then say in one sentence what you would tell a reviewer about the recursive version.
