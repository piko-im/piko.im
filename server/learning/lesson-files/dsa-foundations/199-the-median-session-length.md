title: The median session length, kept as you add
slug: the-median-session-length
kind: code
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Margin shows the median session length for the week, and the number has to stay right as sessions are added. The program reads n, then n session lengths in minutes. After each one, print the median of everything so far, on its own line, with exactly one decimal place.

One worked example. This input:

```
4
1 2 3 4
```

prints this:

```
1.0
1.5
2.0
2.5
```

The mistake to avoid is letting the two halves drift apart in size. They can differ by one, never by two, and the correction happens after every insert rather than at the end. The other mistake is forgetting that the lower half is stored negated, so the value you read out of it has to be flipped back before it goes anywhere near the answer.

```problem
slug: running-median-session-length
title: Running median of session lengths
difficulty: hard
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, between 1 and 20. The second line holds n integers separated by single spaces, each a session length in minutes between 0 and 1000000000.

After each value, print the median of the values seen so far on its own line, with exactly one decimal place. When the count so far is odd the median is the middle value. When it is even the median is the average of the two middle values.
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
    lower = []
    upper = []
    out = []
    for x in vals:
        heapq.heappush(lower, -x)
        heapq.heappush(upper, -heapq.heappop(lower))
        if len(upper) > len(lower):
            heapq.heappush(lower, -heapq.heappop(upper))
        if len(lower) > len(upper):
            m = -lower[0]
        else:
            m = (-lower[0] + upper[0]) / 2
        out.append(f"{m:.1f}")
    print("\n".join(out))

main()
```

```test sample
4
1 2 3 4
--- expected
1.0
1.5
2.0
2.5
```

```test sample
1
5
--- expected
5.0
```

```test sample
5
10 20 30 40 50
--- expected
10.0
15.0
20.0
25.0
30.0
```

```test hidden
3
3 3 3
--- expected
3.0
3.0
3.0
```

```test hidden
6
1 1 1 1 1 1
--- expected
1.0
1.0
1.0
1.0
1.0
1.0
```

```test hidden
2
1000000000 1000000000
--- expected
1000000000.0
1000000000.0
```

```test hidden
2
0 0
--- expected
0.0
0.0
```

```test hidden
5
5 4 3 2 1
--- expected
5.0
4.5
4.0
3.5
3.0
```

```test hidden
4
7 1 9 3
--- expected
7.0
4.0
7.0
5.0
```

```test hidden
20
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
--- expected
17.0
10.5
17.0
10.5
9.0
13.0
17.0
13.0
9.0
10.5
12.0
14.5
17.0
18.5
17.0
14.5
12.0
13.0
14.0
15.5
```

```hint
One heap cannot give you a median, because a median is a question about the middle of the order and a heap only pins down one end.
```

```hint
Split the values into a shorter half and a longer half. What does each half need to give you quickly?
```

```hint
Keep the shorter half in a max-heap so its largest value is on top, the longer half in a min-heap so its smallest is on top, and keep their sizes within one of each other.
```
