title: The deepest level
slug: the-deepest-level
kind: code
position: 15
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Margin asks one question about a plan: how deep does the nesting go? A flat list of topics is depth 1, and a subject holding a unit holding a topic is 3.

Read the first line as a Python list literal. Print its nesting depth, where a list of numbers is 1 and a list holding lists is one more than its deepest child.

For this input:

```text
[1, [2, [3]]]
```

print 3.

For each item that is a list, ask the same question, keep the largest answer, and add one for this level. An empty list is depth 1, because it is still a level.

The mistake to avoid is returning zero for an empty list. That makes every list one level shallower than it really is.

The parse and the print are given.

```python
import ast

data = ast.literal_eval(input())
# write depth here
print(depth(data))
```

```problem
slug: the-deepest-level
title: The deepest level
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is one line holding a Python list literal, for example [1, [2, [3]]]. Every number inside it is an integer between -1000000 and 1000000, and lists nest at most 10 deep. Print the nesting depth of the list: a list with no lists inside it is depth 1, an empty list is depth 1, and a list holding lists is one more than its deepest child.
```

```solution python
import ast
import sys

def depth(items):
    best = 0
    for x in items:
        if isinstance(x, list):
            best = max(best, depth(x))
    return best + 1

data = ast.literal_eval(sys.stdin.readline())
print(depth(data))
```

```test sample
[1, [2, [3]]]
--- expected
3
```

```test sample
[1, 2]
--- expected
1
```

```test sample
[]
--- expected
1
```

```test hidden
[[1], [2]]
--- expected
2
```

```test hidden
[[[]]]
--- expected
3
```

```test hidden
[[[[[[[[[[1]]]]]]]]]]
--- expected
10
```

```test hidden
[-1000000]
--- expected
1
```

```test hidden
[[1, [2]], [[3]]]
--- expected
3
```

```hint
What should the answer be for a list that holds only numbers?
```

```hint
For each inner list, ask the same question and keep the largest answer you get.
```

```hint
An empty list still counts as one level, so the answer for it is 1 rather than 0.
```
