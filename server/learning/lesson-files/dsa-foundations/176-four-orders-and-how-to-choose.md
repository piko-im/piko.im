title: Four orders, and how to choose between them
slug: four-orders-and-how-to-choose
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: trees-and-traversal
unit_title: TREES AND TRAVERSAL
unit_position: 14
unit_level: beginner

I'm Pranjal. The same tree can be read in four orders, and which one you want depends on what you are computing, not on taste.

Preorder visits a node before its children, so it copies a tree or prints it. Inorder visits the left subtree, then the node, then the right one, and on a search tree that comes out sorted. Postorder visits both children first, which is what you need when a parent's answer depends on its children's answers. Level order walks the tree a row at a time and needs a queue instead of a call stack.

```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))

def walk(node, order):
    if node is None:
        return []
    if order == "pre":
        return [node.val] + walk(node.left, order) + walk(node.right, order)
    if order == "in":
        return walk(node.left, order) + [node.val] + walk(node.right, order)
    return walk(node.left, order) + walk(node.right, order) + [node.val]

print(walk(root, "pre"))
print(walk(root, "in"))
print(walk(root, "post"))
```

```
[4, 2, 1, 3, 6, 5, 7]
[1, 2, 3, 4, 5, 6, 7]
[1, 3, 2, 5, 7, 6, 4]
```

The middle line is sorted, and that is the reason the next chapter exists. The third line is the order a size, a height or a delete needs, because a node can only go after both of its children.

> Postorder is not preorder backwards. Reverse the first line and you get right, left, node, which is a different walk.

Write all three orders of a tree with root 1, a left child 2 and a right child 3, then run the code above with that tree and check your three lists.
