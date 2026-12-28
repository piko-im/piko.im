title: Matching topics to the blocks you have
slug: matching-topics-to-blocks
kind: code
position: 21
track: dsa-foundations
track_title: DSA Foundations
unit: greedy
unit_title: GREEDY
unit_position: 22
unit_level: beginner

The week has topics that each need some minutes, and blocks of free time that each offer some. A topic takes one block, a block serves one topic, and the question is how many topics you can actually cover.

The plan reads a count of topics and a count of blocks, then the topic minutes, then the block minutes. It prints how many topics can be covered.

A worked example. Topics needing 1, 2 and 3, blocks of 1 and 1. The two blocks only serve the topic that needs 1, so it prints 1.

The mistake to avoid is spending the biggest block on the greediest topic. Give each block, smallest first, to the smallest topic it can still satisfy, and a block too small for the least demanding topic left is too small for all of them.

Your turn. Take needs 5, 5 and blocks 4, 6, 7 and say what the greedy does step by step before you run it.

```problem
slug: matching-topics-to-blocks
title: Matching topics to the blocks you have
difficulty: easy
topic: greedy
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n and m, the number of topics and the number of blocks, with 0 <= n <= 60 and 0 <= m <= 60. The second line holds n integers, the minutes each topic needs. The third line holds m integers, the minutes each block has. Each value is between 1 and 1000000.

Print the largest number of topics that can be covered, where a topic takes one block whose minutes are at least what the topic needs, and a block serves at most one topic.
```

```solution python
import sys
d=sys.stdin.read().split()
n=int(d[0]); m=int(d[1])
need=[int(x) for x in d[2:2+n]]
have=[int(x) for x in d[2+n:2+n+m]]
need.sort(); have.sort()
i=j=c=0
while i<len(need) and j<len(have):
    if have[j]>=need[i]: c+=1; i+=1; j+=1
    else: j+=1
print(c)
```

```test sample
3 2
1 2 3
1 1
--- expected
1
```

```test sample
2 3
5 5
4 6 7
--- expected
2
```

```test sample
0 0
--- expected
0
```

```test hidden
3 3
1000000 1000000 1000000
1000000 1000000 1000000
--- expected
3
```

```test hidden
4 2
10 20 30 40
15 35
--- expected
2
```

```test hidden
1 1
7 6
--- expected
0
```

```test hidden
2 2
1 1000000
1000000 1
--- expected
2
```

```test hidden
5 5
5 4 3 2 1
1 2 3 4 5
--- expected
5
```

```test hidden
60 60
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60
1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60
--- expected
60
```

```hint
Which topic should the smallest block go to, if it goes to any?
```

```hint
Sort both lists. A block too small for the smallest remaining topic is too small for every remaining topic.
```

```hint
Walk both sorted lists with one index each. Pair when the block is big enough, otherwise move the block forward.
```
