title: When the nodes are not numbers
slug: when-the-nodes-are-not-numbers
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: union-find
unit_title: UNION-FIND
unit_position: 20
unit_level: beginner

The structure needs node numbers, and the things you actually have are names: addresses, file paths, topic titles, pairs of coordinates.

Number them. Keep a dictionary from the real thing to an integer, hand out ids in the order you first see each name, and then everything is the array you already know. This is worth doing by hand once, because my nodes are not 0 to n-1 is the most common reason people think the structure does not apply to their problem.

```python
links = [("a@work", "a@home"), ("b@work", "b@home")]
ids = {}
for x, y in links:
    for e in (x, y):
        if e not in ids:
            ids[e] = len(ids)
print(ids)
# {'a@work': 0, 'a@home': 1, 'b@work': 2, 'b@home': 3}
```

> Two passes: one to number every name, one to merge. Doing both in one pass builds the array before you know how long it is.

The loop that assigns ids has to run over both ends of every link before the structure is built. Skip it and the array is built from a partly filled dictionary, so it is shorter than the data, and the first find raises IndexError on a structure that looks correct.

The root is an arbitrary integer, so it is a dictionary key and never something you show a user. Group the names at the end by calling find once per name and bucketing by root, then sort inside each bucket.

Your turn: add the link a@home to a@old to the snippet and print the dictionary again. Then decide which of the six addresses would share a root, and check it by hand before you run anything. The dictionary order is the thing to predict.
