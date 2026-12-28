title: The smallest valid course order
slug: the-smallest-valid-course-order
kind: code
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Your program takes a list of prerequisites and prints the order the courses can be taken in, choosing the smallest possible course number at every step.

The first line holds n and m: how many courses, how many prerequisites. The next m lines each hold two numbers, a and b, meaning course a must be finished before course b. Courses are numbered 0 to n-1.

Print one line holding all n course numbers separated by single spaces, in the lexicographically smallest order that respects every prerequisite. If no such order exists, print no order.

Input:

```
4 4
0 1
0 2
1 3
2 3
```

Output:

```
0 1 2 3
```

The mistake to avoid is any order at all. A stack of ready courses produces a valid order, and valid is not what this problem asks for: the judge compares your line to one exact sequence, so the order has to be the smallest one, which means picking the smallest ready course every time instead of the most recent one.

The second mistake is deciding there is no order when the queue runs dry. Count how many courses you placed, and compare that with n. A graph can have a cycle in one corner and ordinary courses everywhere else, and the answer is still no order, because the question asks for an order of all of them.

```problem
slug: the-smallest-valid-course-order
title: The smallest valid course order
difficulty: medium
topic: graphs
time_limit_sec: 2
memory_mb: 256
```

```statement
You are given n courses numbered 0 to n-1 and a list of prerequisites. Each prerequisite says one course must be finished before another.

The first line of input holds two integers, n and m. The next m lines each hold two integers, a and b, meaning course a must come before course b. A prerequisite pair never names the same course twice, and the same pair may appear more than once.

Limits: 1 <= n <= 200, 0 <= m <= 500.

Print one line holding all n course numbers separated by single spaces, in the lexicographically smallest order that satisfies every prerequisite. If no order of all n courses exists, print no order.
```

```solution python
import sys
import heapq

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    m = int(data[1])
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    i = 2
    for _ in range(m):
        a = int(data[i])
        b = int(data[i + 1])
        i += 2
        adj[a].append(b)
        indeg[b] += 1
    ready = [u for u in range(n) if indeg[u] == 0]
    heapq.heapify(ready)
    order = []
    while ready:
        u = heapq.heappop(ready)
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(ready, v)
    if len(order) != n:
        print("no order")
    else:
        print(" ".join(str(x) for x in order))

main()
```

```test sample
4 4
0 1
0 2
1 3
2 3
--- expected
0 1 2 3
```

```test sample
1 0
--- expected
0
```

```test hidden
2 2
0 1
1 0
--- expected
no order
```

```test hidden
3 2
1 2
0 1
--- expected
0 1 2
```

```test hidden
4 3
0 2
1 2
2 3
--- expected
0 1 2 3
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
0 1 2 3 4 5 6 7 8 9 10 11
```

```test hidden
5 4
0 1
1 2
2 3
3 1
--- expected
no order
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
0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140 141 142 143 144 145 146 147 148 149 150 151 152 153 154 155 156 157 158 159 160 161 162 163 164 165 166 167 168 169 170 171 172 173 174 175 176 177 178 179 180 181 182 183 184 185 186 187 188 189 190 191 192 193 194 195 196 197 198 199
```

```test hidden
200 500
0 54
0 73
0 75
0 96
0 127
1 96
1 154
1 169
2 15
2 25
2 28
2 91
2 94
2 184
2 193
2 197
3 104
3 135
3 155
3 159
3 162
3 175
3 186
4 17
4 40
4 66
4 149
4 164
4 175
5 58
5 96
6 9
6 82
6 93
6 134
6 160
6 196
7 17
7 66
7 116
7 199
8 71
8 103
8 132
8 159
9 48
9 49
9 51
9 118
9 131
9 184
10 32
10 152
10 160
10 178
10 182
11 78
11 133
12 55
12 59
12 148
12 159
12 161
13 38
13 75
13 80
13 91
13 146
13 164
14 139
14 168
15 46
15 50
15 80
16 70
16 112
16 142
16 148
17 62
17 187
18 19
18 20
18 25
18 29
18 57
18 135
18 181
18 193
19 30
19 79
19 99
19 115
19 116
19 123
19 140
19 175
20 43
20 139
21 110
21 117
21 175
21 181
22 65
22 66
22 118
22 123
22 173
22 194
23 25
23 53
23 92
23 100
23 112
23 123
23 137
23 163
23 176
24 51
24 114
25 163
25 185
26 27
26 36
26 56
26 80
26 134
27 49
27 74
27 102
27 142
27 161
27 170
27 189
28 84
28 155
29 65
29 114
29 128
29 157
29 180
29 190
30 52
30 141
30 181
31 93
31 114
31 115
31 125
31 137
31 167
32 51
32 58
32 61
32 86
33 163
33 173
33 179
33 186
34 37
34 59
34 61
34 62
34 63
34 84
34 85
34 98
34 103
34 174
35 78
35 115
35 120
35 151
36 56
36 135
36 198
37 48
37 54
37 62
37 66
38 74
38 94
38 132
39 58
39 151
39 167
39 198
40 64
40 72
40 79
40 103
40 127
40 137
40 145
40 159
40 189
41 140
42 47
42 72
42 133
43 96
43 126
43 190
43 192
44 86
44 136
44 162
44 193
45 46
45 57
45 72
45 145
45 174
45 182
46 103
46 136
46 168
46 170
47 109
47 131
48 51
48 63
48 106
48 187
49 102
49 154
49 174
49 189
50 51
50 132
50 145
50 160
50 174
50 175
50 179
50 199
51 105
51 132
51 136
52 157
52 161
52 184
52 191
53 86
54 62
54 98
54 113
54 169
55 135
55 138
55 168
55 180
55 199
56 102
56 112
56 132
56 149
56 166
57 70
57 78
58 77
59 90
59 163
60 65
60 75
60 159
60 161
61 83
61 104
61 139
61 145
61 153
61 194
62 128
62 154
62 158
62 169
62 186
64 108
64 183
65 79
65 80
65 183
66 71
66 99
66 125
67 163
68 105
68 118
69 146
69 151
69 156
69 170
69 199
70 87
70 188
71 103
71 112
71 146
71 187
72 82
72 137
73 123
74 129
74 140
74 186
74 187
75 98
75 127
75 177
76 86
76 140
77 165
78 151
78 168
78 185
79 81
79 85
79 108
79 137
79 153
79 160
80 90
80 154
80 159
80 183
82 181
82 192
83 100
83 127
83 166
84 99
84 114
84 168
85 153
85 175
87 90
87 109
87 118
87 126
87 168
87 169
87 195
88 138
89 129
91 92
91 168
91 177
92 93
92 181
92 189
93 135
93 178
94 103
94 135
94 196
95 123
95 159
95 169
96 152
96 182
96 187
97 149
98 120
99 108
99 123
99 138
100 154
100 173
100 179
101 107
101 115
102 156
103 127
103 145
103 160
103 170
104 116
104 141
104 193
105 119
105 137
105 159
105 184
105 193
106 116
106 178
106 186
107 152
107 158
107 164
107 182
108 191
109 126
109 184
110 187
110 195
111 121
111 128
112 118
112 126
112 135
112 145
112 151
113 127
113 165
113 185
114 130
114 159
115 116
115 120
115 130
115 135
115 143
116 153
117 197
118 191
118 192
119 124
119 170
120 136
120 152
121 126
121 161
121 177
122 143
122 147
122 177
124 175
125 193
125 195
126 172
126 185
127 146
127 187
127 199
128 157
128 167
128 170
128 175
129 149
129 159
129 162
130 159
131 143
132 136
132 192
133 145
133 149
133 190
134 143
135 157
136 163
137 167
137 177
137 184
138 156
138 163
138 191
139 144
139 180
140 145
140 197
142 170
143 163
144 145
144 161
144 178
144 196
145 174
146 182
146 197
148 154
148 176
148 184
149 162
149 174
151 180
152 171
152 175
152 182
152 199
153 162
153 183
156 182
157 166
157 168
157 183
161 181
162 167
162 175
163 189
163 195
167 189
169 183
173 176
173 181
174 183
175 185
178 199
190 199
--- expected
0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140 141 142 143 144 145 146 147 148 149 150 151 152 153 154 155 156 157 158 159 160 161 162 163 164 165 166 167 168 169 170 171 172 173 174 175 176 177 178 179 180 181 182 183 184 185 186 187 188 189 190 191 192 193 194 195 196 197 198 199
```

```hint
A course is ready when every course that must come before it has been placed. Count the prerequisites of each course at the start.
```

```hint
When several courses are ready at once, you need the smallest of them, and a heap gives you that without scanning.
```

```hint
Keep a count of how many courses you placed. If it is smaller than n at the end, some courses were never ready, which means a cycle.
```
