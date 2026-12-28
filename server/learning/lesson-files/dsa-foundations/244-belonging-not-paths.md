title: Belonging, not paths
slug: belonging-not-paths
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Some questions are not about routes. They are about belonging: are these two accounts the same person, are these two topics the same subject, is this session already in the plan.

You could answer each one with a traversal, and for one question that is fine. Margin asks it constantly while the plan is being built: every new session has to be checked against what is already there. A traversal per question costs the whole graph per question, and this chapter is the structure that answers it with one array and two short methods.

```python
parent = [0, 0, 2, 2]      # 0 and 1 in one group, 2 and 3 in another
def root(x):
    while parent[x] != x:
        x = parent[x]
    return x
print(root(1), root(3), root(1) == root(3))
# 0 2 False
```

> The array is called parent, and a node that is its own parent is the root of a group.

Two operations cover everything: find walks up to the root, and union points one root at the other. I am Aryan, and the unit I count in this chapter is one parent step, a single read of parent[x] on the way up. Steps do not depend on the machine, and the difference this chapter is about is large enough that a stopwatch would hide the reason behind a factor you cannot explain.

Your turn: draw the array above as arrows on paper, then add the pair 1 and 2 to the same group and write the array again. There is more than one correct answer, which is the first thing to notice about this structure.
