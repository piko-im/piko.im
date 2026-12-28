title: A dict with a bad hash
slug: a-dict-with-a-bad-hash
kind: quiz
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

The table says a dict finds a value in one step on average. The word average is doing work there, and it is the part an interview will test.

Here is a dict doing its ordinary job.

```python
d = {"a": 1, "b": 2}
print(d["b"])      # 2
print("c" in d)    # False
```

Now break the hashing. Give a thousand keys a class whose hash is always 0, so every key lands in the same slot, and count the comparisons one lookup makes. We ran it: one lookup compared 1000 keys. A dict with a bad hash is a list wearing a hat.

The promise is average one step, and the average depends on the hash spreading the keys out. When it does not, the worst case is n, and the structure you chose for speed quietly becomes the structure you were trying to avoid.

Three questions follow.

```quiz
? A dict promises get in one step on average. When does one lookup take n comparisons?
- When the dict is empty
- When the key is missing
+ When every key hashes to the same slot
- When the values are long strings
! A lookup compares the keys in the slot it lands in, and if every key lands in one slot, that is every key in the dict.
? In the measured case, one lookup among a thousand colliding keys made how many comparisons?
- 1
- 10
- 500
+ 1000
! The dict had one slot to search, so the lookup compared the target against all thousand keys.
? What does average mean in that promise?
- The worst case is still one comparison
+ The cost depends on the hash spreading the keys across slots
- The cost depends on the machine
- The cost is fixed at log n comparisons
! Good hashing spreads keys, so a slot holds about one key, and the average is one comparison. Bad hashing collapses that.
```
