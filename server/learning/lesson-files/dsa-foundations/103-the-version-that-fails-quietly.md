title: The version that fails quietly
slug: the-version-that-fails-quietly
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: two-pointers-and-sliding-window
unit_title: TWO POINTERS AND SLIDING WINDOW
unit_position: 7
unit_level: beginner

I am Pranjal. This version runs, prints an answer, and is wrong, and nothing in the output tells you which.
```python
def pair_sum_unsorted(a, target):
    left, right = 0, len(a) - 1
    while left < right:
        s = a[left] + a[right]
        if s == target:
            return (left, right)
        if s < target:
            left += 1
        else:
            right -= 1
    return None
 
print(pair_sum_unsorted([1, 9, 3, 7], 10))   # None
```
The answer 1 and 9 is sitting right there, and the walk returns None. No error, no warning. The pointer walked past the answer because the reasoning depended on the list being sorted and this list is not.
> The discard needs every remaining partner to be no larger than the right one, and only a sorted list gives you that.
When you read two pointers in someone's solution, ask what makes the input monotone. If the answer is that it happens to be sorted in the tests, the code is wrong and the tests are lucky.
Sort 1 9 3 7 by hand, then run the same function on the sorted list with the target still 10 and write down what it returns. Then say in one sentence why the unsorted run could not have found the pair, using the word discard.
