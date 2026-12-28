title: The copying nobody counts
slug: the-copying-nobody-counts
kind: reading
position: 13
track: dsa-foundations
track_title: DSA Foundations
unit: cost-and-complexity
unit_title: COST AND COMPLEXITY
unit_position: 4
unit_level: beginner

```python
def join_words(words):
    out = ""
    for w in words:
        out = out + w + " "
    return out

print(repr(join_words(["one", "two", "three"])))
```

```text
'one two three '
```

There is a space at the end, and repr is how you see it. That is one bug, and it is the small one. The expensive one needs a counter, because the output looks right.

```python
def join_words_counted(words):
    out = ""
    copied = 0
    for w in words:
        copied += len(out) + len(w) + 1
        out = out + w + " "
    return out, copied

print(join_words_counted(["one", "two", "three"]))
```

```text
('one two three ', 26)
```

Fourteen characters of answer, twenty-six characters written, because every pass copies everything that came before it. At ten words of four letters the loop writes 275 characters, at a hundred it writes 25,250, and at a thousand it writes 2,502,500. Ten times the words, a hundred times the copying.

```python
print(repr(" ".join(["one", "two", "three"])))
```

```text
'one two three'
```

I write the join every time, because it writes each character once: the cost is L, the length of the answer, not n, the number of words. The loop is O(n times L), which for words of similar length is O(L squared). Writing O(n) there would have missed the whole problem.

Take a string you build with + inside a loop, count the characters written, and compare that with the length of the result.
