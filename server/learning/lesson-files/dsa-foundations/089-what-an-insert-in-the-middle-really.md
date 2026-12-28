title: What an insert in the middle really costs
slug: what-an-insert-in-the-middle-really
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

An insert at position i moves n minus i elements. That is not a fact about Python, it is a fact about the shape: everything to the right of the slot moves up one place, so the count is how many elements sit to the right of it. Write the shift out once and it becomes a printout.
```python
def insert_moves(slots, i, x):
    slots.append(None)
    moves = 0
    for j in range(len(slots) - 1, i, -1):
        slots[j] = slots[j - 1]
        moves += 1
    slots[i] = x
    return moves
 
print(insert_moves(list(range(1000)), 0, -1))     # 1000
print(insert_moves(list(range(1000)), 250, -1))   # 750
print(insert_moves(list(range(1000)), 750, -1))   # 250
```
> CPython's list shifts from whichever end is nearer, so both of those middle inserts move two hundred and fifty elements.
The count is how many elements sit to the right of the slot. At the front it is a thousand. A quarter of the way in it is seven hundred and fifty. Three quarters of the way in it is two hundred and fifty, so two positions in one array differ by a factor of four.
The sentence to avoid is that insert is O(n). It hides where in the list you are and which end moves.
Take a list of 500 numbers and write down the move count for an insert at index 100, at index 400, and at index 500. Run the function three times and check your three numbers. Then say which of the three a structure that shifts from the nearer end would change, and why that one.
