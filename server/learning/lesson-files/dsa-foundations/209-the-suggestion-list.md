title: The suggestion list under the search box
slug: the-suggestion-list
kind: code
position: 5
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

Margin shows the matching topics under the search box, in alphabetical order, and it builds the list from the trie rather than scanning every topic. The program reads how many topics there are, then the topics, then how many prefixes, then one prefix per line. For each prefix print the matching topics on one line, sorted, separated by single spaces, and print an empty line when nothing matches.

One worked example. This input:

```
8
cat car cart card care dog dorm do
2
car
do
```

prints this:

```
car card care cart
do dog dorm
```

The mistake to avoid is building the trie again for every query. Building is one pass over every character of every topic, which is invisible once and fatal in a loop: rebuilt before each of 500 queries it took 53.9 s here, and built once it took 0.00013 s for the same 500.

```problem
slug: topic-suggestion-list
title: Topic suggestion list
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics, between 1 and 16. The second line holds n distinct topics separated by single spaces, each made of lowercase letters a to z and between 1 and 20 characters long. The third line holds q, between 1 and 3. Then q lines follow, one prefix per line, each a lowercase string of up to 20 characters.

For each prefix print the topics that start with it, in alphabetical order, on one line with single spaces between them. Print an empty line when no topic matches.
```

```solution python
import sys

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    idx = 0
    n = int(lines[idx]); idx += 1
    words = lines[idx].split()
    idx += 1
    q = int(lines[idx]); idx += 1
    queries = [lines[idx + i] for i in range(q)]
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["#"] = True
    out = []
    for p in queries:
        node = root
        for ch in p:
            if ch not in node:
                node = None
                break
            node = node[ch]
        found = []
        if node:
            stack = [(node, p)]
            while stack:
                cur, path = stack.pop()
                if "#" in cur:
                    found.append(path)
                for ch, child in cur.items():
                    if ch != "#":
                        stack.append((child, path + ch))
        out.append(" ".join(sorted(found)))
    print("\n".join(out))

main()
```

```test sample
8
cat car cart card care dog dorm do
2
car
do
--- expected
car card care cart
do dog dorm
```

```test sample
3
cat car cart
2
ca
car
--- expected
car cart cat
car cart
```

```test sample
1
margin
1
mar
--- expected
margin
```

```test hidden
2
a ab
1
a
--- expected
a ab
```

```test hidden
5
apple apricot avocado banana blueberry
2
a
b
--- expected
apple apricot avocado
banana blueberry
```

```test hidden
3
ant antler antacid
1
ant
--- expected
ant antacid antler
```

```test hidden
4
margin mark marker marked
1
mark
--- expected
mark marked marker
```

```test hidden
2
topic topical
1
topical
--- expected
topical
```

```test hidden
1
margin
1
x
--- expected

```

```test hidden
16
ant antler antacid bat batch batter cat car cart card care dog dorm do margin mark
3
bat
car
do
--- expected
bat batch batter
car card care cart
do dog dorm
```

```hint
Walk to the node for the prefix first. Everything you need is below it, and nothing above it matters.
```

```hint
The walk down a subtree has to carry the characters it has passed, because the node itself does not hold the word.
```

```hint
Collect every marked node below the prefix node, then sort the result. The sort is the cheap part.
```
