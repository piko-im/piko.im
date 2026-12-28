title: Merge the duplicate accounts
slug: merge-the-duplicate-accounts
kind: code
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Margin's reader signs in with more than one address, and the plan ends up holding several names for the same person. A pair of names means both belong to one person.

The first line holds m, the number of pairs. The next m lines each hold two names separated by a space, meaning the two belong to the same person. A name is a string of letters, digits, @ and dots, with no spaces.

Print one line per person. Each line holds that person's names in alphabetical order, separated by single spaces. Print the lines in alphabetical order of their first name.

Input:

```
5
a@work a@home
b@work b@home
a@home a@old
c@work c@home
b@home b@old
```

Output:

```
a@home a@old a@work
b@home b@old b@work
c@home c@work
```

The mistake to avoid is building the array before you know how many names there are. Number every name first, over both ends of every pair, then build the structure from that count.

The second mistake is printing a root. The root is an internal integer, and the reader wants the names in alphabetical order.

```problem
slug: merge-the-duplicate-accounts
title: Merge the duplicate accounts
difficulty: medium
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
You are given pairs of names that belong to the same person. Merge every pair and print the resulting people, one per line.

The first line of input holds one integer, m, the number of pairs. The next m lines each hold two names separated by a single space, meaning the two names belong to the same person. A name is a non-empty string of letters, digits, the @ sign and dots, with no spaces. The same pair may appear more than once.

Limits: 0 <= m <= 200.

Print one line per person. Each line holds that person's names in alphabetical order, separated by single spaces. Print the lines in alphabetical order of their first name.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    m = int(data[0])
    links = []
    i = 1
    for _ in range(m):
        links.append((data[i], data[i + 1]))
        i += 2
    ids = {}
    for x, y in links:
        for e in (x, y):
            if e not in ids:
                ids[e] = len(ids)
    n = len(ids)
    parent = list(range(n))
    size = [1] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for x, y in links:
        ra, rb = find(ids[x]), find(ids[y])
        if ra != rb:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]
    groups = {}
    for name, idx in ids.items():
        groups.setdefault(find(idx), []).append(name)
    out = sorted(" ".join(sorted(g)) for g in groups.values())
    print("\n".join(out))

main()
```

```test sample
5
a@work a@home
b@work b@home
a@home a@old
c@work c@home
b@home b@old
--- expected
a@home a@old a@work
b@home b@old b@work
c@home c@work
```

```test sample
1
x y
--- expected
x y
```

```test hidden
2
a b
c d
--- expected
a b
c d
```

```test hidden
3
z y
z y
z y
--- expected
y z
```

```test hidden
2
m n
n o
--- expected
m n o
```

```test hidden
4
a b
b c
c d
d a
--- expected
a b c d
```

```test hidden
6
a1 a2
a2 a3
b1 b2
b2 b3
c1 c2
c2 c3
--- expected
a1 a2 a3
b1 b2 b3
c1 c2 c3
```

```test hidden
200
u000 u001
u001 u002
u002 u003
u003 u004
u004 u005
u005 u006
u006 u007
u007 u008
u008 u009
u009 u010
u010 u011
u011 u012
u012 u013
u013 u014
u014 u015
u015 u016
u016 u017
u017 u018
u018 u019
u019 u020
u020 u021
u021 u022
u022 u023
u023 u024
u024 u025
u025 u026
u026 u027
u027 u028
u028 u029
u029 u030
u030 u031
u031 u032
u032 u033
u033 u034
u034 u035
u035 u036
u036 u037
u037 u038
u038 u039
u039 u040
u040 u041
u041 u042
u042 u043
u043 u044
u044 u045
u045 u046
u046 u047
u047 u048
u048 u049
u049 u050
u050 u051
u051 u052
u052 u053
u053 u054
u054 u055
u055 u056
u056 u057
u057 u058
u058 u059
u059 u060
u060 u061
u061 u062
u062 u063
u063 u064
u064 u065
u065 u066
u066 u067
u067 u068
u068 u069
u069 u070
u070 u071
u071 u072
u072 u073
u073 u074
u074 u075
u075 u076
u076 u077
u077 u078
u078 u079
u079 u080
u080 u081
u081 u082
u082 u083
u083 u084
u084 u085
u085 u086
u086 u087
u087 u088
u088 u089
u089 u090
u090 u091
u091 u092
u092 u093
u093 u094
u094 u095
u095 u096
u096 u097
u097 u098
u098 u099
u099 u100
u100 u101
u101 u102
u102 u103
u103 u104
u104 u105
u105 u106
u106 u107
u107 u108
u108 u109
u109 u110
u110 u111
u111 u112
u112 u113
u113 u114
u114 u115
u115 u116
u116 u117
u117 u118
u118 u119
u119 u120
u120 u121
u121 u122
u122 u123
u123 u124
u124 u125
u125 u126
u126 u127
u127 u128
u128 u129
u129 u130
u130 u131
u131 u132
u132 u133
u133 u134
u134 u135
u135 u136
u136 u137
u137 u138
u138 u139
u139 u140
u140 u141
u141 u142
u142 u143
u143 u144
u144 u145
u145 u146
u146 u147
u147 u148
u148 u149
u149 u150
u150 u151
u151 u152
u152 u153
u153 u154
u154 u155
u155 u156
u156 u157
u157 u158
u158 u159
u159 u160
u160 u161
u161 u162
u162 u163
u163 u164
u164 u165
u165 u166
u166 u167
u167 u168
u168 u169
u169 u170
u170 u171
u171 u172
u172 u173
u173 u174
u174 u175
u175 u176
u176 u177
u177 u178
u178 u179
u179 u180
u180 u181
u181 u182
u182 u183
u183 u184
u184 u185
u185 u186
u186 u187
u187 u188
u188 u189
u189 u190
u190 u191
u191 u192
u192 u193
u193 u194
u194 u195
u195 u196
u196 u197
u197 u198
u198 u199
u199 u200
--- expected
u000 u001 u002 u003 u004 u005 u006 u007 u008 u009 u010 u011 u012 u013 u014 u015 u016 u017 u018 u019 u020 u021 u022 u023 u024 u025 u026 u027 u028 u029 u030 u031 u032 u033 u034 u035 u036 u037 u038 u039 u040 u041 u042 u043 u044 u045 u046 u047 u048 u049 u050 u051 u052 u053 u054 u055 u056 u057 u058 u059 u060 u061 u062 u063 u064 u065 u066 u067 u068 u069 u070 u071 u072 u073 u074 u075 u076 u077 u078 u079 u080 u081 u082 u083 u084 u085 u086 u087 u088 u089 u090 u091 u092 u093 u094 u095 u096 u097 u098 u099 u100 u101 u102 u103 u104 u105 u106 u107 u108 u109 u110 u111 u112 u113 u114 u115 u116 u117 u118 u119 u120 u121 u122 u123 u124 u125 u126 u127 u128 u129 u130 u131 u132 u133 u134 u135 u136 u137 u138 u139 u140 u141 u142 u143 u144 u145 u146 u147 u148 u149 u150 u151 u152 u153 u154 u155 u156 u157 u158 u159 u160 u161 u162 u163 u164 u165 u166 u167 u168 u169 u170 u171 u172 u173 u174 u175 u176 u177 u178 u179 u180 u181 u182 u183 u184 u185 u186 u187 u188 u189 u190 u191 u192 u193 u194 u195 u196 u197 u198 u199 u200
```

```test hidden
0
--- expected

```

```hint
Give every name an integer in the order you first see it, then the structure is the array you already know.
```

```hint
Do the numbering pass over both ends of every pair before you build the array, or the array will be too short.
```

```hint
At the end, bucket the names by root and sort inside each bucket; the root itself is never printed.
```
