title: A stack that knows its minimum
slug: a-stack-that-knows-its-minimum
kind: code
position: 11
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

Margin keeps the week's edits on a stack and shows the earliest session id among the edits still on it. The program reads one command per line: push with a session id, pop, or min. It prints one line for each pop and each min, and nothing for a push.

Here is the storage that survives a removal, on three fixed values.

```python
items = []
for x in [5, 3, 7]:
    items.append((x, min(x, items[-1][1]) if items else x))
print(items)         # [(5, 5), (3, 3), (7, 3)]
print(items[-1][1])  # 3
```

Each item carries the smallest value on the stack at the moment it was pushed, so the top pair always knows the minimum for the whole stack, and a pop restores the pair underneath.

The mistake to avoid: keeping one smallest variable and comparing against it on every push. After the smallest item is popped, that variable keeps a value that is no longer on the stack, and min reports a number that has left.

```problem
slug: a-stack-that-knows-its-minimum
title: A stack that knows its minimum
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin keeps the week's edits on a stack and shows the earliest session id among the edits still on the stack. The program reads one command per line, and there are at most 100 lines.

Each command is one of these:
- push X, where X is a session id between 1 and 1000000
- pop
- min

Print one line for each pop and each min, in the order the commands appear. pop prints the id it removes, or empty when the stack is empty. min prints the smallest id on the stack without removing anything, or empty when the stack is empty. A push prints nothing.

Example

Input:

push 5
push 3
min
pop
min

Output:

3
3
5
```

```solution python
import sys

stack = []
for line in sys.stdin.read().splitlines():
    parts = line.split()
    if not parts:
        continue
    if parts[0] == "push":
        x = int(parts[1])
        stack.append((x, min(x, stack[-1][1]) if stack else x))
    elif parts[0] == "pop":
        print(stack.pop()[0] if stack else "empty")
    elif parts[0] == "min":
        print(stack[-1][1] if stack else "empty")
```

```test sample
push 5
push 3
min
pop
min
--- expected
3
3
5
```

```test sample
min
pop
--- expected
empty
empty
```

```test sample
push 7
pop
min
--- expected
7
empty
```

```test hidden

--- expected

```

```test hidden
push 5
push 3
push 7
pop
pop
min
--- expected
7
3
5
```

```test hidden
push 1000000
push 1
min
pop
min
--- expected
1
1
1000000
```

```test hidden
push 4
push 4
min
pop
min
--- expected
4
4
4
```

```test hidden
push 6
push 2
push 2
min
pop
min
pop
min
--- expected
2
2
2
2
6
```

```test hidden
push 99
min
pop
min
push 98
min
pop
min
push 97
min
pop
min
push 96
min
pop
min
push 95
min
pop
min
push 94
min
pop
min
push 93
min
pop
min
push 92
min
pop
min
push 91
min
pop
min
push 90
min
pop
min
push 89
min
pop
min
push 88
min
pop
min
push 87
min
pop
min
push 86
min
pop
min
push 85
min
pop
min
push 84
min
pop
min
push 83
min
pop
min
push 82
min
pop
min
push 81
min
pop
min
push 80
min
pop
min
push 79
min
pop
min
push 78
min
pop
min
push 77
min
pop
min
push 76
min
pop
min
push 75
min
pop
min
--- expected
99
99
empty
98
98
empty
97
97
empty
96
96
empty
95
95
empty
94
94
empty
93
93
empty
92
92
empty
91
91
empty
90
90
empty
89
89
empty
88
88
empty
87
87
empty
86
86
empty
85
85
empty
84
84
empty
83
83
empty
82
82
empty
81
81
empty
80
80
empty
79
79
empty
78
78
empty
77
77
empty
76
76
empty
75
75
empty
```

```hint
The top of the stack has to be able to answer min on its own, without looking at anything below it.
```

```hint
Store two numbers per item: the value pushed, and the smallest value on the stack at that moment.
```

```hint
Test it with the smallest item popped and then ask for min again. That is the case a single variable fails.
```
