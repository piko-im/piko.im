title: Two containers, one difference
slug: two-containers-one-difference
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

I'm Pranjal. Aryan and I are building Margin, a study planner for one student's week, and the undo button is the first thing I had to build for it. Undo is a stack. You have used one today: the undo button in an editor, the back button in a browser, and the pile of plan edits Margin keeps so it can take the last one back.

Two containers, one difference. A stack hands things back in the reverse of the order they went in. A queue hands them back in the order they arrived. Everything else follows from that sentence.

A stack has three operations. Push adds to the top, pop removes and returns the top, and peek returns the top without removing it. Python's list is a stack already: append is push, pop with no argument is pop, and [-1] is peek. All three cost O(1) because everything happens at the end of the block, where nothing else has to move.

```python
stack = []
stack.append("a")
stack.append("b")
print(stack[-1])
print(stack.pop())
print(stack)
```

> Popping an empty stack raises IndexError, and that is the right behaviour. Guard with if stack: rather than wrapping the pop in a try, which turns a bug into a silent skip.

On paper: push a, push b, peek, pop, pop. Write the stack after each step and what each call returns, then push nothing and pop once and say what happens. Then run the same five steps as a queue and write both containers side by side after every step. Finish by naming one operation that is O(1) in the stack and O(n) in the list-backed queue, and say why.
