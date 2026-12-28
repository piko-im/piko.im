title: What the trie costs, and what a sorted list would cost
slug: what-the-trie-costs
kind: reading
position: 6
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

The bill for a trie arrives in memory, and the trade is only worth making when you can name the prefix question you need answered.

| structure on 50,000 topics | bytes | bytes per topic |
|---|---|---|
| trie | 62,146,228 | 1,242 |
| set of the topics | 2,097,368 | 41 |
| sorted list of the topics | 400,056 | 8 |

The trie used 264,578 nodes, and most of that bill is the nodes rather than the keys: an empty dictionary costs 64 bytes and one holding a single key costs 232.

```python
import bisect

topics = ["ant", "antacid", "antler", "bat"]
lo = bisect.bisect_left(topics, "ant")
hi = bisect.bisect_left(topics, "anu")
print(topics[lo:hi])
```

That prints ['ant', 'antacid', 'antler']. Everything between the two positions starts with the prefix, and that is the third option: sort the topics once and use bisect.

> I measured the queries too. Five hundred two-letter prefixes took 0.00013 s against the trie at 50,000 topics and 0.988 s against a scan of the same list. The counting trie answered 500 counts in 0.00012 s, a sorted list with bisect took 0.00056 s, and the trie that walks its subtree per query took 0.03045 s.

For prefix questions a trie is thousands of times faster and thirty times larger, and a sorted list with bisect sits in the middle at eight bytes per topic.

Where you will see one: autocomplete, a spell checker, and a router matching an address against a table of prefixes.

Your topic list has 200 topics and never changes. Which of the three would you ship, and what would make you change your mind?
