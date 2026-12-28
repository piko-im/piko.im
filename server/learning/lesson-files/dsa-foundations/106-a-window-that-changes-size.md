title: A window that changes size
slug: a-window-that-changes-size
kind: reading
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

I am Pranjal. The window that grows and shrinks is where this technique earns its name, and it is also where the bug that passes every test of yours lives.
The question: the longest run of consecutive sessions with no repeated topic, where each session carries one topic letter.
```python
def longest_unique(s):
    last = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best
 
print(longest_unique("abcabcbb"))   # 3
print(longest_unique("bbbbb"))      # 1
print(longest_unique("pwwkew"))     # 3
```
The check last[ch] >= left is the part that is easy to get wrong. Without it, a topic whose earlier copy has already left the window drags the left edge backwards and the answer comes out too big. On abba the version without the check returns 3, and the answer is 2.
> A repeat only moves the left edge when the earlier copy is still inside the window.
Run the function on abba and print left and right at the top of every pass. Then remove the check, run it again, and find the shortest input where the two versions disagree. That input is the test you were missing.
