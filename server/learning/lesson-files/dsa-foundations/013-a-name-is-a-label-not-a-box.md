title: A name is a label, not a box
slug: a-name-is-a-label-not-a-box
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: the-machine-under-the-code
unit_title: THE MACHINE UNDER THE CODE
unit_position: 1
unit_level: beginner

You write a function that sorts a list of scores, call it on the list you were given, then print the original to show you left it alone. It comes out sorted. Nothing crashes. Two hours later the person who gave you the list asks why the order changed.

The second one is a 3 by 3 board. You put a mark in the top left corner, print the board, and three cells are marked. You wrote one mark.

Both are the same fact about Python, and it is not about lists or grids. It is about what a name is.

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a, b, a is b)
```

```text
[1, 2, 3, 4] [1, 2, 3, 4] True
```

A name is not a box that holds a value. It is a label on an object, and two labels can sit on the same object. The is operator asks whether two names point at the same object. The == operator asks whether their values are equal. Use == for values and is only for None, because there is exactly one None and every other comparison is a question about a value.

> Python keeps one object for every integer from -5 to 256, so two 256s are the same object and two 257s are not. That is the interpreter's doing, not a rule of the language.
