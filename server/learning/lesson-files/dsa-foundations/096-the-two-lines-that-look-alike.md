title: The two lines that look alike
slug: the-two-lines-that-look-alike
kind: quiz
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

Both functions below build the same string and return the same length. One of them is doing far more work, and the only difference is one extra reference to each intermediate string.
```python
def build_clean(n):
    s = ""
    for i in range(n):
        s = s + "x"
    return len(s)
 
def build_kept(n):
    s = ""
    keep = []
    for i in range(n):
        s = s + "x"
        keep.append(s)
    return len(s)
 
print(build_clean(5), build_kept(5))   # 5 5
```
I am Aryan. I ran both on this laptop, CPython 3.10 on Linux x86-64: at 40,000 characters build_clean took 0.0013 s and build_kept took 0.2787 s. CPython lets a string with a single reference grow in place, and the list of intermediates takes that permission away.
Append is the other half of the same idea: the doubling argument makes the average cost of n appends constant, while the single append that finds the block full still moves every element.
Answer both questions without running anything.

```quiz
? In CPython, when does s = s + "x" inside a loop become quadratic rather than linear?
- always, because strings are immutable
+ when another reference keeps each intermediate string alive
- when the loop runs more than 10,000 times
- never, because CPython always extends the string in place
! With a single reference the buffer is extended in place and the loop stays linear. A second reference to each intermediate string removes that permission, so every step copies everything built so far.
? append is called constant time and it sometimes moves the whole list. Which sentence is correct?
+ the single append that grows the block costs n, and the average over n appends is constant
- every append moves the whole list, so the average is n
- append never copies, because a list is a chain of nodes
- append is constant time only while the list is small
! The doubling argument makes the total copying across n appends less than 2n, so the average is constant, while the one append that finds the block full still moves every element.
```
