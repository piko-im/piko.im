title: Undo the last edit
slug: undo-the-last-edit
kind: code
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

Margin keeps the edits to a week on a stack, so the last change is the first one undone. The program reads one command per line: push with a session id, pop, peek, or size. It prints one line for each command that asks for a value, and nothing for a push.

Here is the same idea without the command loop, on a list.

```python
undo = []
undo.append("type")
undo.append("bold")
print(undo.pop())   # bold
print(undo[-1])     # type
```

The top of the stack is the end of the list, and both ends have to agree.

The mistake to avoid: pushing with insert(0, x) and popping with pop(). One works at the front and the other at the end, so the undo returns the oldest edit instead of the newest, and the first test that pushes one item still passes.

```problem
slug: undo-the-last-edit
title: Undo the last edit
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin keeps the edits to a week on a stack. The program reads one command per line, and there are at most 100 lines.

Each command is one of these:
- push X, where X is a session id between 1 and 1000000
- pop
- peek
- size

Print one line for each pop, peek and size, in the order the commands appear. pop prints the id it removes, or empty when the stack is empty. peek prints the id on top without removing it, or empty when the stack is empty. size prints how many edits are on the stack. A push prints nothing.

Example

Input:

push 3
push 1
peek
pop
size

Output:

1
1
1
```

```solution python
import sys

stack = []
for line in sys.stdin.read().splitlines():
    parts = line.split()
    if not parts:
        continue
    if parts[0] == "push":
        stack.append(int(parts[1]))
    elif parts[0] == "pop":
        print(stack.pop() if stack else "empty")
    elif parts[0] == "peek":
        print(stack[-1] if stack else "empty")
    elif parts[0] == "size":
        print(len(stack))
```

```test sample
push 3
push 1
peek
pop
size
--- expected
1
1
1
```

```test sample
pop
peek
size
--- expected
empty
empty
0
```

```test sample
push 7
pop
pop
--- expected
7
empty
```

```test hidden

--- expected

```

```test hidden
size
--- expected
0
```

```test hidden
push 9
size
peek
pop
--- expected
1
9
9
```

```test hidden
push 1000000
push 8
push 7
pop
pop
peek
--- expected
7
8
1000000
```

```test hidden
push 5
push 5
pop
size
--- expected
5
1
```

```test hidden
push 13
pop
push 26
pop
push 39
pop
push 52
pop
push 65
pop
push 78
pop
push 91
pop
push 104
pop
push 117
pop
push 130
pop
push 143
pop
push 156
pop
push 169
pop
push 182
pop
push 195
pop
push 208
pop
push 221
pop
push 234
pop
push 247
pop
push 260
pop
push 999999
size
push 999998
size
push 999997
size
push 999996
size
push 999995
size
push 999994
size
push 999993
size
push 999992
size
push 999991
size
push 999990
size
push 999989
size
push 999988
size
push 999987
size
push 999986
size
push 999985
size
push 999984
size
push 999983
size
push 999982
size
push 999981
size
push 999980
size
push 1
peek
pop
size
push 2
peek
pop
size
push 3
peek
pop
size
push 4
peek
pop
size
push 5
peek
pop
size
--- expected
13
26
39
52
65
78
91
104
117
130
143
156
169
182
195
208
221
234
247
260
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
1
1
20
2
2
20
3
3
20
4
4
20
5
5
20
```

```hint
A list is already a stack if you use append and pop at the same end.
```

```hint
Read every line before you decide anything, and split the line into words so push can carry its number.
```

```hint
An empty stack is not an error here. It prints the word empty, and that is one line like any other.
```
