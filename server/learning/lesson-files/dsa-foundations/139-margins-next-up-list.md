title: Margin's next-up list
slug: margins-next-up-list
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin runs sessions in the order they were queued, and the queue is a deque. The program reads how many commands there are, then one command per line: either add followed by a session id, or next. For each next print the id that runs, or empty when nothing is waiting.

One worked example. This input:

```
5
add 1
add 2
next
add 3
next
```

prints this:

```
1
2
```

The mistake to avoid is a list with pop(0). It answers correctly and it moves every remaining item one slot left on every pop, so the cost grows with the square of the queue. The other mistake is asking a deque for the middle: q[500] on a deque walks 500 items, so a line that looks like an index hides a loop.

```problem
slug: next-up-list
title: The next-up list
difficulty: easy
topic: linked-lists
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of commands, between 1 and 9. Then n lines follow, one command per line: either "add x", where x is an integer between 0 and 1000000000, or "next".

For each next print the id that runs, which is the id that has been waiting longest, on its own line. Print empty when nothing is waiting.
```

```solution python
import sys
from collections import deque

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    n = int(lines[0])
    q = deque()
    out = []
    for i in range(1, n + 1):
        cmd = lines[i]
        if cmd.startswith("add "):
            q.append(cmd.split()[1])
        else:
            out.append(q.popleft() if q else "empty")
    print("\n".join(out))

main()
```

```test sample
5
add 1
add 2
next
add 3
next
--- expected
1
2
```

```test sample
2
next
next
--- expected
empty
empty
```

```test sample
3
add 9
next
next
--- expected
9
empty
```

```test hidden
4
add 5
next
add 6
next
--- expected
5
6
```

```test hidden
3
add 0
add 0
next
--- expected
0
```

```test hidden
6
add 1
add 2
add 3
next
next
next
--- expected
1
2
3
```

```test hidden
4
next
add 1000000000
next
next
--- expected
empty
1000000000
empty
```

```test hidden
2
add 7
next
--- expected
7
```

```test hidden
5
add 1
next
add 2
next
next
--- expected
1
2
empty
```

```test hidden
9
add 1
add 2
add 3
next
next
add 4
next
next
next
--- expected
1
2
3
4
empty
```

```hint
Two ends, two different jobs. Which end does an arrival use, and which end does a departure use?
```

```hint
The oldest id is the one that has been in the container longest, and it is at the opposite end from where new ids arrive.
```

```hint
The empty case needs a guard, because taking from an empty queue raises.
```
