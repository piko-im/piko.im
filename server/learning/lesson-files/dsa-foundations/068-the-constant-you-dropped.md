title: The constant you dropped
slug: the-constant-you-dropped
kind: reading
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

```python
from time import perf_counter
import random

random.seed(3)
data = [random.randrange(1000) for _ in range(1000000)]

t0 = perf_counter()
a = 0
for x in data:
    a += x
t1 = perf_counter()
b = sum(data)
t2 = perf_counter()
print(a == b, round((t1 - t0) * 1000, 1), round((t2 - t1) * 1000, 1))
```

```text
True 33.4 1.7
```

Both are Theta of n. Both add a million numbers. One takes 33.4 milliseconds and the other 1.7, because sum is a loop written in C and the other is written in Python. Those milliseconds come from one run on one machine; the comparison is the point.

This is what people get wrong after they learn the chapter. The order tells you what happens when the input grows. It says nothing about what happens now, and the constant you dropped is the thing you measure when the sizes you have are the sizes you care about.

So an order is not a verdict on speed. It is a verdict on growth, and you still have to know which sizes you are actually running at.

Time a loop and its built-in replacement on your own machine, then say which of the two numbers you would put in a report.
