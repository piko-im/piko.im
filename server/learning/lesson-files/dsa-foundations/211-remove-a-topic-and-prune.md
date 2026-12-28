title: Remove a topic and give the memory back
slug: remove-a-topic-and-prune
kind: code
position: 7
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

Margin lets the reader delete a topic, and the trie has to give the memory back rather than leave the path behind. The program reads how many topics there are, then the topics, then how many deletions, then one word per deletion, then how many prefixes, then one prefix per line. A deletion of something absent changes nothing. For each prefix print how many remaining topics start with it.

One worked example. This input:

```
8
cat car cart card care dog dorm do
1
cart
2
car
do
```

prints this:

```
3
3
```

The mistake to avoid is deleting the mark and stopping there. The counts along the path stay too high and the nodes stay in memory, so the structure keeps growing while the answers slowly go wrong. The other mistake is pruning too eagerly: a node is only removable when nothing passes through it any more, which is what its count is for.

```problem
slug: remove-topic-and-prune
title: Remove a topic and prune the trie
difficulty: hard
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics, between 0 and 16. The second line holds n distinct topics separated by single spaces, each made of lowercase letters a to z and between 1 and 20 characters long, and it is empty when n is 0. The third line holds m, the number of deletions, between 0 and 3. Then m lines follow, one word per line, each a lowercase string of up to 20 characters, and a word may not be present. Then one line holds q, between 1 and 3, and q lines follow with one prefix per line.

For each prefix print, on its own line, how many of the remaining topics start with it.
```

```solution python
import sys

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    idx = 0
    n = int(lines[idx]); idx += 1
    words = lines[idx].split() if n else []
    idx += 1
    m = int(lines[idx]); idx += 1
    dels = [lines[idx + i] for i in range(m)]
    idx += m
    q = int(lines[idx]); idx += 1
    queries = [lines[idx + i] for i in range(q)]

    root = {"count": 0}

    def insert(w):
        node = root
        node["count"] += 1
        for ch in w:
            node = node.setdefault(ch, {"count": 0})
            node["count"] += 1
        node["#"] = True

    def delete(w):
        node = root
        for ch in w:
            if ch not in node:
                return
            node = node[ch]
        if "#" not in node:
            return
        del node["#"]
        node = root
        node["count"] -= 1
        for ch in w:
            child = node[ch]
            child["count"] -= 1
            if child["count"] == 0:
                del node[ch]
                return
            node = child

    for w in words:
        insert(w)
    for w in dels:
        delete(w)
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
1
cart
2
car
do
--- expected
3
3
```

```test sample
3
cat car cart
1
zz
2
ca
cart
--- expected
3
1
```

```test sample
1
margin
1
margin
1
mar
--- expected
0
```

```test hidden
2
a ab
1
ab
1
a
--- expected
1
```

```test hidden
2
x xy
2
x
xy
1
x
--- expected
0
```

```test hidden
3
ant antler antacid
1
antler
1
ant
--- expected
2
```

```test hidden
4
margin mark marker marked
1
mark
1
mark
--- expected
2
```

```test hidden
2
topic topical
1
topical
1
top
--- expected
1
```

```test hidden
1
abcdefghijklmnopqrst
1
abcdefghijklmnopqrst
1
abcdefghijklmnopqrs
--- expected
0
```

```test hidden
16
ant antler antacid bat batch batter cat car cart card care dog dorm do margin mark
3
cart
bat
zz
3
car
ba
do
--- expected
3
2
3
```

```hint
Two things have to change on a delete: the mark at the end of the word, and the count at every node on the way there.
```

```hint
Walk back up the same path after you clear the mark. Which node can go, and what number tells you so?
```

```hint
A node stays as long as some other topic passes through it, and its count is exactly how many topics do. Zero means the whole branch below it is dead.
```
