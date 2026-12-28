title: The promise an index makes
slug: the-promise-an-index-makes
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

I am Aryan. A loop inside a loop usually walks the same stretch of the week twice, and before you write the inner one, ask what it knows that the outer loop already knew. Most of the time it is re-answering a question the step before answered.
Both techniques in this chapter work by making a promise: once an index moves past a position, it never comes back. That promise turns a quadratic scan into a linear one, and it also tells you when the technique does not apply.
```python
a = [4, 9, 1, 7]
left, right = 0, len(a) - 1
steps = 0
while left < right:
    steps += 1
    left += 1
    right -= 1
print(steps)   # 2
```
> Two pointers over n items move at most n times between them, because every move crosses one item off and nothing moves back.
Take the loop above and print left and right at the top of every pass, for a list of ten items. Write down the number of passes before you run it, then check. Then change the loop so both pointers move right instead of toward each other, and say what happens to the count and why.
