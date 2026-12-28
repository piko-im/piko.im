title: The default that remembers
slug: the-default-that-remembers
kind: quiz
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

A default argument is built once, when the def line runs, and it is stored on the function object. Every call that leaves the argument out is handed that same object:

```python
def append_to(x, acc=[]):
    acc.append(x)
    return acc
print(append_to(1))
print(append_to(2))
```

```text
[1]
[1, 2]
```

Nobody asked for the second line. The function is correct about its own contract and the contract is the bug. The fix is to build the list inside the call and use None as the signal that nothing was passed, which is safe because no caller can want to append to None.

dict.fromkeys has the same shape. One value is built and put under every key:

```python
d = dict.fromkeys(["a", "b"], [])
d["a"].append(1)
print(d)
```

```text
{'a': [1], 'b': [1]}
```

> A default that is mutable is built once. A default that is None costs two lines and keeps each call separate.

```quiz
? def append_to(x, acc=[]) appends and returns acc. After three calls that each leave acc out, what does append_to.__defaults__ hold?
+ ([1, 2, 3],)
- ([],)
- ([3],)
- None
! The one list built at the def line is still on the function, and all three calls appended to it.
? Why does the version with acc=None build a fresh list for each call?
- None is replaced by an empty list before the function runs
- Python resets default arguments on every call
+ the function builds a list inside the call whenever acc is None
- the return statement creates a new list
! The list is created by the code inside the call, so each call that passes None gets its own.
? d = dict.fromkeys(["a", "b"], []), then d["a"].append(1). What is d["b"]?
- []
- None
- KeyError
+ [1]
! One list was built and given to both keys, so appending through one key shows under the other.
```
