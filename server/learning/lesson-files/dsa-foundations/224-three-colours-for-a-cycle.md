title: Three colours for a cycle
slug: three-colours-for-a-cycle
kind: reading
position: 10
track: dsa-foundations
track_title: DSA Foundations
unit: graphs-and-traversal
unit_title: GRAPHS AND TRAVERSAL
unit_position: 18
unit_level: beginner

Give each node one of three states. White means untouched. Grey means on the path you are currently walking. Black means finished, everything below it explored. A grey neighbour is an edge back into the path you are standing on, which is a cycle. A black neighbour is an edge into finished business, which in a directed graph is allowed.

```python
def has_cycle(graph):
    WHITE, GREY, BLACK = 0, 1, 2
    colour = {u: WHITE for u in graph}
    def visit(u):
        colour[u] = GREY
        for v in graph[u]:
            if colour.get(v, WHITE) == GREY:
                return True
            if colour.get(v, WHITE) == WHITE and visit(v):
                return True
        colour[u] = BLACK
        return False
    return any(colour[u] == WHITE and visit(u) for u in graph)

print(has_cycle({0: [1], 1: [2], 2: [0]}))
print(has_cycle({0: [1], 1: [2], 2: []}))
print(has_cycle({0: [1, 2], 1: [2], 2: []}))
```

```
True
False
False
```

Now the version with a plain boolean, which returns the wrong answer without complaining.

```python
def wrong_has_cycle(graph):
    seen = set()
    def visit(u):
        seen.add(u)
        for v in graph[u]:
            if v in seen:
                continue
            if visit(v):
                return True
        return False
    for u in graph:
        if u not in seen and visit(u):
            return True
    return False

print(wrong_has_cycle({0: [1], 1: [2], 2: [0]}))
print(wrong_has_cycle({0: [1, 2], 1: [2], 2: []}))
```

```
False
False
```

The first graph is a cycle, and this says there is none. The walk goes 0, then 1, then 2, and at 2 it looks at 0, sees 0 in the set, and moves on. A set cannot tell already finished from currently open, so the one edge that closes the cycle is exactly the edge it skips. The second graph has no cycle, so it is right there, which is why this version passes half its tests.

The rule: a boolean per node answers reachability. A cycle needs a state per node, and three states are the cheapest state that works.
