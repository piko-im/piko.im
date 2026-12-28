title: The topic list that answers while you type
slug: the-topic-list-that-answers
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

I'm Pranjal. Margin searches the reader's own topic list as they type. A trie is built for exactly that question.

Start at an empty root and read a word one character at a time. If the edge exists, walk it. If it does not, draw it and walk the new one. When the word ends, leave a mark at that node saying a word stops here.

```python
t = {}
for w in ["cat", "car", "cart", "dog"]:
    node = t
    for ch in w:
        node = node.setdefault(ch, {})
    node["#"] = True
print(t)
```

That prints {'c': {'a': {'t': {'#': True}, 'r': {'#': True, 't': {'#': True}}}}, 'd': {'o': {'g': {'#': True}}}}.

| word added | nodes in the trie |
|---|---|
| cat | 4 |
| car | 5 |
| cart | 6 |
| card | 7 |
| care | 8 |
| dog | 11 |
| dorm | 13 |
| do | 13 |

The last row is the one to sit with. do added no node at all, because both of its characters were already on the path to dog and dorm, so the walk created nothing and only put a mark at the end.

An insert or a lookup costs one step per character of the word, and the number of words already stored does not appear in that cost.
