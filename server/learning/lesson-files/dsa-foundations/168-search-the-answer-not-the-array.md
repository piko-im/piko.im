title: Search the answer, not the array
slug: search-the-answer-not-the-array
kind: reading
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search
unit_title: BINARY SEARCH
unit_position: 13
unit_level: beginner

I'm Pranjal. Sometimes there is no array to search. You have a range of possible answers and a test that says whether an answer is good enough, and if that test is monotone you can binary search the range instead.

Margin asks the question every week: what is the smallest number of hours per day that clears the week's topics by Friday? At h hours a day, each topic of t hours takes the ceiling of t divided by h days. That total falls as h rises, so finishing in time is monotone.

```python
def min_hours(topics, days):
    def days_needed(h):
        return sum((t + h - 1) // h for t in topics)
    lo, hi = 1, max(topics)
    while lo < hi:
        mid = (lo + hi) // 2
        if days_needed(mid) <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo

print(min_hours([3, 6, 7, 11], 8))
print(min_hours([30, 11, 23, 4, 20], 5))
print(min_hours([1], 1))
```

```
4
30
1
```

At 3 hours a day the topics take 1, 2, 3 and 4 days, which is 10, too many. At 4 they take 1, 2, 2 and 3, which is 8, exactly enough. The loop is the same four lines as before with the comparison replaced by a test that walks the data.

> If the test is not monotone, the search returns a wrong answer and raises nothing. Check the property before you trust the loop.

Work the first call by hand before you run it, then change the deadline from 8 days to 4 and say what the answer becomes and why it cannot go below the largest topic.
