title: The k sessions that need attention first
slug: the-k-sessions-that-need-attention
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Margin shows the k sessions that need attention first, and I never hold more than k of them in memory. The program reads n and k on the first line, then n urgency scores. Print the k highest scores, highest first, on one line with single spaces.

One worked example. This input:

```
5 3
5 1 9 2 8
```

prints this:

```
9 8 5
```

The mistake to avoid is keeping the k largest in a heap that pops the largest. That heap throws away the biggest score it has seen, which is the one you wanted to keep, and you finish with the k smallest scores instead. To keep the k largest, the top of the heap has to be the weakest candidate you are still holding.

```problem
slug: k-sessions-needing-attention
title: The k highest urgency scores
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, and k, the number to keep, separated by a single space. n is between 1 and 20 and k is between 1 and n. The second line holds n integers separated by single spaces, each an urgency score between 0 and 1000000000.

Print the k highest scores, highest first, on one line with single spaces between them. Duplicate scores count separately.
```

```solution python
import sys
import heapq

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    k = int(data[1])
    vals = [int(x) for x in data[2:2 + n]]
    h = []
    for v in vals:
        heapq.heappush(h, v)
        if len(h) > k:
            heapq.heappop(h)
    print(" ".join(str(x) for x in sorted(h, reverse=True)))

main()
```

```test sample
5 3
5 1 9 2 8
--- expected
9 8 5
```

```test sample
3 1
4 4 4
--- expected
4
```

```test sample
4 4
3 1 2 5
--- expected
5 3 2 1
```

```test hidden
1 1
0
--- expected
0
```

```test hidden
6 3
7 7 7 1 2 3
--- expected
7 7 7
```

```test hidden
3 2
1000000000 999999999 0
--- expected
1000000000 999999999
```

```test hidden
5 2
1 2 3 4 5
--- expected
5 4
```

```test hidden
4 1
3 9 2 9
--- expected
9
```

```test hidden
6 6
5 4 3 2 1 0
--- expected
5 4 3 2 1 0
```

```test hidden
20 5
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
--- expected
40 35 31 29 26
```

```hint
A heap of size k is the right size. What should sit at the top of it so that the value you throw away is the one you can afford to lose?
```

```hint
You want to keep the biggest scores, so the heap has to give up its smallest member when it grows past k.
```

```hint
Sorting the whole list also works and it holds every score at once. The point of the heap is the k slots, not the order.
```
