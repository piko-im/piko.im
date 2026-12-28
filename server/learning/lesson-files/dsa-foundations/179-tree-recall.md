title: Tree recall
slug: tree-recall
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: trees-and-traversal
unit_title: TREES AND TRAVERSAL
unit_position: 14
unit_level: beginner

Four questions on the walks and the numbers from the last four lessons. Everything you need is in this body.

The height of a tree counted in nodes is the number of nodes on the longest path down from the root, so a leaf has height 1 and a chain of seven nodes has height 7. A balanced tree of a thousand nodes has height about 10. Preorder visits a node before its children, inorder visits the left subtree, then the node, then the right one, and postorder visits both children first. Depth first holds memory proportional to the height, and level order holds memory proportional to the widest level.

```quiz
? Which walk gives you the values of a search tree in sorted order?
- Preorder
+ Inorder
- Postorder
- Level order
! Inorder visits the left subtree, then the node, then the right one, and in a search tree every left value is smaller and every right value is larger.
? A balanced tree holds 1,000 nodes. What is its height, counted in nodes?
- 1,000
- 500
- 100
+ 10
! Each level doubles the number of nodes, so ten levels hold up to 1,023 nodes and the height is 10.
? Which walk holds memory proportional to the widest level of the tree?
+ Level order
- Preorder
- Postorder
- Inorder
! Level order keeps a queue of the current row, so its peak size is the widest level rather than the deepest path.
? In what order does postorder visit a node and its two children?
- Node, then left, then right
- Left, then node, then right
+ Left, then right, then node
- Right, then node, then left
! Both children are finished before the node, which is why sizes, heights and deletes use it.
```
