title: How many distinct topics
slug: how-many-distinct-topics
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Margin's plan picks up duplicates when the reader adds the same topic from two devices, and a pair says two entries are the same topic written twice.

The first line holds n and m: how many entries, how many pairs. The next m lines each hold two numbers, a and b, meaning entry a and entry b are the same topic. Entries are numbered 0 to n-1.

Print one number: how many distinct topics remain once every pair has been merged.

Input:

```
5 3
0 1
1 2
3 4
```

Output:

```
2
```

The mistake to avoid is counting the entries that appear in a pair. Entries nobody mentioned are still their own topic, so a plan of four entries with the pairs 0 1 and 1 2 leaves entry 3 alone and the answer is two, not one.

The second mistake is subtracting the number of pairs. Only a merge that joins two different groups reduces the count, and a pair whose ends are already together changes nothing.

```problem
slug: how-many-distinct-topics
title: How many distinct topics
difficulty: medium
topic: graphs
time_limit_sec: 2
memory_mb: 256
```

```statement
You are given n entries in a plan and m pairs saying that two entries are the same topic. Merge every pair, then report how many distinct topics remain.

The first line of input holds two integers, n and m. The next m lines each hold two integers, a and b, meaning entry a and entry b are the same topic. Entries are numbered 0 to n-1, a pair never names the same entry twice, and the same pair may appear more than once.

Limits: 1 <= n <= 200, 0 <= m <= 500.

Print one integer: the number of distinct topics after every pair has been merged. An entry that appears in no pair is a topic of its own.
```

```solution python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    if not data:
        return
    n = int(data[0])
    m = int(data[1])
    parent = list(range(n))
    size = [1] * n
    comp = n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    i = 2
    for _ in range(m):
        a = int(data[i])
        b = int(data[i + 1])
        i += 2
        ra, rb = find(a), find(b)
        if ra != rb:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]
            comp -= 1
    print(comp)

main()
```

```test sample
5 3
0 1
1 2
3 4
--- expected
2
```

```test sample
4 3
0 1
1 2
2 0
--- expected
2
```

```test hidden
1 0
--- expected
1
```

```test hidden
6 0
--- expected
6
```

```test hidden
12 11
0 1
1 2
2 3
3 4
4 5
5 6
6 7
7 8
8 9
9 10
10 11
--- expected
1
```

```test hidden
3 3
0 1
0 1
1 2
--- expected
1
```

```test hidden
4 2
0 1
0 1
--- expected
3
```

```test hidden
200 199
0 1
1 2
2 3
3 4
4 5
5 6
6 7
7 8
8 9
9 10
10 11
11 12
12 13
13 14
14 15
15 16
16 17
17 18
18 19
19 20
20 21
21 22
22 23
23 24
24 25
25 26
26 27
27 28
28 29
29 30
30 31
31 32
32 33
33 34
34 35
35 36
36 37
37 38
38 39
39 40
40 41
41 42
42 43
43 44
44 45
45 46
46 47
47 48
48 49
49 50
50 51
51 52
52 53
53 54
54 55
55 56
56 57
57 58
58 59
59 60
60 61
61 62
62 63
63 64
64 65
65 66
66 67
67 68
68 69
69 70
70 71
71 72
72 73
73 74
74 75
75 76
76 77
77 78
78 79
79 80
80 81
81 82
82 83
83 84
84 85
85 86
86 87
87 88
88 89
89 90
90 91
91 92
92 93
93 94
94 95
95 96
96 97
97 98
98 99
99 100
100 101
101 102
102 103
103 104
104 105
105 106
106 107
107 108
108 109
109 110
110 111
111 112
112 113
113 114
114 115
115 116
116 117
117 118
118 119
119 120
120 121
121 122
122 123
123 124
124 125
125 126
126 127
127 128
128 129
129 130
130 131
131 132
132 133
133 134
134 135
135 136
136 137
137 138
138 139
139 140
140 141
141 142
142 143
143 144
144 145
145 146
146 147
147 148
148 149
149 150
150 151
151 152
152 153
153 154
154 155
155 156
156 157
157 158
158 159
159 160
160 161
161 162
162 163
163 164
164 165
165 166
166 167
167 168
168 169
169 170
170 171
171 172
172 173
173 174
174 175
175 176
176 177
177 178
178 179
179 180
180 181
181 182
182 183
183 184
184 185
185 186
186 187
187 188
188 189
189 190
190 191
191 192
192 193
193 194
194 195
195 196
196 197
197 198
198 199
--- expected
1
```

```test hidden
200 500
0 6
0 44
0 69
0 72
0 109
0 113
0 117
0 134
0 143
1 7
1 9
1 25
1 32
1 36
1 37
1 64
1 76
1 81
1 116
1 133
1 140
2 31
2 42
2 75
2 78
2 82
2 91
2 100
2 132
3 59
3 66
3 86
3 116
4 14
4 70
4 73
5 8
5 32
5 34
5 44
5 71
5 85
5 106
5 118
5 122
6 33
6 98
7 45
7 96
7 110
7 149
8 15
8 30
8 34
8 82
8 149
9 25
9 48
9 62
9 80
10 44
10 68
10 85
10 108
10 112
10 127
11 37
11 128
11 129
11 138
12 18
12 29
12 72
12 92
12 112
12 114
12 119
12 138
13 41
13 89
13 91
13 104
13 126
14 36
14 40
14 45
14 51
14 85
14 117
14 124
15 32
15 41
15 49
15 56
15 92
15 107
15 119
15 121
15 124
15 143
16 30
16 42
16 94
17 36
17 38
17 40
17 55
17 92
17 108
18 37
18 45
18 69
18 90
18 95
18 113
18 134
18 148
19 61
20 36
20 41
20 44
20 58
20 60
20 115
20 118
20 126
20 145
21 24
21 34
21 46
21 54
21 80
21 117
21 123
22 61
22 84
22 147
23 35
23 51
23 73
23 98
24 33
24 120
24 127
25 55
25 80
25 102
25 109
25 110
25 124
26 45
26 65
26 125
26 126
26 135
26 138
26 139
26 143
27 45
27 46
27 121
27 147
28 44
28 45
28 106
28 114
28 133
29 72
29 83
29 99
29 101
29 126
30 43
30 53
30 69
30 77
30 102
30 107
30 139
31 54
31 100
32 65
32 85
32 86
32 88
32 131
33 55
33 56
33 69
33 72
33 117
33 135
33 148
34 111
34 112
34 144
35 54
35 104
36 43
36 64
36 118
37 68
37 77
37 86
37 94
37 98
37 108
37 124
37 145
38 46
38 74
38 114
38 123
38 141
39 50
39 100
39 104
39 118
39 146
40 50
40 61
40 86
40 110
40 113
40 120
41 53
41 54
41 98
41 132
41 147
42 54
42 61
42 80
42 81
42 142
43 68
43 95
43 110
44 65
44 79
44 129
44 133
44 137
44 140
45 47
45 50
45 68
45 93
45 116
45 139
46 51
46 52
46 76
46 101
46 125
46 131
46 132
47 60
47 61
47 147
48 66
49 55
50 54
50 73
50 99
50 107
50 143
51 72
51 76
52 54
52 90
52 131
54 57
54 69
54 80
54 84
54 89
54 99
54 108
54 110
54 143
55 65
55 138
56 61
56 69
56 73
56 90
56 93
56 121
57 59
57 66
57 77
57 82
57 107
58 70
58 78
58 82
58 103
58 104
58 106
58 122
58 133
58 146
59 76
59 125
59 142
60 82
60 120
61 90
61 99
61 103
61 127
62 65
62 90
63 67
63 90
63 102
63 127
64 74
64 102
64 126
65 66
65 75
65 100
65 130
66 74
66 94
66 132
66 139
67 75
67 135
67 148
68 85
68 94
68 105
68 130
68 134
68 149
69 86
69 106
69 109
69 115
69 135
70 88
70 100
70 113
70 144
70 148
71 84
71 110
71 124
71 128
71 135
73 117
74 123
74 147
75 81
75 94
75 102
75 110
75 117
76 108
76 131
77 114
77 118
77 141
77 142
78 82
78 115
78 130
79 96
79 100
79 110
79 128
79 140
80 93
80 94
80 115
80 125
80 133
81 134
82 87
82 92
82 115
83 84
83 133
84 85
84 87
84 97
84 133
84 146
85 108
85 138
86 88
86 100
86 113
86 115
86 118
86 119
87 96
87 117
88 111
89 99
89 102
89 114
89 120
89 124
89 131
89 141
90 100
90 146
91 138
93 96
93 112
93 132
93 143
93 144
94 97
94 103
94 107
94 117
95 109
95 143
96 101
96 102
96 133
96 140
97 99
97 111
97 130
98 108
98 111
98 128
98 143
99 116
99 121
99 132
99 137
99 149
100 139
100 148
101 109
101 122
102 142
102 145
103 120
104 120
104 134
105 118
105 140
107 121
107 125
107 141
108 114
108 140
109 113
109 139
109 140
110 129
110 134
111 134
111 141
111 146
112 141
112 145
113 129
113 146
114 142
115 119
115 122
115 143
116 119
116 138
117 120
117 130
117 131
117 145
118 128
118 141
119 133
119 142
120 121
121 129
121 145
121 146
122 147
123 127
124 138
125 130
125 145
126 140
126 143
127 144
128 129
129 132
129 135
130 133
130 139
134 147
136 147
--- expected
51
```

```hint
Start the count at n, because every entry is its own topic before any pair is read.
```

```hint
A pair only reduces the count when its two entries have different roots.
```

```hint
Entries that appear in no pair are already counted, so leave them alone.
```
