---
title: Lists and loops
unit: 3
unitTitle: "Lists and loops"
order: 3
minutes: 10
tags: [basics, loops]
hero:
  line: "One name, many things, and a loop that walks them"
starter: |
  inventory = ["rope", "torch"]

  # 1. Add "map" to the inventory.
  # 2. Print every item with a dash in front of it.
  for item in inventory:
      print(item)

  # 3. Make count_items return how many things are in the list.
  def count_items(items):
      return 0
solution: |
  inventory = ["rope", "torch", "map"]

  for item in inventory:
      print("- " + item)

  def count_items(items):
      return len(items)
checks:
  - name: The inventory has a map in it
    kind: python
    code: |
      assert "map" in inventory, "add \"map\" to the inventory list"
  - name: Every item is printed with a dash in front
    kind: output_contains
    value: "- map"
  - name: count_items() counts a list of any length
    kind: python
    code: |
      assert count_items(["a", "b", "c"]) == 3, "count_items should return the number of items"
      assert count_items([]) == 0, "an empty list has nothing in it, so the count is 0"
---

## One name, many things

A list holds values in order, and you get at them by position, starting at `0`:

```python
inventory = ["rope", "torch"]
print(inventory[0])   # rope
print(inventory[1])   # torch
```

Counting from zero is not a quirk to memorise, it is an offset: `inventory[0]` means "zero steps from the start".

## A loop is how you stop repeating yourself

```python
for item in inventory:
    print(item)
```

Read it as: for each thing in this list, call it `item`, and run the indented lines. The indentation is the loop body. Python has no braces; the spaces are the structure.

## Assignment

1. Add `"map"` to the inventory list, so it holds three things.
2. Change the loop so each item prints with `- ` in front of it. `"- " + item` is the whole trick.
3. `count_items` returns `0` right now. Make it return the real number of items. `len` is the function that counts a list.
4. Press [[Submit|gold]]. The checks call `count_items` with a list of their own, so a hard-coded `3` will fail honestly.

> If your loop prints four lines instead of three, look for a `print` outside the loop. Anything not indented under `for` runs once, after the loop has finished.
