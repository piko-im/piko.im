title: Two fixes, and they fix different things
slug: two-fixes-and-they-fix-different-things
kind: reading
position: 2
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

Two repairs, and they answer two different failures. Union by size stops any tree from getting tall. Path halving makes the walks you do take short.

Union by size attaches the smaller group under the larger, so a node's root can only change when its group at least doubles, which caps the height at log base two of n. Measured on 1024 nodes merged in the worst order, the tallest tree is 10 deep; the same merges without the rule give a chain 1023 deep. Path halving rewrites every other pointer on the walk to its grandparent as it goes, so the walk is paid once and later walks are shorter.

```python
parent = [0, 0, 1, 2, 3, 4, 5, 6]     # one chain, seven links long
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
print(find(6), parent)
# 0 [0, 0, 0, 2, 2, 4, 4, 6]
```

> Aryan's line: union by size keeps the trees short, path halving keeps the walks short, and you want both because they are not the same problem.

Together they change the class of the thing. On twenty thousand random pairs over twenty thousand nodes, the naive version spent 8,815,538 parent steps and the version with both fixes spent 20,623. That is not a constant factor, and it is why this structure is the one place where effectively constant is a real claim.

Your turn: build a chain of eight nodes by hand, then call find on the last one and print the array before and after. Then call it a second time and count the steps. The second call is the argument for path halving, and it takes about a minute to see.
