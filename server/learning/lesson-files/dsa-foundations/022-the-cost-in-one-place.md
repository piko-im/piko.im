title: The cost in one place
slug: the-cost-in-one-place
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

A hundred thousand ids cost 800984 bytes in a list and 4194520 bytes in a set, before you count the integers themselves. An empty list is 56 bytes, an empty set is 216, and a large list runs about eight bytes per element.

| container | empty | a hundred thousand ids |
|---|---|---|
| list | 56 | 800984 |
| set | 216 | 4194520 |

Those are this machine's numbers on CPython 3.10. The ratio is the part worth keeping: a set costs about three times an empty list before it holds anything, and it buys a constant-time membership check.

References decide when an object dies. An object lives while at least one name, container slot or frame refers to it. del removes a name and nothing else. A group of objects that only refer to each other keeps itself alive until the collector runs, which is why the collector exists.

Time is the other side of the trade. A membership check on a list is O(n), so a loop that checks on every pass is quadratic even though it has one loop. A check on a set is O(1) on average.
