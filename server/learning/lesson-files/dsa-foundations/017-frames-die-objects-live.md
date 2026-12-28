title: Frames die, objects live
slug: frames-die-objects-live
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

Every call gets a frame: its local names, its arguments, and the line to resume at. The frame dies when the call returns. The objects it pointed at die when nothing refers to them any more. That one sentence is the memory model this chapter needs.

```python
def make():
    local = [1, 2, 3]
    return local
x = make()
print(x)
print(local)
```

```text
[1, 2, 3]
NameError: name 'local' is not defined. Did you mean: 'locals'?
```

The second line is the last line of the traceback. local is gone when make returns, and the list is not, because x still refers to it.

> A leak in Python does not look like a missing free. It looks like a container that quietly keeps everything you ever put in it.

del removes a name, not an object:

```python
a = [1, 2, 3]
b = a
del a
print(b)
```

```text
[1, 2, 3]
```
