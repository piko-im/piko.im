title: Settle the closest node next
slug: settle-the-closest-node-next
kind: reading
position: 1
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

One word carries the algorithm: relaxation. Keep a best-known cost to every node, starting at infinity except the source at zero, and improve it whenever an edge allows.

The order is the whole trick: always take the unsettled node with the smallest known cost next. That cost is then final, because any other route would pass through a node that already costs at least as much, and weights are never negative. That phrase becomes a trap later in this chapter.

```python
dist = [0, 4, 1, 9]
for v, w in [(1, 2), (3, 5)]:      # relaxing node 2
    if dist[2] + w < dist[v]:
        dist[v] = dist[2] + w
print(dist)
# [0, 3, 1, 6]
```

> Aryan's phrase for the heap: a bag, not a set, because it keeps every copy you put in it.

Node 1 looked like a four from the source, and through node 2 it costs one plus two, so the four becomes a three. The cheapest route is not the earliest arrival, and that is the whole difference from the queue.

The heap holds a node more than once, because it has no idea that two entries mean the same node. That is why the code keeps a settled flag and skips a pop it has already handled. Cost: each edge is relaxed once and each heap operation costs about log V comparisons, so O((V + E) log V).

Your turn: write the four distances after each pop on paper, and put the heap contents in a column beside them. Then explain why the last pop cannot improve anything, using the sentence about nodes that already cost at least as much.
