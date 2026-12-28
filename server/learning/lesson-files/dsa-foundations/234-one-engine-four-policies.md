title: One engine, four policies
slug: one-engine-four-policies
kind: reading
position: 4
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Four shortest-path algorithms get taught as four separate things, which is why people cannot debug the one they memorised. They are one engine with four settings: keep a best-known cost per node and improve it whenever an edge allows.

What differs is the order the edges get relaxed in, and each order buys something and pays for it.

| algorithm | weights it allows | cost | use it when |
|---|---|---|---|
| BFS | all equal | O(V + E) | every step costs the same |
| Dijkstra | never negative | O((V + E) log V) | the default for weighted graphs |
| Bellman-Ford | negative allowed | O(V times E) | negative edges, or you need to detect a negative cycle |
| Floyd-Warshall | any, no negative cycle | O(V cubed) | all pairs at once, small graph |

```python
print("all equal:", all(w == 1 for w in [1, 1, 1, 1]))
print("never negative:", all(w >= 0 for w in [1, 0, 2, 1]))
# all equal: True
# never negative: True
```

> Aryan's test for a variant: if combining two numbers can only ever lose ground, the greedy order still holds.

In an interview, say which row you are in before you write a line: all weights one means the queue, never negative means the heap, any weight at all means the slow one.

Your turn: take the five-topic graph from the first lesson, set one edge weight to minus one, and say which row you are in now and what you would say out loud in an interview before writing any code.
