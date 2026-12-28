title: Four things the heap will not do
slug: four-things-the-heap-will-not-do
kind: quiz
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: heaps
unit_title: HEAPS
unit_position: 16
unit_level: beginner

A heap is a narrow tool, and the four questions below are the places where people expect more from it than it has.

Direction first, because it is the one that ruins answers. To keep the k largest values you hold a min-heap of size k and throw away its smallest member each time it grows past k. To keep the k smallest you hold a max-heap and throw away its largest. The heap is always the opposite of what you are collecting.

Then the two repairs. A push walks up toward the root and a pop walks down, and both stop at the height. On a thousand items, the worst single push and the worst single pop each took nine swaps.

A heap also cannot be searched. Asking whether a value is in it costs a walk over everything, because the rule says nothing about where a value sits beyond the root.

Last, popping everything out does sort the values, in n log n, and Python's sorted() still beats it because it is written in C.

```quiz
? You are reading scores one at a time and you want the five smallest at the end, holding no more than five at once. Which heap do you keep, and what do you pop?
+ A max-heap of size five, popping its largest each time it grows past five
- A min-heap of size five, popping its smallest each time it grows past five
- A min-heap of every score, popping five times at the end
- A max-heap of every score, popping five times at the end
! The heap has to hold your five best candidates and give up the weakest one when a sixth arrives. For the five smallest, the weakest candidate is the largest, so the top of the heap has to be the largest, which is a max-heap.
? A heap holds a thousand urgency scores. How much work is it to find out whether the value 512 is anywhere in it?
- One comparison, because the root is the only value the rule pins down
- About ten comparisons, because the heap is ten levels deep
+ Up to a thousand comparisons, because the heap rule says nothing about where a value sits beyond the root
- Five hundred on average, because the heap is half sorted
! The heap rule only orders a parent against its children. It gives no way to rule out a subtree while looking for an arbitrary value, so the search visits everything.
? A heap holds a thousand items. What is the largest number of swaps a single push can cause?
- 500, half the heap
+ 9, the height of the heap
- 1000, the whole heap
- 32, the word size
! A push walks from the last slot up to the root, so the most swaps it can make is the number of levels, which is nine for a thousand items. The count follows the height, not the number of items.
? Popping every item out of a heap leaves the values in order, so a heap can sort. Why does Python still sort with sorted() rather than by emptying a heap?
- A heap sort cannot handle duplicate values
- heapq has no way to build a heap from a list
- A heap sort is not stable, and stability is the only reason
+ Emptying a heap costs n log n with a larger constant, and sorted() is written in C
! Both are n log n, and the constant decides it. Emptying a heap took 0.066 s on 200,000 random numbers on the machine these numbers came from, and sorted() took 0.026 s.
```
