title: A weight changes the question
slug: a-weight-changes-the-question
kind: reading
position: 0
track: dsa-foundations
track_title: DSA Foundations
unit: shortest-paths
unit_title: SHORTEST PATHS
unit_position: 19
unit_level: beginner

Margin's topics carry a number: how many hours the reader thinks a topic will take. The moment an edge has a number on it, the shortest path stops being the one with the fewest edges.

Five topics, hours on the arrows. Topic 0 to 1 costs 10, 0 to 2 costs 1, 2 to 3 costs 1, and 1 to 3 costs 10. Count the hops: 0 to 1 to 3 is two hops. Add the hours: twenty. The other way is three hops and three hours.

```python
route_a = [10, 10]      # 0 to 1 to 3
route_b = [1, 1, 1]     # 0 to 2 to 3
print(len(route_a), sum(route_a), len(route_b), sum(route_b))
# 2 20 3 3
```

> I am Aryan, and I count relaxations in this chapter, not seconds: one edge examined, one addition, one comparison, one possible write.

Breadth-first hands you the two-hop answer, and that is twenty hours for a reader who asked for three. Nothing about that walk is broken. It answers fewest edges, and the two answers only agree when every edge costs the same.

What you need instead is relaxation: keep a best-known cost for every node, starting at infinity except the source at zero, and improve it whenever an edge allows. Every algorithm in this chapter is that loop, and what separates them is the order the edges get relaxed in.

Your turn: change the first edge from 10 to 1 and work out which route is cheapest now, on paper, before you run anything. Then say whether the fewest-hops route and the cheapest route are the same one, and why the answer changed when the picture did not.
