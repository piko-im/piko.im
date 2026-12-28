title: A list is one block of memory
slug: a-list-is-one-block-of-memory
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

I am Aryan. You can already make a list, and what you cannot do yet is say what that list costs, or why. Until you can, every structure later in the course looks like rules to memorise, and the rules will not stick because none of them has a reason attached.
Start with what a list is. Python allocates one contiguous block and puts a reference to each object in it, side by side. If the block starts at address p and each slot is w bytes wide, then a[i] sits at p plus i times w. One multiply, one add, one read, which is why a[2] costs the same on a list of four items and one of forty million.
```python
a = [44, 12, -5, 17]
print(a[2], a[-1], len(a))   # -5 17 4
print(a[1:3])                # [12, -5]
```
> The interface says what you want to do, and the data structure says how it is done: a list is the interface, and a dynamic array is what Python puts under it.
Say both lines before you run them. The second is the one people get wrong, because the end of a slice is exclusive.
Before you move on, work this out on paper. The block starts at 1000 and each slot is 8 bytes wide. Write down the address of a[3], write down what a[-2] holds for the list above, then print both to check. That arithmetic is what the next lesson uses to explain why one insert moves a thousand elements and another moves two hundred and fifty.
