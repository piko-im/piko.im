title: Four questions about the trade
slug: four-questions-about-the-trade
kind: quiz
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: tries
unit_title: TRIES
unit_position: 17
unit_level: beginner

Everything in this chapter comes down to four facts, and the questions below check them.

A lookup answers with the node it lands on. If nothing at that node records where a word stops, the answer is yes for every prefix of every topic, because the path exists and the path is all the broken version can see.

The memory numbers are the price. On 50,000 topics the trie took 62,146,228 bytes, a set of the same topics took 2,097,368, and a sorted list took 400,056, which is eight bytes per topic.

Building is the other trap. The same 500 queries took 53.9 s when the trie was rebuilt before each one and 0.00013 s when it was built once.

The last fact is about key length. A trie walks one step per character, and a balanced search tree compares about log n times. With a million eight-character keys that is 8 against 20, and the trie wins. With two-hundred-character keys it is 200 against 20, and the trie loses badly.

```quiz
? A trie holds cat and car. Its search returns True whenever the path for the word exists, and it has no end marker. What does search("ca") return?
- False, because ca was never inserted as a word
+ True, because the path c-a exists and nothing at its end records where a word stops
- True, because ca is a prefix of both stored words
- It raises a KeyError on the missing child
! The walk succeeds, and that is all this version can check. The end marker exists precisely to tell a word apart from a path through it.
? The same 50,000 topics are stored three ways. The trie took 62,146,228 bytes, a set took 2,097,368 bytes, and a sorted list took 400,056 bytes. Which is smallest?
- The trie
- The set
- All three are about the same
+ The sorted list
! Eight bytes per topic against forty-one for the set and 1,242 for the trie. The sorted list is the cheapest by a wide margin, and it still answers prefix questions with bisect.
? A program rebuilds its trie before every prefix query. Five hundred queries took 53.9 s. Built once, the same five hundred took 0.00013 s. What is the fix?
+ Build the trie once, keep it, and update it when the topic list changes
- Replace the trie with a set
- Sort the results before printing them
- Query with shorter prefixes
! Building is one pass over every character of every topic. Paying it once is invisible and paying it per query is fatal, and nothing about the structure changes.
? For the same keys, when does a balanced search tree beat a trie?
- When the keys are short
- When the alphabet is small
+ When the keys are very long, because the tree compares about log n times while the trie walks every character
- Never, a trie always wins
! A trie costs one step per character and a balanced tree costs about log n comparisons. For eight-character keys the trie wins, and for two-hundred-character keys the tree wins with the same data.
```
