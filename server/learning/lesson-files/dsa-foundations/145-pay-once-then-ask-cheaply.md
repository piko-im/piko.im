title: Pay once, then ask cheaply
slug: pay-once-then-ask-cheaply
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Margin asks one question constantly: is this session already in the plan. Written against a list, that question scans. Written against a set, it does not, and the difference is the largest single speed change in this book.

```python
seen = set()
print(3 in seen)
seen.add(3)
print(3 in seen)
```

That prints False, then True. Two lines and one structure, and the second lookup does not care how many things are in the set.

> I asked 20,000 membership questions against a list of 100,000 integers: 5.875 s. The same questions against a set: 0.0009 s, with 0.0057 s to build the set first. The seconds are from one machine; the shape is what matters.

The rule that follows: pay n once to build, then answer each question in constant time. Whenever you catch yourself writing a membership test inside a loop, you have found a quadratic algorithm that a dictionary turns linear.

That is also why the fix is a different question rather than a faster loop. Instead of asking where the thing is, ask what you already know about it.

Margin's plan check, on paper: a reader adds 200 sessions one at a time and each add asks whether the session is already there. Write the cost of doing that with a list, then with a set. Then work out the break-even point, the number of questions at which building the set has paid for itself, and write the arithmetic rather than the answer. Finish by naming one case in Margin where the list is still the right choice.
