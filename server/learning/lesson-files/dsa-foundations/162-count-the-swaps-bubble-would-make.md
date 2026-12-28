title: Count the swaps a bubble sort would make
slug: count-the-swaps-bubble-would-make
kind: code
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

Margin wants to know how far out of order a week has become, and bubble sort's swap count is exactly that number. Bubble sort swaps two neighbours whenever they are out of order, so the count is the number of pairs that start out of order. Each pair like that is called an inversion. Counting them is a question about the list, not about bubble sort, and the answer is the same however you count.

The program reads two lines. The first holds one integer n. The second holds n integers separated by single spaces, and it is empty when n is 0. It prints one integer, the number of inversions in the list.

Worked example. The input

```
5
2 4 1 3 5
```

prints

```
3
```

The pairs out of order are 4 before 1, 4 before 3, and 2 before 1.

The mistake to avoid is counting one inversion each time an element is taken from the right half. When the right front wins, every element still sitting in the left half is out of order with it, so the number you add is the size of what is left, not 1. Counting pair by pair is also the slow way: on a million items it is five hundred billion comparisons, and no time limit waits for that.

```problem
slug: count-inversions
title: Count inversions
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is two lines. The first holds one integer n, between 0 and 1,000. The second holds n integers separated by single spaces, each between -1,000,000,000 and 1,000,000,000, and it is empty when n is 0.

An inversion is a pair of positions i < j with a[i] > a[j]. Print the number of inversions as a single integer. The answer can be larger than a 32-bit integer, so count in Python integers rather than in a fixed-width type.

Example:

Input


5
2 4 1 3 5


Output


3
```

```solution python
import sys

def sort_count(x):
    if len(x) <= 1:
        return x, 0
    mid = len(x) // 2
    left, cl = sort_count(x[:mid])
    right, cr = sort_count(x[mid:])
    out = []
    i = j = 0
    inv = cl + cr
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            out.append(left[i])
            i += 1
        else:
            out.append(right[j])
            j += 1
            inv += len(left) - i
    out.extend(left[i:])
    out.extend(right[j:])
    return out, inv

def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0].strip())
    a = [int(x) for x in data[1].split()] if len(data) > 1 else []
    print(sort_count(a)[1])

main()
```

```test sample
5
2 4 1 3 5
--- expected
3
```

```test sample
5
5 4 3 2 1
--- expected
10
```

```test sample
3
1 2 3
--- expected
0
```

```test hidden
0
--- expected
0
```

```test hidden
1
7
--- expected
0
```

```test hidden
4
2 2 1 1
--- expected
4
```

```test hidden
6
1 2 4 3 5 6
--- expected
1
```

```test hidden
4
-1 -3 2 -2
--- expected
3
```

```test hidden
3
1000000000 -1000000000 0
--- expected
2
```

```test hidden
1000
8 7 7 4 6 3 1 1 3 0 0 2 1 0 7 7 9 4 6 6 6 6 2 2 9 1 9 3 8 9 1 9 3 7 5 3 3 1 0 1 6 3 6 6 0 3 5 8 6 2 2 8 1 7 6 9 3 0 8 2 1 1 7 7 1 1 9 7 0 7 0 4 2 1 3 9 2 1 8 4 4 8 7 3 3 1 0 9 6 4 7 9 7 7 8 3 9 9 9 5 5 4 9 7 5 9 8 7 0 2 3 9 5 8 1 5 4 2 6 4 8 8 1 1 8 6 3 4 7 7 5 9 9 0 2 1 2 6 0 6 2 1 7 5 9 6 9 6 2 7 0 1 4 8 4 1 6 3 5 5 1 3 0 2 0 0 3 7 9 5 1 1 4 4 5 1 2 7 2 8 1 4 6 2 5 0 2 7 0 7 0 2 8 1 4 1 0 7 3 1 7 2 3 6 9 9 3 5 8 6 4 0 0 1 8 0 0 6 4 7 8 2 6 9 2 0 7 2 8 7 2 5 8 7 5 1 2 9 7 9 6 1 0 1 3 4 1 9 5 2 0 8 4 6 1 1 2 2 5 2 2 5 1 9 1 2 9 5 0 9 2 0 1 5 9 9 5 1 6 7 8 4 0 3 4 9 0 3 1 2 2 5 6 3 7 2 5 3 6 7 4 6 5 2 9 6 9 2 5 9 1 5 5 7 9 6 9 7 5 2 3 8 9 3 1 5 3 1 7 7 3 3 3 7 1 9 9 1 0 3 7 2 2 3 6 6 3 5 6 0 3 8 1 5 6 4 4 9 9 3 4 2 9 7 1 1 9 8 5 2 7 8 6 1 0 8 9 3 8 4 2 7 7 9 4 1 8 5 3 6 8 9 8 0 3 9 4 4 0 7 7 0 9 2 0 1 7 9 8 0 6 2 5 6 4 0 5 8 8 2 2 2 1 7 8 7 6 9 8 5 0 1 2 0 4 3 5 3 9 5 7 4 5 2 6 9 2 4 1 8 8 9 7 8 2 2 5 9 3 4 9 1 7 5 4 0 5 4 6 7 9 6 4 2 4 8 4 7 1 2 8 8 2 3 4 2 0 1 7 4 9 3 1 7 8 3 8 4 3 8 3 1 1 8 5 2 4 6 6 2 3 2 9 1 7 3 8 3 6 9 6 2 5 8 1 5 1 8 9 3 2 7 4 0 4 6 5 0 0 5 9 2 7 9 6 3 2 7 4 5 3 5 5 2 2 7 1 6 1 6 1 6 3 8 7 1 0 4 9 9 8 1 4 1 5 5 9 5 5 0 0 1 4 4 1 1 7 4 3 3 8 8 0 8 0 8 9 9 3 3 6 4 4 0 3 7 5 3 2 4 5 4 1 8 5 5 4 2 8 1 4 6 6 0 7 2 1 5 4 7 6 9 1 6 6 9 5 4 7 8 6 5 2 0 8 1 9 3 1 6 7 0 1 3 3 4 2 1 5 6 3 5 4 9 0 4 8 7 9 2 9 7 6 1 9 1 8 2 4 7 1 0 6 3 0 6 0 7 8 9 9 6 1 2 4 1 1 4 6 1 7 9 2 4 2 1 7 0 1 7 4 3 4 0 3 1 1 0 7 9 8 0 0 9 6 4 6 3 5 5 1 9 8 9 4 6 9 2 8 6 8 7 6 0 2 9 8 8 2 1 4 9 4 3 7 7 8 2 1 8 9 2 2 6 1 8 7 0 3 1 8 8 3 4 9 8 3 9 9 7 1 3 0 5 6 8 7 8 0 8 6 2 7 5 1 8 9 8 5 0 1 7 3 6 5 2 3 1 4 3 7 2 7 1 5 1 4 6 7 6 3 3 2 0 7 3 4 3 7 2 2 6 4 3 3 1 3 6 7 9 8 8 0 5 0 3 3 9 5 1 0 7 8 3 7 5 2 6 8 8 7 0 1 7 4 6 4 0 4 5 5 6 8 8 4 2 7 0 4 7 5 3 1 4 7 7 5 9 5 5 1 8 5 1 2 2 7 5 8 5 7 4 7 2 9 7 0 2 3 8 9 9 3 6 5 9 8 6 9 8 4 4 7 1 8 0 1 8 9 8 1 5 3 1 5 7 8 9 8 9 0 4 9 7 2 5 0 6 0 1 5 8 5 3 1 8 8 3 0 8 5 7 0 4 4 2 2 3 8 5 1 5 4 1 3 0 1 2 3 3 9 3 3 2 2 1 9 7 1 2 7 3 2 4 5 1 4 5 6 8
--- expected
221748
```

```hint
Sort the list and count at the same time, so the count rides along with work you were doing anyway.
```

```hint
When an element of the right half is chosen, everything left in the left half is bigger than it.
```

```hint
A recursive call returns both the sorted half and the count for that half, and the parent adds them.
```
