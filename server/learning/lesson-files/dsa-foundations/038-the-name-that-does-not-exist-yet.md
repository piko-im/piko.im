title: The name that does not exist yet
slug: the-name-that-does-not-exist-yet
kind: quiz
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: from-a-problem-to-steps
unit_title: FROM A PROBLEM TO STEPS
unit_position: 2
unit_level: beginner

Margin prints the week total at the end. Here is the version written in a hurry, with the print above the line that fills the variable.

```python
print(total)
a = 4
b = 7
total = a + b
```

Python stops on the first line. The file name in your traceback will be whatever you called your file.

```text
  File "total.py", line 1, in <module>
    print(total)
NameError: name 'total' is not defined
```

The traceback names the line and the name, and the fix is to move the print below the assignment. In C the same mistake prints whatever was in that memory, which is worse, because the number looks real and nobody notices.

The habit that prevents both: a variable is created by the line that assigns it, and nothing above that line can read it. Read a program top to bottom once and mark every name at the moment it comes into existence.

Three questions follow, and the traceback above answers all three.

```quiz
? Which line does Python report as the error?
+ Line 1, the print
- Line 3, where b is assigned
- Line 4, where total is assigned
- The last line of the file
! The error happens where the name is read, and the first line is the first place total is used.
? What fixes the program?
- Renaming total
+ Moving the print below the line that assigns total
- Putting the print inside a function
- Adding a semicolon after the print
! The name has to exist before it is read, and the line that assigns it is the line that creates it.
? In C, what would the same program print?
- The same NameError
- Always 0
+ Whatever was in that memory
- Nothing at all
! C does not check the name before use, so it reads the memory the variable would have occupied, and the number can look plausible.
```
