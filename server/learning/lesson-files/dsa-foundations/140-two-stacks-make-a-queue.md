title: Two stacks make a queue
slug: two-stacks-make-a-queue
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: stacks-and-queues
unit_title: STACKS AND QUEUES
unit_position: 10
unit_level: beginner

Margin needs a queue in one place where the code around it only has a stack, and this is the interview question that tests whether you understand amortised cost rather than whether you can call append.

Keep two stacks. Push always goes onto the inbox. Pop comes from the outbox, and if the outbox is empty when you need to pop, tip the whole inbox into it, which reverses the order, and then pop.

```python
class TwoStackQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []

    def push(self, x):
        self.inbox.append(x)

    def _shift(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def pop(self):
        self._shift()
        return self.outbox.pop()

    def peek(self):
        self._shift()
        return self.outbox[-1]

q = TwoStackQueue()
for x in [1, 2, 3]:
    q.push(x)
print(q.pop(), q.peek(), q.pop(), q.pop())
```

That prints 1 2 2 3.

The question to ask is why this is not O(n) per operation when one operation moves everything. Each element moves from the inbox to the outbox at most once in its life, so n pushes and n pops cost about 3n moves in total. The worst single operation is O(n) and the amortised cost is O(1), and both are true at the same time.

On paper: push 1, 2, 3, then write the two stacks after pop, after peek, after the next pop, and after the last pop. Mark every step where an element moves from the inbox to the outbox, and add up the moves over the whole run. Finish by saying what the worst single operation costs and why the average is still constant, in one sentence.
