title: How many topics start with what you typed
slug: how-many-topics-start-with-it
kind: code
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

Margin shows a number next to the search box: how many topics start with what the reader has typed so far. The program reads how many topics there are, then the topics, then how many prefixes, then one prefix per line. Print the count for each prefix on its own line.

One worked example. This input:

```
8
cat car cart card care dog dorm do
3
ca
car
z
```

prints this:

```
5
4
0
```

The mistake to avoid is storing the count only at the node where a word ends. That number is 1 for every word, which is not what the search box needs. The count that answers the question is the one kept at every node on the way past, incremented once per word that walks through it.

```problem
slug: count-topics-with-prefix
title: Count topics with a prefix
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics, between 1 and 16. The second line holds n distinct topics separated by single spaces, each made of lowercase letters a to z and between 1 and 20 characters long. The third line holds q, between 1 and 3. Then q lines follow, one prefix per line, each a lowercase string of up to 20 characters.

For each prefix print, on its own line, how many topics start with it.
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
    root = {"count": 0}
    for w in words:
        node = root
        node["count"] += 1
        for ch in w:
            node = node.setdefault(ch, {"count": 0})
            node["count"] += 1
        node["#"] = True
    out = []
    for p in queries:
        node = root
        for ch in p:
            if ch not in node:
                node = None
                break
            node = node[ch]
        out.append(str(node["count"] if node else 0))
    print("\n".join(out))

main()
```

```test sample
8
cat car cart card care dog dorm do
3
ca
car
z
--- expected
5
4
0
```

```test sample
3
cat car cart
3
c
cart
care
--- expected
3
1
0
```

```test sample
1
margin
1
mar
--- expected
1
```

```test hidden
2
a ab
1
a
--- expected
2
```

```test hidden
1
abcdefghijklmnopqrst
1
abcdefghijklmnopqrs
--- expected
1
```

```test hidden
3
ant antler antacid
2
ant
antacidx
--- expected
3
0
```

```test hidden
4
margin mark marker marked
2
mark
markedx
--- expected
3
0
```

```test hidden
5
apple apricot avocado banana blueberry
2
a
b
--- expected
3
2
```

```test hidden
2
topic topical
1
topical
--- expected
1
```

```test hidden
16
ant antler antacid bat batch batter cat car cart card care dog dorm do margin mark
3
ba
car
dorm
--- expected
3
4
1
```

```hint
Walk to the node for the prefix. If the walk dies, the answer is zero, and that is the easy half.
```

```hint
The number you need is not a count of children and not a mark. It is how many words passed through this node on their way down.
```

```hint
Add one to every node on a word's path as you insert it, starting at the root, and the answer becomes one lookup.
```
