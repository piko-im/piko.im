title: Compress the runs
slug: compress-the-runs
kind: code
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

Margin stores a long streak history as one letter per day, and the reader wants it compressed to its runs so a year of streaks fits on a line. Two loops do this job, and only one of them moves the outer index by one. Find the end of a run of equal characters, write the character and how many times it repeats, then jump to the end of that run and start again.
Read one line of lowercase letters, which may be empty. Print the run-length encoding: each run as its character followed by its count, in order. An empty line prints an empty line.
For aaabbc the answer is a3b2c1.
```python
# input:  aaabbc
# output: a3b2c1
```
The mistake to avoid is advancing the outer index by one instead of jumping to j, the end of the run. That recounts every run once per character in it, which turns linear work into quadratic work on a string like a thousand a's in a row.
A run of one character is written with a count of 1, so a alone becomes a1 and not a.

```problem
slug: compress-the-runs
title: Compress the runs
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin stores a streak history as one letter per day. Compress it by replacing every run of equal characters with the character followed by the length of the run, in order. Input: one line holding the letters, possibly empty, up to 300 characters. Output: one line holding the compressed string. An empty input prints an empty line. Example: Input: aaabbc Output: a3b2c1 aaabbc holds a run of three a, a run of two b and a run of one c.
```

```solution python
import sys
s = sys.stdin.readline().strip()
parts = []
i = 0
while i < len(s):
    j = i
    while j < len(s) and s[j] == s[i]:
        j += 1
    parts.append(s[i] + str(j - i))
    i = j
print("".join(parts))
```

```test sample
aaabbc
--- expected
a3b2c1
```

```test sample
a
--- expected
a1
```

```test sample
ababab
--- expected
a1b1a1b1a1b1
```

```test hidden

--- expected

```

```test hidden
aaaa
--- expected
a4
```

```test hidden
abc
--- expected
a1b1c1
```

```test hidden
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
--- expected
a300
```

```hint
Find the end of the current run before writing anything.
```

```hint
Write the character and the length of that run, then set the outer index to the end you found.
```

```hint
A run of one character still gets a count, so a becomes a1.
```
