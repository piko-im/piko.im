title: Two numbers to have cold
slug: two-numbers-to-have-cold
kind: quiz
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

Two numbers from the last two lessons are worth carrying into everything that follows, because every structure in this course is a trade between them.
Reading a[i] is one multiply, one add and one read, so it costs the same on a list of ten items and a list of ten million. The length never enters the calculation.
An insert moves the elements that sit to the right of the slot. On a list of 1,000, an insert at index 250 moves 750 of them, and an insert at index 750 moves 250.
Here is the function from the last lesson, as given code you did not write.
```python
def insert_moves(slots, i, x):
    slots.append(None)
    moves = 0
    for j in range(len(slots) - 1, i, -1):
        slots[j] = slots[j - 1]
        moves += 1
    slots[i] = x
    return moves
```
Answer both questions from what you just read, without running anything.

```quiz
? A list holds 1,000 items. How many element moves does insert_moves make for an insert at index 250?
- 250
+ 750
- 1,000
- 1
! The moves are the elements to the right of the slot, and 1,000 minus 250 is 750.
? What does reading a[7] cost on a list of ten million items, compared with the same read on a list of ten?
+ the same
- about a million times more
- ten times more
- it depends on the value stored at index 7
! The address is arithmetic, p plus i times w, so the length of the list never enters it.
```
