title: Memory follows the height or the width
slug: memory-follows-the-height-or-the-width
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: trees-and-traversal
unit_title: TREES AND TRAVERSAL
unit_position: 14
unit_level: beginner

Both walks visit every node once, so both cost n visits. The difference is what they hold while they work, and that number depends on the shape of the tree you were given, not on the code.

The recursive walks hold one slot per level of the deepest path, so h slots. Level order holds one slot per node of the widest level, so w slots. On a balanced tree those are wildly different numbers, and on a chain they swap.

```python
from collections import deque

class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def build(lo, hi):
    if lo > hi:
        return None
    mid = (lo + hi) // 2
    return Node(mid, build(lo, mid - 1), build(mid + 1, hi))

def chain(n):
    root = Node(0)
    node = root
    for i in range(1, n):
        node.right = Node(i)
        node = node.right
    return root

def depth_slots(root):
    best, stack = 0, [(root, 1)]
    while stack:
        best = max(best, len(stack))
        node, d = stack.pop()
        if node.left:
            stack.append((node.left, d + 1))
        if node.right:
            stack.append((node.right, d + 1))
    return best

def width_slots(root):
    widest, q = 0, deque([root])
    while q:
        widest = max(widest, len(q))
        for _ in range(len(q)):
            node = q.popleft()
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return widest

big = build(0, 1022)
line = chain(1023)
print("balanced", depth_slots(big), width_slots(big))
print("chain", depth_slots(line), width_slots(line))
```

```
balanced 10 512
chain 1 1
```

Same node count in both rows. On the balanced tree depth first holds 10 slots and level order holds 512. On the chain both hold 1, because a chain is one node wide, and the cost that bites on a chain is the recursion depth from the last lesson, not the number of slots.

> Neither walk is the cheap one. Depth first follows the height, level order follows the width, and on a chain the recursion depth is what breaks you.

Build a tree of 1,000 nodes that is a single zigzag, alternating left and right children, and predict both slot counts before you measure them.
