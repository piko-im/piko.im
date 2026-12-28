title: The other design, and why it loses
slug: the-other-design-and-why-it-loses
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

There is a second way to store a group that looks better than the tree, and meeting it is the quickest way to see why the tree wins.

Keep one array called ids, and store the group's label in every member's slot. Find is now a single read, which sounds like the end of the story. Union rewrites every slot that held the old label, so the cost moves from the lookup to the merge.

```python
ids = [0, 0, 1, 1]                  # every slot holds its group's label
print(ids[3])                       # find is one read
for i in range(4):
    if ids[i] == 1: ids[i] = 0      # union rewrites every slot in the group
print(ids)
# 1
# [0, 0, 0, 0]
```

> Lookups are rare in this chapter and merges are constant, so moving the cost to the merge moves it to the wrong place.

On twenty thousand pairs over twenty thousand entries, this version performed 334,360,000 array reads. The tree with both fixes spent 20,623 parent steps on the same input. That is four orders of magnitude, and the reason is arithmetic: every merge walks the whole array, and there are as many merges as pairs.

Each attempt repairs the one before it: a label in every slot has a fast lookup and a fatal merge, a tree with no balancing has a cheap merge and fatal chains, and a tree with size and halving has both cheap.

Your turn: on paper, take eight entries and three merges, and count the array writes the label version needs and the parent steps the tree needs. Then double the entries to sixteen and do it again. The ratio is the lesson, and two rows of arithmetic will hold it better than this paragraph.
