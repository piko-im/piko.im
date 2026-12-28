title: Merge the week's day lists
slug: merge-the-weeks-day-lists
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Margin's week view is one list built from the day lists, each of which is already in order. The program reads k, then k lines, and each line starts with how many values it holds and continues with those values in order. Print all of them merged into one line in order, separated by single spaces.

One worked example. This input:

```
3
3 1 4 5
3 1 3 4
2 2 6
```

prints this:

```
1 1 2 3 4 4 5 6
```

The mistake to avoid is putting the list itself into the heap instead of its index. Two lists that start with the same value make the heap compare the lists, and Python raises TypeError because a list has no order. The other mistake is popping a value and not knowing which list it came from, which leaves you unable to push that list's next value.

```problem
slug: merge-the-week-day-lists
title: Merge the week's day lists
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds k, the number of lists, between 1 and 4. Then k lines follow, one per list. Each of those lines starts with m, the number of values in that list, between 0 and 5, followed by m integers in ascending order, each between 0 and 1000000000.

Print every value from all the lists in ascending order on one line, separated by single spaces. Print an empty line when there are no values at all.
```

```solution python
import sys
import heapq

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    k = int(data[0])
    i = 1
    lists = []
    for _ in range(k):
        m = int(data[i])
        i += 1
        lists.append([int(x) for x in data[i:i + m]])
        i += m
    h = [(lst[0], j, 0) for j, lst in enumerate(lists) if lst]
    heapq.heapify(h)
    out = []
    while h:
        val, j, pos = heapq.heappop(h)
        out.append(val)
        if pos + 1 < len(lists[j]):
            heapq.heappush(h, (lists[j][pos + 1], j, pos + 1))
    print(" ".join(str(x) for x in out))

main()
```

```test sample
3
3 1 4 5
3 1 3 4
2 2 6
--- expected
1 1 2 3 4 4 5 6
```

```test sample
1
3 2 2 2
--- expected
2 2 2
```

```test sample
2
0
3 1 2 3
--- expected
1 2 3
```

```test hidden
2
1 0
1 1000000000
--- expected
0 1000000000
```

```test hidden
3
0
0
0
--- expected

```

```test hidden
4
2 1 2
2 3 4
2 5 6
2 7 8
--- expected
1 2 3 4 5 6 7 8
```

```test hidden
2
5 1 2 3 4 5
5 1 2 3 4 5
--- expected
1 1 2 2 3 3 4 4 5 5
```

```test hidden
1
1 7
--- expected
7
```

```test hidden
3
2 1 1
2 1 1
2 1 1
--- expected
1 1 1 1 1 1
```

```test hidden
4
5 1 6 11 16 21
5 2 7 12 17 22
5 3 8 13 18 23
5 4 9 14 19 24
--- expected
1 2 3 4 6 7 8 9 11 12 13 14 16 17 18 19 21 22 23 24
```

```hint
Put the first value of every list into a heap and pop the smallest. That much is easy. What goes into the heap to replace it?
```

```hint
The heap has to tell you which list the value came from, so the value alone is not enough.
```

```hint
Make each heap item a tuple of the value, the index of its list, and its position in that list. The index is not there for ties, it is there so you can find the next value.
```
