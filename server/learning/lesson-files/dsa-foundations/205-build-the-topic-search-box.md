title: Build the topic search box
slug: build-the-topic-search-box
kind: code
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

Margin's topic search box answers as the reader types. The program reads how many topics there are, then the topics, then how many queries, then one query per line. For each query print word when it is one of the topics, prefix when some topic starts with it, and no when nothing does.

One worked example. This input:

```
4
cat car cart dog
3
car
ca
cats
```

prints this:

```
word
prefix
no
```

The mistake to avoid is answering word with the path existing. A path can exist because some longer word passed through it, so ca has a path and is not a topic. Without a mark at the end of a word, every prefix of every topic reports itself as a topic, and the bug hides until a topic is a prefix of another one.

```problem
slug: topic-search-box
title: Topic search box
difficulty: medium
topic: arrays
time_limit_sec: 2
memory_mb: 256
```

```statement
The first line holds n, the number of topics, between 1 and 16. The second line holds n topics separated by single spaces, each made of lowercase letters a to z and between 1 and 20 characters long. The third line holds q, the number of queries, between 1 and 5. Then q lines follow, one query per line, each a lowercase string of up to 20 characters, and a query may be shorter than any topic or longer than all of them.

For each query print one line: word when the query is exactly one of the topics, prefix when at least one topic starts with the query but the query is not a topic, and no when no topic starts with it.
```

```solution python
import sys

def main():
    lines = [ln.strip() for ln in sys.stdin.read().split("\n")]
    idx = 0
    n = int(lines[idx]); idx += 1
    words = lines[idx].split() if n else []
    idx += 1
    q = int(lines[idx]); idx += 1
    queries = []
    for _ in range(q):
        queries.append(lines[idx]); idx += 1
    root = {}
    for w in words:
        node = root
        for ch in w:
            node = node.setdefault(ch, {})
        node["#"] = True
    out = []
    for word in queries:
        node = root
        found = True
        for ch in word:
            if ch not in node:
                found = False
                break
            node = node[ch]
        if not found:
            out.append("no")
        elif "#" in node:
            out.append("word")
        else:
            out.append("prefix")
    print("\n".join(out))

main()
```

```test sample
4
cat car cart dog
3
car
ca
cats
--- expected
word
prefix
no
```

```test sample
1
do
2
do
d
--- expected
word
prefix
```

```test sample
3
cat car cart
2
card
c
--- expected
no
prefix
```

```test hidden
3
cat cat car
2
cat
ca
--- expected
word
prefix
```

```test hidden
2
ab abc
2
ab
abc
--- expected
word
word
```

```test hidden
2
z zz
2
zz
z
--- expected
word
word
```

```test hidden
1
abcdefghij
2
abcdefghijk
abcdefghij
--- expected
no
word
```

```test hidden
3
ant antler antacid
3
antler
anta
antlerx
--- expected
word
prefix
no
```

```test hidden
1
margin
2
mar
m
--- expected
prefix
prefix
```

```test hidden
16
ant antler antacid bat batch batter cat car cart card care dog dorm do margin mark
5
ant
bat
car
zzz
marginal
--- expected
word
word
word
no
no
```

```hint
Walk the query one character at a time and stop the moment a character has no edge. That part answers no.
```

```hint
The other two answers come from the node you land on. What could be sitting in that node that tells you a word ends exactly there?
```

```hint
A topic can be a prefix of another topic, so the mark at the end and the existence of children are two different facts about the same node.
```
