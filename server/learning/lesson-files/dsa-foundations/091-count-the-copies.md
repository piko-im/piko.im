title: Count the copies
slug: count-the-copies
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

Margin keeps the week's sessions in a list that starts with room for one session and doubles its block when it fills. The reader wants to know how much copying that costs over a week of appends, so those copies are what you are counting here, not the appends.
Read one integer, n, on its own line. It is the number of appends, and it can be anything from zero to a million. Print the total number of element copies the resizes made over those n appends.
For eight appends the answer is 7. The block grows before appends 1, 2 and 4, and copies 1, then 2, then 4 elements.
```python
# input:  8
# output: 7
```
The mistake to avoid is counting the wrong thing. Counting the appends gives 8, and counting the new capacity instead of the old one gives 15. The copy moves the elements that are already stored, so the number copied is the capacity you had before you doubled.
Two boundaries decide whether this passes: zero appends make no copies at all, and a million appends make fewer than two million copies in total.

```problem
slug: count-the-copies
title: Count the copies
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin keeps the week's sessions in a list that starts with room for one session and doubles its block whenever an append finds it full. Each time the block grows, every element already stored is copied into the new block, and that copy is the work this problem counts. Input: one integer n on its own line, 0 <= n <= 1000000, the number of appends. Output: one integer, the total number of element copies made by the resizes over those n appends. The first append finds room, so it copies nothing. The append that fills the block copies everything stored at that moment. Example: Input: 8 Output: 7 The block grows before appends 1, 2 and 4, copying 1, then 2, then 4 elements.
```

```solution python
import sys
n = int(sys.stdin.readline())
capacity = 1
copies = 0
for i in range(n):
    if i == capacity:
        copies += capacity
        capacity *= 2
print(copies)
```

```test sample
8
--- expected
7
```

```test sample
0
--- expected
0
```

```test sample
2
--- expected
1
```

```test hidden
1
--- expected
0
```

```test hidden
3
--- expected
3
```

```test hidden
16
--- expected
15
```

```test hidden
1000000
--- expected
1048575
```

```hint
Count copies, not appends.
```

```hint
The block is full when the number already stored equals the capacity.
```

```hint
Start at capacity 1, add the old capacity to the total when it is full, then double it.
```
