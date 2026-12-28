title: Total a nested list
slug: total-a-nested-list
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Margin keeps topics in a tree: a subject holds units, a unit holds topics, and every topic carries a number of minutes. You want one number for the whole subject, and the tree's depth changes from week to week.

Read the first line as a Python list literal. A number in it is a topic's minutes, and a list inside it is a nested group. Print the total of every number at any depth.

For this input:

```text
[1, 2, [3, 4], [5, [6, 7]]]
```

print 28.

The parse and the print are given. Write the function between them.

```python
import ast

data = ast.literal_eval(input())
# write nested_sum here
print(nested_sum(data))
```

The mistake to avoid is unrolling one level by hand. It works on the example above and dies on the input after it.

```problem
slug: total-a-nested-list
title: Total a nested list
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is one line holding a Python list literal, for example [1, 2, [3, 4], [5, [6, 7]]]. Every number inside it is an integer between -1000000 and 1000000, and lists nest at most 10 deep. The line always holds a list. Print the total of every number at any depth.
```

```solution python
import ast
import sys

def nested_sum(items):
    total = 0
    for item in items:
        if isinstance(item, list):
            total += nested_sum(item)
        else:
            total += item
    return total

data = ast.literal_eval(sys.stdin.readline())
print(nested_sum(data))
```

```test sample
[1, 2, [3, 4], [5, [6, 7]]]
--- expected
28
```

```test sample
[[]]
--- expected
0
```

```test sample
[5]
--- expected
5
```

```test hidden
[]
--- expected
0
```

```test hidden
[[[]]]
--- expected
0
```

```test hidden
[[1, 2], [3, [4, [5]]]]
--- expected
15
```

```test hidden
[[[[[[[[[[1]]]]]]]]]]
--- expected
1
```

```test hidden
[-1000000]
--- expected
-1000000
```

```hint
What does a list inside the list need from you that a plain number does not?
```

```hint
An inner list is the same question on a smaller list, so ask it and add what comes back.
```

```hint
The bottom is a list with no lists inside it, and the loop already handles that.
```
