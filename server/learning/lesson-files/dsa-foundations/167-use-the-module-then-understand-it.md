title: Use the module, then understand it
slug: use-the-module-then-understand-it
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search
unit_title: BINARY SEARCH
unit_position: 13
unit_level: beginner

Python ships this search in C, and you should call it. The point of writing it by hand once is to know what the module is doing when it answers.

bisect_left gives the first position where a value could go. bisect_right gives the position after the last copy of it. The difference between the two is the number of copies, and the position of the last copy is bisect_right minus one. Those three questions get asked separately in interviews, and none of them needs custom code.

```python
import bisect

a = [1, 3, 3, 5, 8]
print(bisect.bisect_left(a, 3))
print(bisect.bisect_right(a, 3))
print(bisect.bisect_right(a, 3) - bisect.bisect_left(a, 3))
print(bisect.bisect_left(a, 4))
```

```
1
3
2
3
```

The count of 3s is two, and 4 is not in the list, so both functions agree on where it would go. One character separates the two bounds: the left one moves hi when the value is not less than the target, the right one moves lo when it is not greater.

> Searching once and sorting first is a bad trade. If you search a list once, a scan beats the sort that binary search needs.

Run the four lines above, then delete the sort from a list that was built sorted and run bisect_left on it. Write down the index it returns and the value that actually sits there.
