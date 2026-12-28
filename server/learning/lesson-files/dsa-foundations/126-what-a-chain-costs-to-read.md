title: What a chain costs to read
slug: what-a-chain-costs-to-read
kind: quiz
position: 3
track: dsa-foundations
track_title: DSA Foundations
unit: linked-lists
unit_title: LINKED LISTS
unit_position: 9
unit_level: beginner

A chain has no index and no stored length, and the first time I wrote one I kept looking for the length field. The head is the whole list. Hand someone the head and they hold every node. Hand them a node from the middle and they hold the tail of it and nothing else. That is why a function which changes the list returns the new head, and why the dummy node goes in front.

Access is the other half of the trade.

| operation | array | chain |
|---|---|---|
| read the i-th item | O(1) | O(i) |
| insert at the front | O(n) | O(1) |
| find a value | O(n) | O(n) |

Reading position i costs i pointer moves, because no arithmetic gets you there. Inserting at the front costs one allocation and two pointer writes. Everything in this chapter sits inside that gap. The two speeds are the exception: two pointers moving at different rates answer questions that look like they need a stored length, and they do it without one.

```quiz
? A function inserts a node at the front of a chain and returns nothing. What has the caller lost?
- the last node
- the stored length
+ the new node, because the old head does not lead to it
- nothing, every value is still in the chain
! The new node became the head. The caller still holds the old head, which no longer leads to the new node, so the node that was just created cannot be reached.
? `delete_value` with a dummy node returns `dummy.next` instead of `head`. Why?
+ because `head` may be the node that was deleted
- because `dummy.next` is always the original head
- because a local variable cannot be returned
- because the dummy node stores the length
! The dummy sits in front of the real head, so `dummy.next` is whatever the head became. If the head held the deleted value, `head` still points at the node that is no longer in the chain.
? Reading the 500th node of a chain costs about how much?
- one comparison
+ 500 pointer moves
- 1000 pointer moves
- twenty comparisons, by halving
! Position i costs i pointer moves, since each step follows one next pointer and there is no arithmetic that lands on a slot directly.
```
