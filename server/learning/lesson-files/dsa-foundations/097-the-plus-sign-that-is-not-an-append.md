title: The plus sign that is not an append
slug: the-plus-sign-that-is-not-an-append
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

I am Pranjal, and this is my favourite trap in the chapter, because the code below is not wrong. It is only expensive.
```python
def build_slow(n):
    a = []
    for i in range(n):
        a = a + [i]
    return a
 
print(build_slow(5))   # [0, 1, 2, 3, 4]
```
It reads like appending and it is not appending. The plus on two lists builds a third list and copies both sides into it, so every pass copies everything built so far. Count the copies: 49,995,000 at ten thousand items, 199,990,000 at twenty thousand, 799,980,000 at forty thousand, against zero for append. Each count quadruples when the input doubles.
The fix is one word: append. If you genuinely need the old list as well, copy it where the copy is visible, with a slice, so the next reader can see the cost in the line.
Run build_slow and a version with append side by side at 10,000 and 20,000, and print the time each one takes. Write down the ratio between them, then change the one character and run it again. The second ratio is the number to remember, because it is the difference between code that finishes and code that does not.
