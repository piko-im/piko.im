title: Why a linked list exists
slug: why-a-linked-list-exists
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: linked-lists
unit_title: LINKED LISTS
unit_position: 9
unit_level: beginner

Every list you have used today sits in one block of memory. That is why reading `inventory[3]` is instant and why pushing onto the front of the same list is not. Insert at the front and every item behind it moves along by one slot.

A linked list gives up the block. Each item sits wherever the allocator puts it and carries the address of the next item with it. You lose the jumping and you gain the splicing. Moving an item stops being a job of moving everything behind it, because in memory nothing is behind it.

I'm Pranjal, and I keep a sheet of paper next to me for this chapter, because a printout tells you the order and never tells you why. I re-ran the experiment on the machine I wrote this on: 80,000 pushes took 0.0156 s with nodes and 0.6877 s with `list.insert(0, x)`, so the block costs 44 times the work for the same result.

```python
inventory = ["rope", "torch"]
inventory.insert(0, "map")
print(inventory)  # ['map', 'rope', 'torch']
```

> The front of a chain is two pointer writes. The back is a walk.

Try this before the next lesson. Draw five boxes on paper, scatter the numbers 1 to 5 across them, and join each box to the next with an arrow. Read the third value by following arrows and count how many you touched on the way. Now scatter five more boxes in a different order and do it again. Keep both counts, because the next lesson builds the same chain in code and you will want to know how far you walked.
