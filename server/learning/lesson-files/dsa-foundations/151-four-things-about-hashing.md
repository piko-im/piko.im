title: Four things hashing will not let you forget
slug: four-things-about-hashing
kind: quiz
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Four facts carry this chapter, and the questions below check them.

A hash map computes where the value lives instead of searching for it. One hash, one index, one comparison on average, and O(n) worst when every key lands in the same slot, which is a property of the hash function rather than of the map.

Look before you store. When a map holds what you have already processed, add to it after you look, and in the pair check the order of those two lines is the whole correctness.

A key that changes has no home. The entry stays in memory and no lookup reaches it, with no warning, which is why keys are immutable in practice.

A set has no order, a dict keeps insertion order, and a sorted list answers range questions. O(1) is an average, and memory is what you pay for it.

```quiz
? A dict holding a thousand entries takes about 37 kilobytes on the machine in this chapter. Which statement about its cost is correct?
- Every operation is O(1) in the worst case, and the memory overhead is negligible
+ Operations are O(1) on average and O(n) in the worst case, and the structure costs several times the raw data in memory
- Operations are O(log n) on average, because the keys are kept in order
- Lookups are O(1) and memory is the same as a list of the same values
! The average is one hash, one index and one comparison, and the worst case is every key in one bucket, which walks a list. The memory is the price: an empty dict is 64 bytes, one key is 232, and a thousand entries is about 37 kilobytes against a block of a thousand pointers for a list.
? In the pair check, the current session is written to the notebook and then its partner is looked up. What goes wrong, and what is the fix?
- Nothing goes wrong, because the partner is a different value
+ The session pairs with itself, so check for the partner first and store the session after
- The notebook loses earlier sessions, so use two notebooks
- The lookup is O(n), so sort the minutes first
! On the input 3, 3 with target 6 the wrong version returns position 0 twice, because the entry the check finds is the one just written. It still passes every test where the two values differ, which is why the bug survives. Look first, store second.
? A session object is hashed on its minutes field, stored in a dict, and then its minutes change from 25 to 40. What does the dict do?
- Raises KeyError when the field changes
- Moves the entry to the slot for 40
- Returns the stored value for both 25 and 40, because equality still matches
+ Returns None for a lookup of 25 and None for a lookup of 40, and keeps the entry in memory
! The key sits in the slot for hash(25). A lookup for 25 finds a key that now claims to be 40 and does not match, and a lookup for 40 hashes elsewhere and finds nothing. Python gives no warning, and the entry is still there holding memory.
? A reader wants the topics touched this week once each, in the order they first touched them. Which choice does that, and why?
- A set alone, because a set keeps insertion order
- A sorted list alone, because sorting gives the order
+ A set for membership plus a list for order, because a set has no order to give you
- A dict of counts alone, because the counts give the order
! The set does the deduplication in one lookup per touch, and the list is what preserves the order, at O(k) extra space for k distinct topics. A set's iteration order is an accident of its hash table, so printing it is not the same as printing the order things happened in.
```
