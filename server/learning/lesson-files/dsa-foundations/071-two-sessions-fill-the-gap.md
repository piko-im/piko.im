title: Two sessions that fill the gap
slug: two-sessions-fill-the-gap
kind: code
position: 15
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

Margin holds a week of study sessions, and each session has a length in minutes. One gap is left before the day ends, and you want to know whether two sessions can fill it exactly, so the planner can suggest them.

Read the first line as n and the gap in minutes, separated by a space. Read the second line as n session lengths separated by spaces. Print True if two sessions in different positions add up to the gap, and False otherwise.

For this input:

```text
4 9
2 7 11 15
```

print True, because the 2 and the 7 fill nine minutes.

Keep a set of the lengths you have already passed. For each length x, ask the set whether the gap minus x is in there, then add x. I counted three versions at a thousand sessions: every pair took 499,500 comparisons, this one took 1,000 steps, and a two-pointer scan over sorted lengths took 1,999.

The mistake to avoid is letting one session fill the gap twice. Ask before you add, so a single 4-minute session cannot answer for two.

```problem
slug: two-sessions-fill-the-gap
title: Two sessions that fill the gap
difficulty: medium
topic: hashing
time_limit_sec: 2
memory_mb: 256
```

```statement
The input has two lines. The first line holds n and the gap, separated by a single space. n is the number of sessions, between 0 and 200. The gap is between 0 and 2000000000. The second line holds n lengths in minutes, separated by single spaces, each between 1 and 1000000000. When n is 0 the second line is empty. Print True if two sessions in different positions have lengths that add up to the gap, otherwise print False.
```

```solution python
import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        print(False)
        return
    n = int(data[0])
    target = int(data[1])
    nums = [int(x) for x in data[2:2 + n]]
    seen = set()
    for x in nums:
        if target - x in seen:
            print(True)
            return
        seen.add(x)
    print(False)

main()
```

```test sample
4 9
2 7 11 15
--- expected
True
```

```test sample
3 8
1 2 3
--- expected
False
```

```test sample
2 4
2 2
--- expected
True
```

```test hidden
1 4
2
--- expected
False
```

```test hidden
5 0
-3 -2 0 2 3
--- expected
True
```

```test hidden
200 999
0 2 4 6 8 10 12 14 16 18 20 22 24 26 28 30 32 34 36 38 40 42 44 46 48 50 52 54 56 58 60 62 64 66 68 70 72 74 76 78 80 82 84 86 88 90 92 94 96 98 100 102 104 106 108 110 112 114 116 118 120 122 124 126 128 130 132 134 136 138 140 142 144 146 148 150 152 154 156 158 160 162 164 166 168 170 172 174 176 178 180 182 184 186 188 190 192 194 196 198 200 202 204 206 208 210 212 214 216 218 220 222 224 226 228 230 232 234 236 238 240 242 244 246 248 250 252 254 256 258 260 262 264 266 268 270 272 274 276 278 280 282 284 286 288 290 292 294 296 298 300 302 304 306 308 310 312 314 316 318 320 322 324 326 328 330 332 334 336 338 340 342 344 346 348 350 352 354 356 358 360 362 364 366 368 370 372 374 376 378 380 382 384 386 388 390 392 394 396 398
--- expected
False
```

```test hidden
2 -5
-2 -3
--- expected
True
```

```test hidden
3 2000000000
1000000000 1000000000 5
--- expected
True
```

```hint
For one length, what length would have to be behind you for the pair to work?
```

```hint
Keep the lengths you have passed in a set, and ask it one question per length.
```

```hint
Ask before you add, so the length in your hand cannot answer its own question.
```
