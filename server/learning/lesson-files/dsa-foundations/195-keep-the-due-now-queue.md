title: Keep the due-now queue
slug: keep-the-due-now-queue
kind: code
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Margin needs its due-now queue, and I keep the week's sessions in it. The program reads how many sessions are waiting, then each session's minutes until due. After every push it prints the queue as it sits in memory, one line per push, values separated by single spaces. Then it pops everything and prints each value as it comes out, one per line.

One worked example. This input:

```
4
5 3 8 1
```

prints this:

```
5
3 5
3 5 8
1 3 8 5
1
3
5
8
```

The mistake to avoid is sorting the queue. It is not sorted and it should not be, so a line like 1 3 8 5 is correct and a line like 1 3 5 8 is not. The other mistake is comparing a new value with its children when it has just arrived at the end of the array. A value that has just been pushed has one relative, and that is its parent.

```problem
slug: the-due-now-queue
title: The due-now queue
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, between 1 and 12. The second line holds n integers separated by single spaces, each the number of minutes until that session is due, between 0 and 1000000000.

Push each value onto an empty min-heap in the order given, and after every push print the heap as it sits in memory on one line, values separated by single spaces. Then pop every value and print each one on its own line as it comes out.
```

```solution python
import sys
import heapq

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    vals = [int(x) for x in data[1:1 + n]]
    h = []
    out = []
    for v in vals:
        heapq.heappush(h, v)
        out.append(" ".join(str(x) for x in h))
    while h:
        out.append(str(heapq.heappop(h)))
    print("\n".join(out))

main()
```

```test sample
4
5 3 8 1
--- expected
5
3 5
3 5 8
1 3 8 5
1
3
5
8
```

```test sample
1
7
--- expected
7
7
```

```test sample
3
1 2 3
--- expected
1
1 2
1 2 3
1
2
3
```

```test hidden
3
3 3 3
--- expected
3
3 3
3 3 3
3
3
3
```

```test hidden
5
5 4 3 2 1
--- expected
5
4 5
3 5 4
2 3 4 5
1 2 4 5 3
1
2
3
4
5
```

```test hidden
2
1000000000 1000000000
--- expected
1000000000
1000000000 1000000000
1000000000
1000000000
```

```test hidden
1
0
--- expected
0
0
```

```test hidden
6
9 4 7 1 6 2
--- expected
9
4 9
4 9 7
1 4 7 9
1 4 7 9 6
1 4 2 9 6 7
1
2
4
6
7
9
```

```test hidden
12
17 4 29 1 9 23 35 2 7 12 20 26
--- expected
17
4 17
4 17 29
1 4 29 17
1 4 29 17 9
1 4 23 17 9 29
1 4 23 17 9 29 35
1 2 23 4 9 29 35 17
1 2 23 4 9 29 35 17 7
1 2 23 4 9 29 35 17 7 12
1 2 23 4 9 29 35 17 7 12 20
1 2 23 4 9 26 35 17 7 12 20 29
1
2
4
7
9
12
17
20
23
26
29
35
```

```hint
The new value goes at the end of the array, which keeps the shape complete. The question is what it does next.
```

```hint
A value that has just been pushed has one relative to satisfy, and it is the parent at (i-1)//2.
```

```hint
Walk it up while it is smaller than its parent, and stop the first time it is not.
```
