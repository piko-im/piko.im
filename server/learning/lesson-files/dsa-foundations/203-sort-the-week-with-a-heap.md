title: Sort the week with a heap
slug: sort-the-week-with-a-heap
kind: code
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

Margin re-sorts the week whenever a session moves, and I want the sort built out of the heap rather than borrowed from the library. The program reads n and then n due times in minutes. Print them in ascending order on one line, separated by single spaces.

One worked example. This input:

```
5
5 1 9 2 8
```

prints this:

```
1 2 5 8 9
```

The mistake to avoid is sifting past the end of the heap. After the swap, the last box is sorted and must not be touched again, so the sift needs the shrinking size, not the length of the array. The other mistake is choosing the smaller child in a max-heap, which repairs the top of the heap and breaks the level below it.

```problem
slug: sort-the-week-with-a-heap
title: Sort the week with a heap
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, between 0 and 20. The second line holds n integers separated by single spaces, each a due time in minutes between 0 and 1000000000, and it is empty when n is 0.

Print the values in ascending order on one line, separated by single spaces, and print an empty line when there are no values. Build the sort out of a heap: a max-heap over the array, then swap the root to the end and sift down over the part that is left. Calling sorted() or list.sort() defeats the point of the exercise.
```

```solution python
import sys

def heapsort(values):
    a = list(values)
    n = len(a)

    def sift(i, size):
        while True:
            left, right = 2 * i + 1, 2 * i + 2
            big = i
            if left < size and a[left] > a[big]:
                big = left
            if right < size and a[right] > a[big]:
                big = right
            if big == i:
                return
            a[i], a[big] = a[big], a[i]
            i = big

    for i in range(n // 2 - 1, -1, -1):
        sift(i, n)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]
        sift(0, end)
    return a

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    vals = [int(x) for x in data[1:1 + n]]
    print(" ".join(str(x) for x in heapsort(vals)))

main()
```

```test sample
5
5 1 9 2 8
--- expected
1 2 5 8 9
```

```test sample
1
7
--- expected
7
```

```test sample
3
3 3 1
--- expected
1 3 3
```

```test hidden
0
--- expected

```

```test hidden
6
5 4 3 2 1
--- expected
1 2 3 4 5
```

```test hidden
5
1000000000 0 999999999 1 500000000
--- expected
0 1 500000000 999999999 1000000000
```

```test hidden
4
2 2 2 2
--- expected
2 2 2 2
```

```test hidden
5
1 2 3 4 5
--- expected
1 2 3 4 5
```

```test hidden
7
9 4 7 1 6 2 8
--- expected
1 2 4 6 7 8 9
```

```test hidden
20
17 4 29 1 9 23 35 2 7 12 20 26 31 40 5 8 11 14 18 22
--- expected
1 2 4 5 7 8 9 11 12 14 17 18 20 22 23 26 29 31 35 40
```

```hint
The build phase and the sort phase use the same sift. Write it once, and give it the size of the heap as a parameter.
```

```hint
Where does the biggest value go, and what has to stop happening to it afterwards?
```

```hint
After the swap, the heap is one smaller. Sift with that size, not with the length of the list.
```
