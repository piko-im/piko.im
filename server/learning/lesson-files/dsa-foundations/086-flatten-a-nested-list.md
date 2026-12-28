title: Flatten a nested list
slug: flatten-a-nested-list
kind: code
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Margin's day view needs one flat list of topics, and the plan keeps them nested: subjects, units, topics. Flatten it.

Read the first line as a Python list literal. Print every number in it, in order, separated by single spaces, at any depth.

For this input:

```text
[1, [2, [3, 4]], 5]
```

print 1 2 3 4 5.

Use extend rather than plus. Extend grows the list you already have, and plus builds a new one every time: at a thousand items that is 1,000 copies against 500,500.

The mistake to avoid is returning the inner result without extending it, which leaves lists inside the output and prints brackets.

The parse and the print are given.

```python
import ast

data = ast.literal_eval(input())
# write flatten here
print(" ".join(str(x) for x in flatten(data)))
```

```problem
slug: flatten-a-nested-list
title: Flatten a nested list
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is one line holding a Python list literal, for example [1, [2, [3, 4]], 5]. Every number inside it is an integer between -1000000 and 1000000, and lists nest at most 10 deep. Print every number in the order it appears, separated by single spaces. If the list is empty, print nothing.
```

```solution python
import ast
import sys

def flatten(items):
    out = []
    for x in items:
        if isinstance(x, list):
            out.extend(flatten(x))
        else:
            out.append(x)
    return out

data = ast.literal_eval(sys.stdin.readline())
print(" ".join(str(x) for x in flatten(data)))
```

```test sample
[1, [2, [3, 4]], 5]
--- expected
1 2 3 4 5
```

```test sample
[7]
--- expected
7
```

```test sample
[[1], [2], [3]]
--- expected
1 2 3
```

```test hidden
[]
--- expected

```

```test hidden
[[[7]]]
--- expected
7
```

```test hidden
[1, [2, [3, [4, [5]]]]]
--- expected
1 2 3 4 5
```

```test hidden
[[[[[[[[[[1]]]]]]]]]]
--- expected
1
```

```test hidden
[-1000000, 1000000]
--- expected
-1000000 1000000
```

```hint
What does an inner list give back that a number does not?
```

```hint
Collect what the inner call returns, then add all of it to what you have.
```

```hint
Extend adds every item; plus builds a new list each time and costs the length of the result.
```
