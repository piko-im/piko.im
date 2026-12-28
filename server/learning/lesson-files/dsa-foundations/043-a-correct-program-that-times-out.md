title: A correct program that times out
slug: a-correct-program-that-times-out
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

I submitted a correct program and the judge came back with time limit exceeded on test seven of ten. Not wrong. Too slow, on one case, and the case was the big one.

I'm Aryan. The decision that made it slow was made in the first ten minutes, before I had read the question twice: I put the things I needed to look up in a list. A data structure is chosen by the operation your program performs a million times, and everything else in this subject follows from counting how many items an operation touches.

Here is the count, on a thousand keys, looking for the last one.

```python
items = list(range(1000))
target = 999
steps = 0
for x in items:
    steps += 1
    if x == target:
        break
print(steps)   # 1000
```

The same thousand keys in a dict compare one key to find the last one, because the key tells the dict where to look. A thousand against one, on the same keys, and that gap is this chapter.

Before the next lesson, count something in your own code. Take a loop you have written that searches a list, and count how many items it touches when the thing you want is last. Then write the number for a list of ten, a thousand and a million. You do not need to run it. If the answer grows with the list, that is the operation this chapter is about.
