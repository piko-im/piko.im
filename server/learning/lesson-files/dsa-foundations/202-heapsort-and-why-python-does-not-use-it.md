title: Heapsort, and why Python does not use it
slug: heapsort-and-why-python-does-not-use-it
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

A heap plus one more idea is a sorting algorithm, and I want you to be able to say why Python does not ship it. Build a max-heap, then repeatedly swap the root with the last value, shrink the heap by one, and sift the new root down. The biggest value lands at the end, then the second biggest, and after n swaps the array is sorted where it stands.

```python
a = [9, 4, 7]
a[0], a[2] = a[2], a[0]
print(a)
```

That prints [7, 4, 9]. The 9 is home, the 7 is at the root, and 7 is already bigger than its only child 4, so the sift stops there. Two more swaps finish the job.

> I measured it in comparisons rather than seconds: 16,872 for a thousand values and 83,388 for four thousand. That is about 17 and about 21 per value, which is 2 log n with a small constant, the same order as merge sort with a worse constant.

Two things it does that quicksort cannot. It sorts in place, with O(1) extra memory, and its worst case is the same as its average case. 

In Python it loses anyway, because sorted() is written in C, notices runs in partly sorted data, and moves less memory. On 200,000 random numbers on the machine these numbers came from, emptying a heap took 0.066 s and sorted() took 0.026 s.

On paper: run heapsort on 9, 4, 7 and write the array after every swap. There are three swaps and the last one surprises people, because the sift after it does nothing.
