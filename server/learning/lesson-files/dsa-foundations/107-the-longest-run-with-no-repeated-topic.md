title: The longest run with no repeated topic
slug: the-longest-run-with-no-repeated-topic
kind: code
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

Margin tags every session in a day with one topic letter, and the reader wants the longest stretch of that day that never repeats a topic, because a stretch that repeats one is a stretch where they were going in circles.
This program reads one line of lowercase letters, one letter per session, and prints the length of the longest run of consecutive sessions with no repeated topic.
abcabcbb gives 3, from the run abc.
```python
# input:  abcabcbb
# output: 3
```
The mistake to avoid is moving the left edge whenever a letter has been seen before, without checking whether the earlier copy is still inside the window. On abba that returns 3 where the answer is 2, and it passes every string you are likely to try first.
An empty line has no sessions and the answer is 0.

```problem
slug: the-longest-run-with-no-repeated-topic
title: The longest run with no repeated topic
difficulty: medium
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin tags each session with one topic, written as a lowercase letter. A run of sessions is clean when no topic repeats inside it. Input: one line of lowercase letters, up to 300 characters, one per session. The line may be empty. Output: one integer, the length of the longest clean run of consecutive sessions, and 0 when the line is empty. Example: Input: abcabcbb Output: 3
```

```solution python
import sys
s = sys.stdin.readline().strip()
last = {}
left = 0
best = 0
for right, ch in enumerate(s):
    if ch in last and last[ch] >= left:
        left = last[ch] + 1
    last[ch] = right
    if right - left + 1 > best:
        best = right - left + 1
print(best)
```

```test sample
abcabcbb
--- expected
3
```

```test sample
bbbbb
--- expected
1
```

```test sample
pwwkew
--- expected
3
```

```test hidden

--- expected
0
```

```test hidden
a
--- expected
1
```

```test hidden
aaaa
--- expected
1
```

```test hidden
abcdefghijklmnopqrstuvwxyz
--- expected
26
```

```test hidden
abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwxyzabcdefghij
--- expected
26
```

```hint
Remember where each topic was last seen, and keep a left edge for the current clean run.
```

```hint
A repeat only moves the left edge when the earlier copy is still inside the run.
```

```hint
Compare the run length with the best after every step, not only when a repeat arrives.
```
