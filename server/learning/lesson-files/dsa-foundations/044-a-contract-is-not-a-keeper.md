title: A contract is not a keeper
slug: a-contract-is-not-a-keeper
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

A stack is a list, so you build one by inserting at the front, because the front feels like the top.

That sentence is where the trouble starts. A stack is a contract: push, pop, peek and is_empty, with the promise that the last thing in is the first thing out. Whether it is a list with a top index or a chain of nodes with a head pointer is an implementation detail, and both keep the promise. They differ in what they cost, not in what they promise.

```python
s = []
s.insert(0, 3)
s.insert(0, 1)
s.insert(0, 4)
print(s.pop())   # 3
```

You pushed 3, then 1, then 4, so the last thing in is 4 and a stack owes you 4. It printed 3, because pop takes from the end of the list while you were putting things at the front. A list is one keeper of a stack, and only with the matching pair: append and pop.

> The formal name for the contract is an abstract data type: the data, the operations, and what each operation promises, with nothing said about storage.

Before the next lesson, write the four operations of a stack as a list of promises, with no code. Then write two different ways to keep those promises, and for each one say what a push costs and what a pop costs. Keep it to one page. The next three lessons build the two keepers, and that page is what tells you whether you built the contract or only a list with a familiar name.
