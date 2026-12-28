title: The next session that outranks this one
slug: the-next-session-that-outranks
kind: code
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin shows one number beside each session: the priority of the next session to its right that is strictly higher. The program reads how many sessions there are, then their priorities. Print one number per session on a single line, separated by single spaces, and print -1 for a session with nothing higher to its right.

One worked example. This input:

```
5
2 1 2 4 3
```

prints this:

```
4 2 4 -1 -1
```

The mistake to avoid is a stack of values instead of positions. You need to write the answer into the right box, and a value does not tell you where it came from. The other mistake is using >= instead of >: a session with the same priority is not higher than it, and the comparison decides whether equal values clear the stack.

```problem
slug: next-session-that-outranks
title: The next session that outranks this one
difficulty: medium
topic: linked-lists
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, between 1 and 9. The second line holds n priorities separated by single spaces, each between 0 and 1000000000.

For each session print the priority of the next session to its right that is strictly higher, on one line separated by single spaces. Print -1 where no such session exists.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(x) for x in data[1:1 + n]]
    out = [-1] * n
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        stack.append(i)
    print(" ".join(str(v) for v in out))

main()
```

```test sample
5
2 1 2 4 3
--- expected
4 2 4 -1 -1
```

```test sample
3
3 2 1
--- expected
-1 -1 -1
```

```test sample
4
1 2 3 4
--- expected
2 3 4 -1
```

```test hidden
1
5
--- expected
-1
```

```test hidden
4
5 5 5 5
--- expected
-1 -1 -1 -1
```

```test hidden
6
1 3 2 4 3 5
--- expected
3 4 4 5 5 -1
```

```test hidden
5
1000000000 0 999999999 0 1
--- expected
-1 999999999 -1 1 -1
```

```test hidden
2
0 0
--- expected
-1 -1
```

```test hidden
5
9 8 7 6 5
--- expected
-1 -1 -1 -1 -1
```

```test hidden
9
3 1 4 1 5 9 2 6 5
--- expected
4 4 5 5 9 -1 6 -1 -1
```

```hint
Walking left to right, a session cannot know its answer yet. What can it know about the sessions behind it?
```

```hint
Keep the positions whose answer is still unknown. When a new priority arrives, which of those positions does it answer?
```

```hint
Pop every waiting position whose priority is smaller than the new one, write the new priority into its box, then push the new position.
```
