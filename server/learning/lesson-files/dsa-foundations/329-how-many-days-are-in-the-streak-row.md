title: How many days are in the streak row
slug: how-many-days-are-in-the-streak-row
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: bit-manipulation
unit_title: BIT MANIPULATION
unit_position: 24
unit_level: beginner

We are building Margin, a study planner for one student's week. It keeps the streak row as a single integer: seven bits, one per weekday, Monday in the lowest bit, and a dot wherever you studied. Counting those dots by eye works for one week and stops working when the screen wants the total for a term.

The program reads one integer, the row, and prints how many days it holds.

```text
input
13

output
3
```

13 is 1101: Monday, Wednesday and Thursday.

The mistake to avoid is shifting the number right and testing the low bit each pass. It is correct, and it costs one pass per bit position, so seven for a week and thirty for a month, most of them on days you did not study. The clearing loop costs one pass per day you did study.

```problem
slug: how-many-days-are-in-the-streak-row
title: How many days are in the streak row
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin keeps the streak row as one integer. Bit 0 is Monday, bit 1 is Tuesday, and bit 6 is Sunday. A bit set to 1 means you studied that day.

Input. One integer from 0 to 127 on a single line.

Output. One line with the number of days studied, which is the number of bits set to 1.

Limits. The integer is between 0 and 127 inclusive. Time limit 2 seconds, memory limit 256 megabytes.

Example.


input
13

output
3
```

```solution python
import sys

n = int(sys.stdin.read().split()[0])
count = 0
while n:
    n &= n - 1
    count += 1
print(count)
```

```test sample
13
--- expected
3
```

```test sample
0
--- expected
0
```

```test sample
42
--- expected
3
```

```test hidden
1
--- expected
1
```

```test hidden
64
--- expected
1
```

```test hidden
85
--- expected
4
```

```test hidden
100
--- expected
3
```

```test hidden
126
--- expected
6
```

```test hidden
2
--- expected
1
```

```test hidden
127
--- expected
7
```

```hint
- The row is seven bits, and you want the ones, not the positions.
```

```hint
- Shifting and testing works. Ask what it costs on a row with two days in it.
```

```hint
- One expression turns off exactly one set bit each time it runs. Find the bit it turns off and the loop writes itself.
```
