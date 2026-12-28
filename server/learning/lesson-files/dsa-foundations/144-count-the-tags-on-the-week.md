title: Count the tags on the week
slug: count-the-tags-on-the-week
kind: code
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Margin counts how many sessions carry each tag, and the count is a dictionary. The program reads how many tags there are, then one tag per line. Print every distinct tag once, with its count, in the order the tag first appeared, as the tag then a space then the count.

One worked example. This input:

```
5
focus
rest
focus
sprint
focus
```

prints this:

```
focus 3
rest 1
sprint 1
```

The mistake to avoid is expecting alphabetical order. A dictionary comes out in insertion order, so the line for sprint follows focus even though sprint sorts after it. The other mistake is using a set: it removes duplicates and throws away the counts, which are the whole point.

```problem
slug: count-week-tags
title: Count the tags on the week
difficulty: easy
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of tags, between 1 and 9. Then n lines follow, one tag per line, each made of lowercase letters and digits, between 1 and 20 characters long.

Print one line per distinct tag, in the order the tag first appeared: the tag, a single space, and how many times it occurred.
```

```solution python
import sys

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    n = int(lines[0])
    counts = {}
    for i in range(1, n + 1):
        tag = lines[i]
        counts[tag] = counts.get(tag, 0) + 1
    out = [f"{tag} {c}" for tag, c in counts.items()]
    print("\n".join(out))

main()
```

```test sample
5
focus
rest
focus
sprint
focus
--- expected
focus 3
rest 1
sprint 1
```

```test sample
1
focus
--- expected
focus 1
```

```test sample
3
a
b
c
--- expected
a 1
b 1
c 1
```

```test hidden
4
x
x
x
x
--- expected
x 4
```

```test hidden
6
a
b
a
b
a
b
--- expected
a 3
b 3
```

```test hidden
3
t1
t2
t1
--- expected
t1 2
t2 1
```

```test hidden
3
abcdefghijklmnopqrst
short
abcdefghijklmnopqrst
--- expected
abcdefghijklmnopqrst 2
short 1
```

```test hidden
2
x
y
--- expected
x 1
y 1
```

```test hidden
9
a
b
c
d
e
f
g
h
i
--- expected
a 1
b 1
c 1
d 1
e 1
f 1
g 1
h 1
i 1
```

```hint
You need two things per tag: whether you have seen it, and how many times. Which structure holds both?
```

```hint
The dictionary's get method takes a default, so the first sighting of a tag does not need a separate branch.
```

```hint
Printing the dictionary's items in order gives you the order the tags first appeared, with no sorting needed.
```
