title: The key function, and the leaderboard that ships wrong
slug: the-key-function
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: sorting
unit_title: SORTING
unit_position: 12
unit_level: beginner

Real data is records, so the skill is the key function rather than the algorithm. sorted takes a key, calls it once per item, and sorts by what comes back.

```python
calls = 0
def age(p):
    global calls
    calls += 1
    return p[1]

people = [("barbara", 41), ("alan", 41), ("ada", 36), ("dave", 22), ("erin", 41)]
print(sorted(people, key=age))
print("key calls:", calls, "items:", len(people))
```

```
[('dave', 22), ('ada', 36), ('barbara', 41), ('alan', 41), ('erin', 41)]
key calls: 5 items: 5
```

Five calls for five items, not n log n calls. Python decorates each item with its key once, sorts the decorated list, then undecorates. An expensive key is affordable because you pay for it once per record.

Now the tie, which is where I lost an evening on a contest leaderboard. The rules were: score highest first, then whoever reached that score earlier, then name. The first version used reverse=True and looked perfect until two people tied.

```python
rows = [("zoya", 90, 3), ("aman", 90, 1), ("cherry", 90, 2)]
print(sorted(rows, key=lambda r: (-r[1], r[2], r[0])))
print(sorted(rows, key=lambda r: (r[1], r[2], r[0]), reverse=True))
```

```
[('aman', 90, 1), ('cherry', 90, 2), ('zoya', 90, 3)]
[('zoya', 90, 3), ('cherry', 90, 2), ('aman', 90, 1)]
```

Both lines put the scores in descending order. Only the first puts the earliest score on top. reverse=True reversed all three fields, so the person who was slowest to reach 90 now leads. The scores look perfect and only the ties are wrong, which is why this one reaches production.

> There is no reverse inside a key. Negate the field you want descending and leave the rest ascending.

Write the one-call key for this leaderboard from memory, then write the three-pass version that sorts by name, then time, then score, and check that the two agree on the same rows. Then break it on purpose: sort with reverse=True and print the rows where two scores tie, so you can see the tie order flip. Keep the two outputs side by side, because the version that looks right and the version that is right differ by one character.
