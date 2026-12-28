title: The same stack, built from nodes
slug: the-same-stack-built-from-nodes
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

Margin's undo stack can be a chain of nodes instead of a list. The program reads one command per line, push with a session id or pop, and after every command it prints the chain from the head, joined with the arrow, or the word empty.

```python
class Node:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node

head = Node(3)
head = Node(1, head)
print(head.value, head.next.value)   # 1 3
```

A push builds a new node whose next is the old head, and the new node becomes the head. A pop moves the head to its next node. The head is the top, and walking next from it visits the items from newest to oldest.

The mistake to avoid: writing head = Node(x) without passing the old head in. Every push then throws the chain away, the stack holds one item, and the first pop still returns the right number, which is why this survives a quick test.

```problem
slug: the-same-stack-built-from-nodes
title: The same stack, built from nodes
difficulty: medium
topic: linked-lists
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin's undo stack is a chain of nodes, and the head of the chain is the top of the stack. The program reads one command per line, and there are at most 100 lines.

Each command is push X, where X is a session id between 1 and 1000000, or pop.

After every command, print the chain from the head, values joined by the three characters space, hyphen, greater-than, space, like this: 4 -> 1 -> 3. When the chain is empty, print empty.

A pop on an empty stack changes nothing and still prints the chain.

Example

Input:

push 3
push 1
push 4
pop

Output:

3
1 -> 3
4 -> 1 -> 3
1 -> 3
```

```solution python
import sys

class Node:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node

head = None
for line in sys.stdin.read().splitlines():
    parts = line.split()
    if not parts:
        continue
    if parts[0] == "push":
        head = Node(int(parts[1]), head)
    elif parts[0] == "pop":
        if head is not None:
            head = head.next
    chain = []
    node = head
    while node is not None:
        chain.append(str(node.value))
        node = node.next
    print(" -> ".join(chain) if chain else "empty")
```

```test sample
push 3
push 1
push 4
pop
--- expected
3
1 -> 3
4 -> 1 -> 3
1 -> 3
```

```test sample
pop
--- expected
empty
```

```test sample
push 7
--- expected
7
```

```test hidden

--- expected

```

```test hidden
push 5
push 5
--- expected
5
5 -> 5
```

```test hidden
push 1000000
push 1
pop
pop
pop
--- expected
1000000
1 -> 1000000
1000000
empty
empty
```

```test hidden
push 7
--- expected
7
```

```test hidden
push 9
push 8
push 7
pop
pop
pop
pop
--- expected
9
8 -> 9
7 -> 8 -> 9
8 -> 9
9
empty
empty
```

```test hidden
push 3
pop
push 6
pop
push 9
pop
push 12
pop
push 15
pop
push 18
pop
push 21
pop
push 24
pop
push 27
pop
push 30
pop
push 33
pop
push 36
pop
push 39
pop
push 42
pop
push 45
pop
push 48
pop
push 51
pop
push 54
pop
push 57
pop
push 60
pop
push 63
pop
push 66
pop
push 69
pop
push 72
pop
push 75
pop
push 78
pop
push 81
pop
push 84
pop
push 87
pop
push 90
pop
push 93
pop
push 96
pop
push 99
pop
push 102
pop
push 105
pop
push 108
pop
push 111
pop
push 114
pop
push 117
pop
push 120
pop
push 123
pop
push 126
pop
push 129
pop
push 132
pop
push 135
pop
push 138
pop
push 141
pop
push 144
pop
push 147
pop
push 150
pop
--- expected
3
empty
6
empty
9
empty
12
empty
15
empty
18
empty
21
empty
24
empty
27
empty
30
empty
33
empty
36
empty
39
empty
42
empty
45
empty
48
empty
51
empty
54
empty
57
empty
60
empty
63
empty
66
empty
69
empty
72
empty
75
empty
78
empty
81
empty
84
empty
87
empty
90
empty
93
empty
96
empty
99
empty
102
empty
105
empty
108
empty
111
empty
114
empty
117
empty
120
empty
123
empty
126
empty
129
empty
132
empty
135
empty
138
empty
141
empty
144
empty
147
empty
150
empty
```

```hint
A new node has to point at the node that used to be the head, and only then does it become the head.
```

```hint
Printing the chain is a walk from the head, one next at a time, until the walk reaches None.
```

```hint
Write the walk in a separate loop after each command, so a wrong link shows up in the printed chain instead of hiding until a pop.
```
