title: Splitting the week so no topic straddles two groups
slug: splitting-the-week-into-groups
kind: code
position: 24
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The week's sessions are listed in order, one letter per topic. The week view cuts them into groups, no topic may appear in two groups, and it wants as many groups as possible.

The input is one line of lowercase letters, up to a hundred of them, and it may be empty. It prints the size of each group in order, separated by single spaces, and an empty week prints an empty line.

A worked example. ababcbacadefegdehijhklij. The a, b and c sessions are tangled together, so the first group holds the first nine letters, then seven, then eight.

The mistake to avoid is cutting as soon as a letter repeats. A group can only end where no letter inside it appears again later, so record where each letter last appears and extend the end of the group to the furthest last appearance you have seen.

Your turn. Take abac and say where the first group ends and why before you run it.

```problem
slug: splitting-the-week-into-groups
title: Splitting the week so no topic straddles two groups
difficulty: easy
topic: greedy
time_limit_sec: 2
memory_mb: 256
```

```statement
The input is one line holding the topics of the week's sessions in order, one lowercase letter per session, with at most 100 letters. The line may be empty.

Print the sizes of the groups, separated by single spaces, such that no topic appears in two groups and the number of groups is as large as possible. For an empty week, print an empty line.
```

```solution python
import sys
s=sys.stdin.read().strip()
if not s:
    print("")
else:
    last={c:i for i,c in enumerate(s)}
    out=[]; start=0; end=0
    for i,c in enumerate(s):
        end=max(end,last[c])
        if i==end:
            out.append(str(end-start+1)); start=i+1
    print(" ".join(out))
```

```test sample
ababcbacadefegdehijhklij
--- expected
9 7 8
```

```test sample
aaaa
--- expected
4
```

```test sample

--- expected

```

```test hidden
abcdefghij
--- expected
1 1 1 1 1 1 1 1 1 1
```

```test hidden
abac
--- expected
3 1
```

```test hidden
zzzzzzzzzz
--- expected
10
```

```test hidden
abcabcabcabc
--- expected
12
```

```test hidden
abababababababababababababababababababababababababababababababababababababababababababababababababab
--- expected
100
```

```hint
Where is the earliest place a group could end, given the topics already inside it?
```

```hint
A group cannot end while any topic inside it still appears later in the week.
```

```hint
Record the last position of every letter, then walk the week extending the end to the furthest last position seen, and cut when you reach it.
```
