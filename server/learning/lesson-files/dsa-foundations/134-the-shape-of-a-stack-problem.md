title: The shape of a problem that needs a stack
slug: the-shape-of-a-stack-problem
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin lets a reader group topics in brackets while typing a plan line, and it has to say whether the brackets close in the right order. That question is the standard first stack problem, because the structure is not an implementation detail here, it is the shape of the problem.

Read a line left to right. An opening bracket creates an obligation you have not met yet. A closing bracket has to match the most recent unmet obligation, which is the last opening bracket you saw. That is a stack: push openings, and on a closing bracket pop and compare.

```python
def balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

print(balanced("([{}])"))
print(balanced("([)]"))
```

That prints True, then False.

The wrong version counts instead of matching. It adds one for an opening bracket and subtracts one for a closing bracket, and it answers True for ([)] because that string has the right number of each kind and the wrong order. A counter cannot see order, because a counter has no memory of which bracket came last.

On paper: run the function on ([{}]), ([)], ((, )) and the empty string, and say which line decides each answer. Then run the counter version on the same five inputs and write the pair of answers side by side, so the one input where they disagree is on the page. Finish by writing a bracket string the counter calls balanced and the stack calls broken, and one where both agree.
