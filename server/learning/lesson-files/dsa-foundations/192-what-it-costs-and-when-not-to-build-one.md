title: What it costs, and when not to build one
slug: what-it-costs-and-when-not-to-build-one
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: binary-search-trees
unit_title: BINARY SEARCH TREES
unit_position: 15
unit_level: beginner

Every operation in this chapter is O(h), and h is the height, and the height is the whole story.

| operation | balanced tree | tree built from sorted data |
|---|---|---|
| search | O(log n): 14.3 comparisons measured | O(n): 998.7 comparisons measured |
| insert | O(log n) | O(n) |
| delete | O(log n) | O(n) |
| minimum, maximum, successor | O(log n) | O(n) |
| range query, k values out | O(log n + k): 22 visits measured | O(n) |
| inorder | O(n) | O(n) |

Aryan and I built both trees from the same 2,000 values. Random insertion gave a height of 28 and an average search of 14.3 comparisons. Ascending insertion gave a height of 2,000 and an average of 998.7. Nothing in the code changed between the two runs.

> Python's standard library has no balanced tree. In practice you reach for a dict when you need lookup, and a sorted list with bisect when you need order and rarely insert. Two thousand searches on a sorted list of two thousand items took 0.00034 s on the machine these numbers came from, which beats a hand-written tree because bisect is written in C.

The place a tree still wins is the one this chapter opened with: ordered access and frequent insertion, at a size where re-sorting costs too much.

Before you close the chapter, say this cold: every operation costs one comparison per level, so the cost is the height, and the height is decided by the order the data arrived in. Then answer the two questions that follow from it. Why does a check against parents pass a tree that is not a search tree? And why is the successor the value that replaces a deleted node with two children?
