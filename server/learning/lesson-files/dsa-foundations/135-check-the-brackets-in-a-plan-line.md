title: Check the brackets in a plan line
slug: check-the-brackets-in-a-plan-line
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin checks the brackets in a plan line as the reader types it, and the check is a stack. The program reads how many lines there are, then one line per line, each holding brackets and nothing else. Print True for a line whose brackets close in the right order, otherwise False.

One worked example. This input:

```
2
([{}])
([)]
```

prints this:

```
True
False
```

The mistake to avoid is counting openings and closings. A counter answers True for ([)] because the totals match, and the totals are not the question. The other mistake is forgetting the last check: a line of nothing but opening brackets never hits a mismatch, and only the empty stack at the end tells you it is wrong.

```problem
slug: check-plan-brackets
title: Check the brackets in a plan line
difficulty: easy
topic: linked-lists
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of plan lines, between 1 and 9. Then n lines follow, one per line, each a string of up to 40 characters made only of the six bracket characters ( ) [ ] { }. A line may be empty.

For each line print True when every opening bracket is closed by the matching kind in the right order, otherwise print False.
```

```solution python
import sys

def balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0].strip())
    out = []
    for i in range(1, n + 1):
        out.append("True" if balanced(lines[i].strip()) else "False")
    print("\n".join(out))

main()
```

```test sample
2
([{}])
([)]
--- expected
True
False
```

```test sample
1
(
--- expected
False
```

```test sample
3
()
((
))
--- expected
True
False
False
```

```test hidden
1
--- expected
True
```

```test hidden
4
()[]{}
([)]
{[}]
((()))
--- expected
True
False
False
True
```

```test hidden
1
((((()))))
--- expected
True
```

```test hidden
1
([{}])()
--- expected
True
```

```test hidden
1
(()
--- expected
False
```

```test hidden
1
]
--- expected
False
```

```test hidden
9
()
([{}])
([)]
((()))
}{

[][]
{[]}
(()
--- expected
True
True
False
True
False
True
True
True
False
```

```hint
An opening bracket is a promise you have not kept yet. What do you need to remember about the promises, and in what order?
```

```hint
A closing bracket has to match the most recent unclosed opening bracket, which is the top of a stack.
```

```hint
Two failures to handle: a closing bracket that does not match, and an opening bracket that never gets one.
```
