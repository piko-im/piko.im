title: Strings are arrays you cannot write to
slug: strings-are-arrays-you-cannot-write-to
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: arrays-and-strings
unit_title: ARRAYS AND STRINGS
unit_position: 6
unit_level: beginner

I am Aryan. This is the shortest lesson in the chapter, because a string has only one rule that matters for cost.
A Python str is a sequence of characters stored contiguously, and it is immutable. Reading s[i] is constant time for the same address reason as a list, one multiply and one add. Writing is not on offer.
```python
s = "abc"
s[0] = "b"   # TypeError: 'str' object does not support item assignment
```
Every operation that looks like a change builds a new string, so the rest of the cost table follows from that one property.
| operation on a str | | cost | |
|---|---|
| s[i] | | O(1) | |
| s[i:j] | | O(j - i) | |
| s1 + s2 | | O(len(s1) + len(s2)) | |
| "x" in s | | O(n) on average | |
| "".join(parts) | | O(total length) | |
| s.upper(), s.replace(a, b) | | O(n) | |
> Slicing a string is a copy, and a copy of k characters costs k, which is why a slice inside a loop is the same bug as an insert at the front.
Why have a string type at all, when an array of characters would do? Because the property that annoys you at the moment of the TypeError is the one that makes a string safe to pass around, hash and share without copying it first.
Write a function that takes a string and returns a new string with every vowel replaced by a dash, leaving the original untouched. Time it on a string of 10,000 characters, then write the version that collects the pieces in a list and joins them once, and time that too. Write down both numbers and which one you would ship.
