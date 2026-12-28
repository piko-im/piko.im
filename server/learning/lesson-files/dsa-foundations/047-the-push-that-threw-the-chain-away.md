title: The push that threw the chain away
slug: the-push-that-threw-the-chain-away
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

The node stack has one line worth checking twice. Here is a chain built with the link left out.

```python
class Node:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node

head = None
for x in [3, 1, 4]:
    head = Node(x)
print(head.value)
print(head.next.value)
```

The first print gives 4, which looks like success. The second fails, because head.next is None: every push threw the chain away, so the stack only ever held one item.

```text
  File "broken.py", line 10, in <module>
    print(head.next.value)
AttributeError: 'NoneType' object has no attribute 'value'
```

A stack that holds one item passes your first test, which is how this bug survives a demo and a submission. It also survives a code read, because the line looks like an ordinary push. The fix is one argument: head = Node(x, head), because the old head has to be carried into the new node before the new node becomes the head.

Three questions follow.

```quiz
? Why does the second print fail?
- The value 4 was never stored in the node
+ head.next is None, because every push replaced the head instead of linking to it
- The loop ran one time too many
- Node needs a value argument
! Each push made a fresh node and pointed head at it, so the node that held 3 was dropped and the last node has no next.
? Which change fixes the chain?
+ head = Node(x, head)
- head.next = Node(x)
- Keep the values in a list instead of nodes
- Print head.value twice
! Passing the old head as the new node's next keeps the chain, and then the new node becomes the head.
? The broken stack returned 4 on the first operation. What does that tell you about the test?
- One operation is enough to test a stack
- Pushes never fail
+ The test has to run two operations before the broken link shows
- The order of the pushes does not matter
! The first pop reads the one node that survived, and only the second operation reaches the missing next.
```
