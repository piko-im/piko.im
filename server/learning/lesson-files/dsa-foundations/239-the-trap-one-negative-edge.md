title: The trap: one negative edge
slug: the-trap-one-negative-edge
kind: reading
position: 9
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Dijkstra assumes that a settled topic's cost is final. One negative edge breaks that assumption, and nothing raises, warns or looks wrong.

Margin has no negative hours, and real graphs do: a refund, a discount, a currency exchange, a route that pays you back. The proof from the second lesson needed weights that are never negative, and that phrase is the load-bearing one. A settled node can be made cheaper afterwards by an edge the algorithm has already walked past.

```python
edges = [(0, 1, 1), (0, 2, 2), (2, 1, -2), (1, 3, 1)]
dist = [0, float("inf"), float("inf"), float("inf")]
for _ in range(3):
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            dist[v] = dist[u] + w
print(dist)
# [0, 0, 2, 1]
```

> On the same graph Dijkstra prints [0, 0, 2, 2]. Two is wrong, and the list still looks reasonable.

Relaxing every edge, over and over, until nothing improves, is the slow fix: Bellman-Ford. It costs V times E, and it has a second use. One more pass over the edges after the last round detects a cycle whose total is negative, which means no cheapest route exists at all, because going round again is always cheaper.

That is the case where the honest answer is a refusal. Aryan's line for it: when the graph can pay you to go round in circles, there is no shortest path, and the function should say so rather than return a number.

Your turn: change the -2 to 0 and check that the two algorithms now agree, then change it to -5 and work out what Bellman-Ford prints and why. Write down the pass where the numbers start falling and the pass that catches the cycle. Ten minutes with a pencil.
