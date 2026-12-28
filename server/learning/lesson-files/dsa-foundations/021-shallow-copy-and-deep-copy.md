title: Shallow copy and deep copy
slug: shallow-copy-and-deep-copy
kind: reading
position: 8
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

A slice copies one level. That is enough when the list holds numbers and not enough when it holds lists.

```python
import copy
inner = [1, 2]
a = [inner, inner]
b = copy.copy(a)
b[0].append(3)
print(a)
```

```text
[[1, 2, 3], [1, 2, 3]]
```

copy.copy built a new outer list and put the same inner lists in it, so changing through b changed the object a also refers to. There is only one inner list. copy.deepcopy builds new copies of everything, and it costs you the whole tree.

> Know which copy you asked for and say why in a comment. A shallow copy is cheaper and it shares. A deep copy is not, and it does not.
