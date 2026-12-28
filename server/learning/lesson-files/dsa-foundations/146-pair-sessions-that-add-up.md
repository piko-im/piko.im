title: Two sessions that add up to the target
slug: pair-sessions-that-add-up
kind: code
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Margin pairs two sessions whose logged minutes add up to a target, which is how the week view proposes a second sitting when the first one was short. The program reads the number of sessions, the target, and the minutes of each session, then prints the two positions that add up to the target. Exactly one pair does.

One worked example. This input:

```
4
9
2 7 11 15
```

prints this:

```
0 1
```

The mistake to avoid is writing the current session into the notebook before checking for its partner. Store after you look, or a session can pair with itself, and the last hidden test is the input where that shows.

```problem
slug: pair-sessions
title: Pair sessions that add up to the target
difficulty: easy
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of sessions, between 2 and 20. The second line holds the target, between 2 and 100. The third line holds n integers separated by single spaces, the logged minutes of each session, each between 1 and 50. Exactly one pair of positions i < j has minutes[i] + minutes[j] equal to the target.

Print the two positions, i then j, separated by a single space.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    target = int(data[1])
    minutes = [int(x) for x in data[2:2 + n]]
    seen = {}
    for j, x in enumerate(minutes):
        need = target - x
        if need in seen:
            print(seen[need], j)
            return
        seen[x] = j

main()
```

```test sample
4
9
2 7 11 15
--- expected
0 1
```

```test sample
3
6
3 2 4
--- expected
1 2
```

```test sample
2
6
3 3
--- expected
0 1
```

```test hidden
5
10
1 2 3 4 6
--- expected
3 4
```

```test hidden
2
100
50 50
--- expected
0 1
```

```test hidden
3
50
10 20 30
--- expected
1 2
```

```test hidden
5
26
5 5 6 20 30
--- expected
2 3
```

```test hidden
3
2
5 1 1
--- expected
1 2
```

```test hidden
20
39
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
--- expected
18 19
```

```hint
For each session you need one number from the sessions before it: the partner that would complete the target. Which structure answers that in one lookup?
```

```hint
A dictionary from minutes to position turns the inner scan into a single test, so the whole pass is linear.
```

```hint
Check for the partner before you write the current session down, or a session can be paired with itself.
```
