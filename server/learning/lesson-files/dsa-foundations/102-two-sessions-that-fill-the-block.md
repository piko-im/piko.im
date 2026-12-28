title: Two sessions that fill the block
slug: two-sessions-that-fill-the-block
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

Margin keeps the week's sessions sorted by length, and the planner needs to know whether two of them fill a free block exactly, so the reader can be told there is no gap left.
This program reads a count n and a target on the first line, then n session lengths in non-decreasing order on the second line. Print the two lengths that add to the target, smaller first, or none if no two of them do. If several pairs add up, print the pair with the smallest first value.
Six sessions of 1 3 4 6 8 11 with a block of 10 give 4 6.
```python
# input:  6 10
#         1 3 4 6 8 11
# output: 4 6
```
The mistake to avoid is running this walk on sessions that are not sorted, or forgetting that it only works because the list is sorted. The other mistake is moving both pointers on the same step, which skips candidates and answers a different question.

```problem
slug: two-sessions-that-fill-the-block
title: Two sessions that fill the block
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin keeps a week of sessions sorted by length, shortest first. A free block of study time needs to be filled exactly by two sessions. Input: the first line holds n and the target, both integers, with 1 <= n <= 300 and 1 <= target <= 2000. The second line holds n session lengths in non-decreasing order, each between 1 and 1000, separated by spaces. Output: the two lengths that add to the target on one line, the smaller first, separated by a space. If no two lengths add to the target, print none. If several pairs add up, print the pair with the smallest first value. Example: Input: 6 10 1 3 4 6 8 11 Output: 4 6
```

```solution python
import sys
first = sys.stdin.readline().split()
n, target = int(first[0]), int(first[1])
a = [int(x) for x in sys.stdin.readline().split()]
left, right = 0, n - 1
while left < right:
    s = a[left] + a[right]
    if s == target:
        print(a[left], a[right])
        break
    if s < target:
        left += 1
    else:
        right -= 1
else:
    print("none")
```

```test sample
6 10
1 3 4 6 8 11
--- expected
4 6
```

```test sample
6 100
1 3 4 6 8 11
--- expected
none
```

```test sample
2 5
2 3
--- expected
2 3
```

```test hidden
1 2
1
--- expected
none
```

```test hidden
2 4
2 2
--- expected
2 2
```

```test hidden
3 6
3 3 3
--- expected
3 3
```

```test hidden
300 2
1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1
--- expected
1 1
```

```hint
Start one index at each end and look at the sum of the two values.
```

```hint
If the sum is too small, the left value cannot pair with anything left, so move the left index up. If it is too large, move the right index down.
```

```hint
The loop ends when the indices meet, and if it gets there without a match the answer is none.
```
