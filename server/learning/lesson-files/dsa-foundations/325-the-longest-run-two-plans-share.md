title: The longest run two plans share
slug: the-longest-run-two-plans-share
kind: code
position: 18
track: dsa-foundations
track_title: DSA Foundations
unit: dynamic-programming-recognising-one
unit_title: DYNAMIC PROGRAMMING: RECOGNISING ONE BEFORE YOU DERIVE ONE
unit_position: 23
unit_level: beginner

Two students plan the same chapter in different orders, and Margin wants the longest run of topics that appears in both plans, in the same order, though not side by side. Skipping a topic in either plan is allowed and going backwards in either is not.

The input is a count and that many lines of one topic number for the first plan, then a count and that many lines for the second. It prints the length of the longest run the two plans share.

A worked example. The first plan is 1, 4, 2, 3 and the second is 4, 1, 3, 2. The longest shared run is 1 and 3, or 4 and 2, so it prints 2.

The mistake to avoid is comparing the plans position by position. A shared run skips, so the answer for two prefixes is the better of dropping the last topic from either plan, plus one when the two last topics are the same number.

> Two positions, one in each plan, are the whole state, and how you reached them never matters.

```problem
slug: longest-shared-run
title: The longest run two plans share
difficulty: medium
topic: dp
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics in the first plan, with 0 <= n <= 60. Each of the next n lines holds one integer, a topic number between 1 and 1000. The next line holds m, the number of topics in the second plan, with 0 <= m <= 60. Each of the next m lines holds one integer in the same range.

Print the length of the longest run of topics that appears in both plans in the same order, where a run may skip topics in either plan but may not reorder them.

Example, input:


4
1
4
2
3
4
4
1
3
2


Output:


2
```

```solution python
import sys
d = sys.stdin.read().split()
if not d:
    print(0)
else:
    p = 0
    n = int(d[p]); p += 1
    a = [int(x) for x in d[p:p + n]]; p += n
    m = int(d[p]); p += 1
    b = [int(x) for x in d[p:p + m]]
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    print(dp[n][m])
```

```test sample
4
1
4
2
3
4
4
1
3
2
--- expected
2
```

```test sample
2
5
6
2
6
5
--- expected
1
```

```test sample
2
1
2
2
3
4
--- expected
0
```

```test hidden
0
0
--- expected
0
```

```test hidden
1
7
1
7
--- expected
1
```

```test hidden
3
5
5
5
2
5
5
--- expected
2
```

```test hidden
4
3
1
4
1
4
3
1
4
1
--- expected
4
```

```test hidden
2
1000
7
2
7
1000
--- expected
1
```

```test hidden
60
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
60
2
4
6
8
10
12
14
16
18
20
22
24
26
28
30
32
34
36
38
40
42
44
46
48
50
52
54
56
58
60
62
64
66
68
70
72
74
76
78
80
82
84
86
88
90
92
94
96
98
100
102
104
106
108
110
112
114
116
118
120
--- expected
30
```

```hint
Ask the question for the first i topics of one plan and the first j topics of the other, and call that answer one cell of a table.
```

```hint
When the last topic of both prefixes is the same number, that topic can end the run, so the cell is one more than the cell without either last topic.
```

```hint
When they differ, one of the two last topics is not in the run, so the cell is the better of dropping it from either side.
```
