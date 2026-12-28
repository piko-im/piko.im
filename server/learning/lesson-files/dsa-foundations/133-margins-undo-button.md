title: Margin's undo button
slug: margins-undo-button
kind: code
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin needs an undo button for plan edits, and the undo is a stack. The program reads how many commands there are, then one command per line: either add followed by a session id, or undo. After every command print the plan as it stands, ids separated by single spaces, and print empty when the plan holds nothing.

One worked example. This input:

```
4
add 1
add 2
undo
add 3
```

prints this:

```
1
1 2
1
1 3
```

The mistake to avoid is undo on an empty plan. A pop on an empty list raises IndexError, so the undo branch has to ask whether there is anything to take back before it takes it. The other mistake is printing the plan before the command has been applied, which shifts every line by one.

```problem
slug: undo-button
title: Undo the last plan edit
difficulty: easy
topic: linked-lists
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of commands, between 1 and 9. Then n lines follow, one command per line. A command is either "add x", where x is an integer between 0 and 1000000000, or "undo". An undo on an empty plan changes nothing.

After every command print the plan on its own line: the ids in the order they were added, separated by single spaces, or the word empty when the plan holds nothing.
```

```solution python
import sys

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    n = int(lines[0])
    stack = []
    out = []
    for i in range(1, n + 1):
        cmd = lines[i]
        if cmd.startswith("add "):
            stack.append(cmd.split()[1])
        else:
            if stack:
                stack.pop()
        out.append(" ".join(stack) if stack else "empty")
    print("\n".join(out))

main()
```

```test sample
4
add 1
add 2
undo
add 3
--- expected
1
1 2
1
1 3
```

```test sample
3
undo
add 7
undo
--- expected
empty
7
empty
```

```test sample
1
add 9
--- expected
9
```

```test hidden
5
add 1
add 2
add 3
undo
undo
--- expected
1
1 2
1 2 3
1 2
1
```

```test hidden
2
undo
undo
--- expected
empty
empty
```

```test hidden
3
add 0
undo
undo
--- expected
0
empty
empty
```

```test hidden
4
add 1000000000
add 1000000000
undo
undo
--- expected
1000000000
1000000000 1000000000
1000000000
empty
```

```test hidden
6
add 1
undo
add 2
undo
add 3
undo
--- expected
1
empty
2
empty
3
empty
```

```test hidden
2
add 5
add 5
--- expected
5
5 5
```

```test hidden
9
add 10
add 20
add 30
undo
undo
add 40
undo
undo
undo
--- expected
10
10 20
10 20 30
10 20
10
10 40
10
empty
empty
```

```hint
The plan is a list that only ever changes at one end. Which end?
```

```hint
An undo takes back the most recent edit, so it needs the last id you added, not the first.
```

```hint
The undo branch needs a guard before the pop, because the plan can be empty.
```
