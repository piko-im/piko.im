title: What Python does with the calls
slug: what-python-does-with-the-calls
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Each call gets a frame: its arguments, its locals, and the place to return to. Frames go on a stack, and the stack is why the answer travels back up.

```python
import sys

def nested_sum(items, depth=0):
    print(" " * depth + f"enter {items}")
    total = 0
    for item in items:
        if isinstance(item, list):
            total += nested_sum(item, depth + 1)
        else:
            total += item
    print(" " * depth + f"leave {items} -> {total}")
    return total

nested_sum([1, [2, [3]]])
print(sys.getrecursionlimit())
```

```text
enter [1, [2, [3]]]
 enter [2, [3]]
  enter [3]
  leave [3] -> 3
 leave [2, [3]] -> 5
leave [1, [2, [3]]] -> 6
1000
```

Every enter is a frame pushed, every leave is a frame popped. The innermost call finishes first, then the one waiting for it, so answers travel up in reverse order.

Depth costs memory, because a frame is real. Python stops at a thousand of them, and a recursion over five thousand items is not slow at that limit. It is impossible.

Add the two print lines to your own function and run it on a three-level list. Read the output until you can say which call returned first and which one was still waiting.
