title: The first character that appears once
slug: the-first-character-that-appears-once
kind: code
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

I am Pranjal. The first version of this function is what I write in a hurry, and it is wrong in a way that no small test catches. Every character has to be looked at once before you can say which one appears once, and the trap is looking at each of them more times than that.
Margin tags every session with one topic letter. Read one line of those letters, one per session, which may be empty, and print the first topic that appears exactly once, in the order it appears. If every character repeats, or the line is empty, print none.
For aabbcdd the answer is c, because a and b repeat, c appears once, and d repeats.
```python
# input:  aabbcdd
# output: c
```
The mistake to avoid is asking s.count(ch) once per character. That walks the whole string every time, so the work grows with the square of the length, and it passes every short test you write. Count every character once in a first pass, then walk the string again and stop at the first one whose count is exactly 1.
The empty line is the case that fails most submissions, because there is nothing to return and the loop never runs.

```problem
slug: the-first-character-that-appears-once
title: The first character that appears once
difficulty: easy
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin tags each session with one topic letter. A week is given as one line of those letters. Find the first topic, in reading order, that occurs exactly once in the week. Input: one line holding the letters, possibly empty, up to 300 characters. The line ends with a newline. Output: the character itself on one line, or the word none if every character that appears occurs at least twice, or if the line is empty. Example: Input: aabbcdd Output: c The characters a, b and d each occur twice and c occurs once.
```

```solution python
import sys
s = sys.stdin.readline().strip()
counts = [0] * 26
for ch in s:
    counts[ord(ch) - ord("a")] += 1
for ch in s:
    if counts[ord(ch) - ord("a")] == 1:
        print(ch)
        break
else:
    print("none")
```

```test sample
aabbcdd
--- expected
c
```

```test sample
abcabc
--- expected
none
```

```test sample
a
--- expected
a
```

```test hidden

--- expected
none
```

```test hidden
aabb
--- expected
none
```

```test hidden
abacaba
--- expected
c
```

```test hidden
zzzz
--- expected
none
```

```test hidden
abababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababab
--- expected
none
```

```hint
One pass to count every character, a second pass to pick the first one whose count is 1.
```

```hint
There are only 26 lowercase letters, so a list of 26 counters is enough and a dictionary is not needed.
```

```hint
Stop at the first character with a count of exactly 1, and print none only after the whole string has been checked.
```
