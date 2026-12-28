title: Serve the oldest session first
slug: serve-the-oldest-session-first
kind: code
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

Margin's next-up list serves sessions in the order they were added, so the oldest one comes out first. The program reads one command per line: enqueue with a session id, dequeue, or size. It prints one line for each dequeue and each size, and nothing for an enqueue.

Here is the same idea with three fixed values instead of a command loop.

```python
from collections import deque
q = deque()
q.append("mon")
q.append("tue")
print(q.popleft())   # mon
print(len(q))        # 1
```

A deque takes from the front with popleft and adds at the back with append, and both cost one step.

The mistake to avoid: writing append with pop, which serves the newest session and turns the queue into a stack. The first test with a single session still passes, because there is only one end to take from.

```problem
slug: serve-the-oldest-session-first
title: Serve the oldest session first
difficulty: easy
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
Margin's next-up list serves sessions in the order they were added. The program reads one command per line, and there are at most 100 lines.

Each command is one of these:
- enqueue X, where X is a session id between 1 and 1000000
- dequeue
- size

Print one line for each dequeue and each size, in the order the commands appear. dequeue prints the id it removes, or empty when the list is empty. size prints how many sessions are waiting. An enqueue prints nothing.

Example

Input:

enqueue 3
enqueue 1
dequeue
size

Output:

3
1
```

```solution python
import sys
from collections import deque

q = deque()
for line in sys.stdin.read().splitlines():
    parts = line.split()
    if not parts:
        continue
    if parts[0] == "enqueue":
        q.append(int(parts[1]))
    elif parts[0] == "dequeue":
        print(q.popleft() if q else "empty")
    elif parts[0] == "size":
        print(len(q))
```

```test sample
enqueue 3
enqueue 1
dequeue
size
--- expected
3
1
```

```test sample
dequeue
size
--- expected
empty
0
```

```test sample
enqueue 7
dequeue
dequeue
--- expected
7
empty
```

```test hidden

--- expected

```

```test hidden
enqueue 5
enqueue 5
dequeue
--- expected
5
```

```test hidden
enqueue 1000000
enqueue 1
enqueue 2
dequeue
dequeue
dequeue
dequeue
--- expected
1000000
1
2
empty
```

```test hidden
size
--- expected
0
```

```test hidden
enqueue 9
enqueue 8
size
dequeue
size
dequeue
size
--- expected
2
9
1
8
0
```

```test hidden
enqueue 7
dequeue
enqueue 14
dequeue
enqueue 21
dequeue
enqueue 28
dequeue
enqueue 35
dequeue
enqueue 42
dequeue
enqueue 49
dequeue
enqueue 56
dequeue
enqueue 63
dequeue
enqueue 70
dequeue
enqueue 77
dequeue
enqueue 84
dequeue
enqueue 91
dequeue
enqueue 98
dequeue
enqueue 105
dequeue
enqueue 112
dequeue
enqueue 119
dequeue
enqueue 126
dequeue
enqueue 133
dequeue
enqueue 140
dequeue
enqueue 147
dequeue
enqueue 154
dequeue
enqueue 161
dequeue
enqueue 168
dequeue
enqueue 175
dequeue
enqueue 182
dequeue
enqueue 189
dequeue
enqueue 196
dequeue
enqueue 203
dequeue
enqueue 210
dequeue
enqueue 217
dequeue
enqueue 224
dequeue
enqueue 231
dequeue
enqueue 238
dequeue
enqueue 245
dequeue
enqueue 252
dequeue
enqueue 259
dequeue
enqueue 266
dequeue
enqueue 273
dequeue
enqueue 280
dequeue
enqueue 287
dequeue
enqueue 294
dequeue
enqueue 301
dequeue
enqueue 308
dequeue
enqueue 315
dequeue
enqueue 322
dequeue
enqueue 329
dequeue
enqueue 336
dequeue
enqueue 343
dequeue
enqueue 350
dequeue
--- expected
7
14
21
28
35
42
49
56
63
70
77
84
91
98
105
112
119
126
133
140
147
154
161
168
175
182
189
196
203
210
217
224
231
238
245
252
259
266
273
280
287
294
301
308
315
322
329
336
343
350
```

```hint
A deque adds at one end and removes from the other, and the two calls have different names.
```

```hint
The order the ids come out is the order they went in, so the first enqueue is the first dequeue.
```

```hint
An empty list prints the word empty rather than failing, and that is one line like any other.
```
