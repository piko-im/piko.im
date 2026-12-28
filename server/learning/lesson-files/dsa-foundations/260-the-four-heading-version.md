title: The four-heading version, when you have a minute
slug: the-four-heading-version
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: working-through-a-problem-out-loud
unit_title: WORKING THROUGH A PROBLEM OUT LOUD
unit_position: 21
unit_level: beginner

There is a shorter narration, four headings, for when you have a minute rather than five. What problem am I solving, stated precisely. How does the procedure work. Why is it correct. What does it cost.

Said at the length you would actually say it: I have a non-empty list of numbers and I want the position of the largest one, and on a tie I want the first position. I keep the best value and its position and compare each element once, so n minus 1 comparisons. It is correct because at every step the pair I am holding is the largest of the elements I have looked at, and the earliest one that reached it. It costs n time and one unit of space.

```python
def largest_index(nums):
    best = nums[0]
    at = 0
    for i in range(1, len(nums)):
        if nums[i] > best:
            best = nums[i]
            at = i
    return at

print(largest_index([3, 9, 4, 9, 1]))
print(largest_index([7]))
print(largest_index([2, 2, 2]))
```

It prints 1, then 0, then 0. One, because the 9 at index 1 is the first of the two nines. Zero for a single element, because the loop body never runs. Zero for three equal values, because nothing ever beats the first one, which is the tie rule doing what the contract said.

Your turn. Run the same four headings on a problem you solved last week, in about ninety words, out loud. Then change the tie rule to return the last position and say which heading that changes. Time the ninety seconds as well. If you run over, you are explaining the code rather than the decisions.
