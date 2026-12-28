title: A graph you never built
slug: a-graph-you-never-built
kind: reading
position: 14
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Everything so far arrived as a graph. Here is a problem where nobody hands you one, and the walk is the same.

Two words are one step apart if you can change one letter and get the other. Hit and hot are one step apart. Hit and dot are two, through hot. Given a start word, an end word and a list of allowed words, how many words long is the shortest ladder from one to the other?

The graph has a node per allowed word and an edge between words one letter apart. You could build it, and on fifty thousand words that is a billion comparisons before the walk starts, so you generate a node's neighbours when you need them, trying all twenty-six letters at each position.

```python
from collections import deque

def ladder(begin, end, words):
    words = set(words)
    q = deque([(begin, 1)])
    seen = {begin}
    while q:
        word, d = q.popleft()
        if word == end:
            return d
        for i in range(len(word)):
            for ch in "abcdefghijklmnopqrstuvwxyz":
                nxt = word[:i] + ch + word[i+1:]
                if nxt in words and nxt not in seen:
                    seen.add(nxt)
                    q.append((nxt, d + 1))
    return 0

print(ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]))
print(ladder("hit", "cog", ["hot", "dot", "dog", "lot", "log"]))
```

```
5
0
```

Five counts the words in the ladder, both ends included. The other convention counts the four changes. A hidden test will use one of them, so read the statement twice, and pick a sentinel for no ladder that cannot be a real answer.
