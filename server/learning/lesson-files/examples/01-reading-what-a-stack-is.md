title: What a stack actually is
slug: what-a-stack-is
kind: reading
position: 1
track: example-course
track_title: Example course
unit: example-unit
unit_title: Example unit
unit_position: 0
unit_level: beginner
unit_topic: arrays

A stack is the simplest promise in data structures: the last thing you put in
is the first thing you get back. Push on top, pop off the top, and never reach
into the middle.

## Why anyone cares

Because that promise is everywhere. Your browser's back button, undo in an
editor, the call stack under every function you have ever written, and the
parentheses checker inside a compiler are all the same shape.

Three things a stack lets you do, and nothing else:

- **push** an item onto the top
- **pop** the top item off
- **peek** at the top without removing it

> A stack with an extra rule for reading the bottom is a queue wearing a hat.

## What it costs

| Operation | Time |
|---|---|
| push | O(1) |
| pop | O(1) |
| peek | O(1) |
| search | O(n) |

Search being O(n) is the whole trade. You gave up the ability to jump to the
middle, and in exchange every push and pop is constant time.

```python
stack = []
stack.append(3)      # push
stack.append(7)
top = stack.pop()    # 7, and the stack is [3] again
```

That is it. If you can hold those four lines in your head, you can read every
stack problem in this course.
