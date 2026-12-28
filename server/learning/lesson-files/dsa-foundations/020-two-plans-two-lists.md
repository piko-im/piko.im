title: Two plans, two lists
slug: two-plans-two-lists
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

This program reads two plans for Margin, this week and next week. Each plan is a count followed by that many session ids. It prints each plan as it grows, one line per id added, then one line with the final length of each plan.

```python
acc = []
for x in [10, 11]:
    acc.append(x)
    print(acc)
```

```text
[10]
[10, 11]
```

The mistake: building one accumulator and reusing it for the second plan. Then next week starts with this week's ids already in it, the second plan prints longer and longer lines, and the last line says the two plans are the same length when they are not.

The default argument is where this trap usually hides. A default list is built once, when the def line runs, and every call that leaves it out gets that same list. Build the list inside the call instead.

```problem
slug: two-plans-two-lists
title: Two plans, two lists
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input holds two plans.

The first line holds one integer n, the count of ids in the first plan, where 0 <= n <= 20. The second line holds those n ids separated by single spaces, each between -1000000000 and 1000000000.

The third line holds one integer m, the count of ids in the second plan, where 0 <= m <= 20. The fourth line holds those m ids.

Print the first plan as it grows: after each id is added, one line with every id in that plan so far, separated by single spaces. Then print the second plan the same way. Then print one line holding the final length of the first plan, a space, and the final length of the second plan.

When a plan holds no ids it prints no lines. When the whole input is empty, print nothing.

The second plan starts empty. If its first line holds 10, the two plans are sharing one list.
```

```solution python
import sys

def add(x, acc=None):
    if acc is None:
        acc = []
    acc.append(x)
    return acc

def build(ids):
    acc = None
    for x in ids:
        acc = add(x, acc)
        print(" ".join(str(v) for v in acc))
    return acc if acc is not None else []

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    i = 0
    n = int(data[i])
    i += 1
    ids_a = [int(t) for t in data[i:i + n]]
    i += n
    m = int(data[i])
    i += 1
    ids_b = [int(t) for t in data[i:i + m]]
    a = build(ids_a)
    b = build(ids_b)
    print(len(a), len(b))

main()
```

```test sample
2
10 11
2
20 21
--- expected
10
10 11
20
20 21
2 2
```

```test sample
0
2
20 21
--- expected
20
20 21
0 2
```

```test sample
0
0
--- expected
0 0
```

```test hidden

--- expected

```

```test hidden
1
7
1
7
--- expected
7
7
1 1
```

```test hidden
3
5 5 5
2
5 6
--- expected
5
5 5
5 5 5
5
5 6
3 2
```

```test hidden
2
1000000000 -1000000000
1
0
--- expected
1000000000
1000000000 -1000000000
0
2 1
```

```test hidden
20
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
20
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40
--- expected
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
1 2 3 4 5 6
1 2 3 4 5 6 7
1 2 3 4 5 6 7 8
1 2 3 4 5 6 7 8 9
1 2 3 4 5 6 7 8 9 10
1 2 3 4 5 6 7 8 9 10 11
1 2 3 4 5 6 7 8 9 10 11 12
1 2 3 4 5 6 7 8 9 10 11 12 13
1 2 3 4 5 6 7 8 9 10 11 12 13 14
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
21
21 22
21 22 23
21 22 23 24
21 22 23 24 25
21 22 23 24 25 26
21 22 23 24 25 26 27
21 22 23 24 25 26 27 28
21 22 23 24 25 26 27 28 29
21 22 23 24 25 26 27 28 29 30
21 22 23 24 25 26 27 28 29 30 31
21 22 23 24 25 26 27 28 29 30 31 32
21 22 23 24 25 26 27 28 29 30 31 32 33
21 22 23 24 25 26 27 28 29 30 31 32 33 34
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39
21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40
20 20
```

```hint
Where is the list for the second plan created, and could it be the same list the first plan used?
```

```hint
A default list on a function is built once and shared. Build the list inside the call instead.
```

```hint
Write one function that adds an id to an accumulator and returns it. Call it with nothing the first time and with the accumulator after that.
```
