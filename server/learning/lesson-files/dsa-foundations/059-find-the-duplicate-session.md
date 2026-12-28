title: Find the duplicate session
slug: find-the-duplicate-session
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

Margin imports a week of sessions from a backup file, and the import has to stop when the same session id appears twice. Read the first line as n, the number of ids. Read the second line as n session ids separated by spaces. Print True if some id appears at least twice, and False if every id is different.

For this input:

```text
5
1 2 1 3 4
```

print True.

I want this done in one pass. Keep a set of the values you have already seen, and ask the set about each value before you add it. The set answers that question in one step, and a list cannot, which is the rest of this chapter.

The mistake to avoid is the one from the last lesson: comparing each value with the one after it, which finds a duplicate only when the copies sit next to each other. Handle n equal to 0 as well, where the second line is empty.

```problem
slug: find-the-duplicate-session
title: Find the duplicate session
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The input has two lines. The first line is n, the number of session ids, between 0 and 200. The second line holds n ids separated by single spaces, each between -1000000000 and 1000000000. When n is 0 the second line is empty. Print True if some session id appears at least twice, otherwise print False.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        print(False)
        return
    n = int(data[0])
    values = data[1:1 + n]
    seen = set()
    for v in values:
        if v in seen:
            print(True)
            return
        seen.add(v)
    print(False)

main()
```

```test sample
5
1 2 1 3 4
--- expected
True
```

```test sample
1
7
--- expected
False
```

```test sample
6
9 1 2 3 4 9
--- expected
True
```

```test hidden
0
--- expected
False
```

```test hidden
4
5 5 5 5
--- expected
True
```

```test hidden
2
-1 1
--- expected
False
```

```test hidden
3
1000000000 -1000000000 1000000000
--- expected
True
```

```test hidden
200
0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 103 104 105 106 107 108 109 110 111 112 113 114 115 116 117 118 119 120 121 122 123 124 125 126 127 128 129 130 131 132 133 134 135 136 137 138 139 140 141 142 143 144 145 146 147 148 149 150 151 152 153 154 155 156 157 158 159 160 161 162 163 164 165 166 167 168 169 170 171 172 173 174 175 176 177 178 179 180 181 182 183 184 185 186 187 188 189 190 191 192 193 194 195 196 197 198 199
--- expected
False
```

```hint
What do you need to remember about the values you have already passed?
```

```hint
A set answers "is this in here" without looking at every item it holds.
```

```hint
Ask the set about a value before you add it, so a value never matches itself.
```
