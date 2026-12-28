title: The stack that answers a question about the future
slug: the-stack-that-answers-about-the-future
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin wants one number per session: the priority of the next session that outranks it. For each position in a list, find the next value to its right that is larger. The obvious way compares every pair and costs n squared. The stack version costs n, and the trick is worth learning because it looks like it should not work.

Keep a stack of positions whose answer you have not found yet. When a new number arrives, it is the answer for every waiting position holding something smaller, so you pop those and record the new number against them.

```python
def next_greater(nums):
    out = [-1] * len(nums)
    stack = []
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        stack.append(i)
    return out

print(next_greater([2, 1, 2, 4, 3]))
```

That prints [4, 2, 4, -1, -1].

The cost is O(n) even though there is a loop inside a loop. Each index is pushed once and popped at most once, so the inner loop runs at most n times across the whole pass. When you see a nested loop, do not assume quadratic. Ask what the inner loop spends, and whether that thing can run out.

On paper: trace [2, 1, 2, 4, 3] and write the stack after every step. Two positions get their answer from the 4, and one gets it from the second 2. Then trace [5, 1, 3] and say which positions get no answer at all and why the stack is empty at the end. Finish by writing the one sentence that explains why each position is popped at most once, and what that makes the total cost.
