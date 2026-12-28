title: Two words, one rearrangement
slug: two-words-one-rearrangement
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

Margin compares two weeks of topic tags to see whether they covered the same topics in any order. Two weeks are rearrangements of each other when they hold the same letters in the same counts. Sorting both and comparing is the short answer, and it costs n log n. Counting is what you write when someone asks for better than that.
Read two lines, each a word of lowercase letters with no spaces. Print True if the second word is a rearrangement of the first, and False if it is not.
For listen and silent the answer is True. For aab and abb it is False, and that pair is worth understanding: the words are the same length and hold the same letters between them, and the counts still disagree.
```python
# input:   listen
#          silent
# output:  True
```
The mistake to avoid is comparing lengths and stopping there, which passes every pair of equal-length words. Count the letters of the first word up, count the letters of the second word down, and return False the moment one count goes below zero.
Two empty lines count as rearrangements of each other.

```problem
slug: two-words-one-rearrangement
title: Two words, one rearrangement
difficulty: easy
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin compares two weeks of topic tags, one week per line. Decide whether the second week covered the same topics as the first in a different order, which means every letter occurs the same number of times in both. Input: two lines, each holding a string of lowercase letters with no spaces, each up to 300 characters. A line may be empty. Output: True if the second word is a rearrangement of the first, otherwise False. Example: Input: listen silent Output: True aab and abb do not match, because the first holds two a and the second holds two b.
```

```solution python
import sys
a = sys.stdin.readline().strip()
b = sys.stdin.readline().strip()
if len(a) != len(b):
    print(False)
else:
    counts = [0] * 26
    for ch in a:
        counts[ord(ch) - ord("a")] += 1
    for ch in b:
        counts[ord(ch) - ord("a")] -= 1
        if counts[ord(ch) - ord("a")] < 0:
            print(False)
            break
    else:
        print(True)
```

```test sample
listen
silent
--- expected
True
```

```test sample
listen
silence
--- expected
False
```

```test sample
aab
abb
--- expected
False
```

```test hidden

--- expected
True
```

```test hidden
a
a
--- expected
True
```

```test hidden
a
b
--- expected
False
```

```test hidden
abc
cba
--- expected
True
```

```test hidden
abababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababab
babababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababa
--- expected
True
```

```hint
Compare the lengths first, because words of different lengths cannot match.
```

```hint
Count the letters of the first word up and the letters of the second word down in one array of 26 counters.
```

```hint
A count below zero means the second word used a letter more times than the first word had it, and you can stop there.
```
