title: The missing return
slug: the-missing-return
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

Here is the bug you will write at least once, and the error will point at the wrong place.

```python
def factorial(n):
    if n <= 1:
        return 1
    n * factorial(n - 1)

print(factorial(2))
print(factorial(4))
```

```text
None
TypeError: unsupported operand type(s) for *: 'int' and 'NoneType'
```

The frame for 2 computed 2 times 1 and threw it away, because a function with no return returns None. The frame above then multiplied 3 by None. The base case worked perfectly, which is what makes this confusing.

When you meet this error, your first thought will be that the base case is wrong, because the base case is the part every teacher warns you about. Read the traceback instead. The error is in the multiplication, one frame above the call, and the line that is missing is a return.

The fix is one word.

Take the function above, put the return back, and run it. Then delete the return again and call it with 1. Explain why one call passes and the other fails.
