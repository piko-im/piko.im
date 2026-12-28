title: The interface sets the price
slug: the-interface-sets-the-price
kind: reading
position: 12
track: dsa-foundations
track_title: DSA Foundations
unit: what-a-data-structure-is
unit_title: WHAT A DATA STRUCTURE IS
unit_position: 3
unit_level: beginner

The day it matters is the day a correct program times out on one test case. The logic is right, the answer is right on your laptop, and the judge says no.

That is a data structure decision you made in the first ten minutes and never went back to. This chapter is about making that decision on purpose.

```python
import bisect
keys = [10, 20, 30, 40]
print(bisect.bisect_left(keys, 25))   # 2
print(keys[2])                        # 30
```

A sorted list can answer a question a set cannot: give me the smallest key at or above this one. The set answers is this key here with one hash and cannot answer that at all.

The sorted list pays for the extra power on every lookup, a few comparisons instead of one, and the bill arrives on the lookups that only ever ask is this here. Reaching for it because it feels more capable means paying on every call for a power you never use.

Choose the interface for the operation you actually run, and let the extra power cost somebody else's program.

Before you close this chapter, write the sentence you will carry out of it: you choose a structure by the operation you need to be cheap, not by the data you happen to have. Then write it again in your own words, with one example from your own code. If the two sentences disagree, keep the second one.
