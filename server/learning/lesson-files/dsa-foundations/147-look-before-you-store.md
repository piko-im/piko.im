title: Look before you store
slug: look-before-you-store
kind: reading
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: hashing
unit_title: HASHING
unit_position: 11
unit_level: beginner

Margin's pair check asks one question per session: has its partner already gone past? I wrote that check the tidy way first, writing each session into the notebook and then asking whether its partner was there. It printed the same position twice on the first week where one length appeared in two sessions.

```python
def pair_wrong(minutes, target):
    seen = {}
    for i, x in enumerate(minutes):
        seen[x] = i
        if target - x in seen:
            return (seen[target - x], i)
    return None

print(pair_wrong([3, 3], 6))
print(pair_wrong([2, 7, 11, 15], 9))
```

That prints (0, 0) then (0, 1). The first line hands back position 0 twice, because the value was written down before the check and the check then finds the entry it just wrote. The second line is correct, and that is what keeps the bug alive: it passes every test where the two minutes differ.

> I only found this in my own check because one week had two three-minute sessions in it. Every earlier week had distinct lengths, so every earlier week passed.

The rule outgrows this problem. When a map holds things you have already processed, add to it after you look, never before. One sentence, and it prevents a family of bugs rather than one.

Margin's pair check, on paper: take the week 6, 4, 11, 9 with a target of 13 and write the notebook after each session, saying what the check asks before it writes. Then run the wrong version on the week 6, 7 with a target of 13 and say which output line would have told you the order was backwards. Finish by writing the rule in your own words and naming a second problem it would fix.
