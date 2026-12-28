title: Group the topics that share letters
slug: group-topics-that-share-letters
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Margin's search box has to survive a reader who types the letters of a topic in the wrong order. Two words made of the same letters are one entry in the index, so the program reads a list of topics and prints them in families, one family per line, words separated by single spaces. Families come out in the order they first appear, and words inside a family keep their input order.

One worked example. This input:

```
6
eat
tea
tan
ate
nat
bat
```

prints this:

```
eat tea ate
tan nat
bat
```

The mistake to avoid is using the word itself as the key. The key has to be identical for every member of a family, so sort the letters first, and use the sorted string as the key that all the members share.

```problem
slug: group-topics-that-share-letters
title: Group the topics that share letters
difficulty: easy
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics, between 1 and 10. Then n lines follow, one topic per line, each made of between 1 and 6 lowercase letters with no spaces.

Print one line per family, in the order the families first appear in the input. Inside a line, print the topics of that family in the order they appeared in the input, separated by single spaces. Two topics belong to the same family when they contain the same letters.
```

```solution python
import sys

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    n = int(lines[0])
    groups = {}
    for i in range(1, n + 1):
        w = lines[i]
        groups.setdefault("".join(sorted(w)), []).append(w)
    print("\n".join(" ".join(g) for g in groups.values()))

main()
```

```test sample
6
eat
tea
tan
ate
nat
bat
--- expected
eat tea ate
tan nat
bat
```

```test sample
1
eat
--- expected
eat
```

```test sample
3
a
a
a
--- expected
a a a
```

```test hidden
3
ab
ba
abc
--- expected
ab ba
abc
```

```test hidden
3
d
a
d
--- expected
d d
a
```

```test hidden
4
listen
silent
enlist
inlets
--- expected
listen silent enlist inlets
```

```test hidden
3
go
go
og
--- expected
go go og
```

```test hidden
2
ab
ba
--- expected
ab ba
```

```test hidden
10
abc
bca
cab
xyz
zyx
mn
mn
nm
q
q
--- expected
abc bca cab
xyz zyx
mn mn nm
q q
```

```hint
Two words are in the same family when the same letters appear in them the same number of times. What single value would be identical for both?
```

```hint
Sorting the letters of a word gives that value, and it is cheap for words this short.
```

```hint
A dictionary whose values are lists keeps the families in the order they first appear, and appends keep the words inside a family in input order.
```
