title: What each operation costs
slug: what-each-operation-costs
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

You will want to memorise this table. You will pass a quiz that way and still pick the wrong structure, because the question is never what a hash table costs. It is what your program does a million times.

Here are the five rows this chapter uses.

| Structure | Good at | What the operations cost |
|---|---|---|
| Array (Python list) | reaching item i, walking in order | index one; append one; insert at the front n; search n |
| Linked list | insert and delete where you stand | at a node you hold, one; index i, n |
| Stack | undo, backtracking | push, pop and peek, one each |
| Queue | first come, first served | enqueue and dequeue, one each with deque |
| Hash table (dict) | finding a value by its key | get, set, delete, one on average, n worst |

```python
items = [10, 20, 30]
print(items[1])        # 20
items.insert(0, 5)
print(items[1])        # 10
```

The item at index 1 changed, and nothing in the list was rewritten by hand. An insert at the front moved every item along, which is the n in that row.

Before the next lesson, take the five rows and write, for each one, a feature of the planner that would use it. Not a definition, a feature: the thing the reader sees on the screen. Then take one of those features and count the items the operation touches at ten items and at a thousand. If the count grows, the row has just told you why.
