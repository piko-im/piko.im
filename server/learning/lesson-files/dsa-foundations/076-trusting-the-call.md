title: Trusting the call
slug: trusting-the-call
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: recursion
unit_title: RECURSION
unit_position: 5
unit_level: beginner

While you are writing nested_sum, you are allowed to assume that nested_sum(item) returns the right answer for that inner list. Not to know how it gets there. To assume it.

That feels like reading a variable before you assign it, and the difference is that a call does not need to have returned for its contract to be known. It returns the sum of a smaller list. You are not guessing the value, you are trusting the contract and then checking the one step that uses it.

Two claims make that safe. The smallest list, the one with no inner lists, returns the right sum, because the loop adds its numbers and never calls itself. And if the inner calls return the right sums, this call does too, because it adds them.

Refuse to trust it and you will unroll one level by hand.

```python
def nested_sum_two(items):
    total = 0
    for item in items:
        if isinstance(item, list):
            for inner in item:
                if isinstance(inner, list):
                    total += nested_sum_two(inner)
                else:
                    total += inner
        else:
            total += item
    return total

print(nested_sum_two([1, 2, [3, 4], [5, [6, 7]]]))
print(nested_sum_two([1, [2, [3, [4, [5]]]]]))
```

```text
28
15
```

It works on the first line, and the second line is where the strategy ends: five levels deep, and the third level is a list again. The depth is data, not code.

Write the two claims for your own function: what the smallest input returns, and why one call returns the right answer when the inner ones do.
