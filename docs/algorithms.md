# Algorithm notes

## Shortest-path methods

| Method            | Edge weights    | Guarantees shortest path?                    | Notes                                                   |
| ----------------- | --------------- | -------------------------------------------- | ------------------------------------------------------- |
| BFS               | Equal           | Yes                                          | Good for unweighted graphs.                             |
| Dijkstra          | Nonnegative     | Yes                                          | Expands the lowest known cost first.                    |
| A*                | Nonnegative     | Yes, with an admissible heuristic            | Uses a goal-distance estimate to guide the search.      |
| Bellman–Ford      | Can be negative | Yes, if there is no reachable negative cycle | Handles negative edges, usually slower than Dijkstra.   |
| Floyd–Warshall    | Can be negative | Yes, if there is no negative cycle           | All-pairs shortest paths; suited to small dense graphs. |
| DFS               | Any             | No                                           | Useful for reachability and exploring paths.            |
| Greedy best-first | Any             | No                                           | Follows the heuristic and may miss the best path.       |

Uniform-cost search is Dijkstra's algorithm when searching for one goal and stopping when that goal is reached.


# Algorithms Overview

### Dijkstra’s Algorithm

- Dijkstra’s algorithm finds the shortest path from a start node to all other nodes in a weighted graph.
- It explores all possible paths systematically, always expanding the least-cost node first, and guarantees the shortest path.
- It does not use heuristics, so it works on any graph but can be slow for large graphs.

### A* Algorithm

- A* improves upon Dijkstra’s algorithm by using a heuristic function to estimate the distance to the goal.
- It combines this estimate with the actual cost to the current node, allowing it to focus on promising paths.
- This makes A* faster than Dijkstra’s for many problems, but its performance depends on the quality of the heuristic.

### Breadth-First Search (BFS)

- BFS explores all nodes at the current depth before moving to the next level.
- It is unweighted and guarantees the shortest path in graphs where all edges have the same weight.
- It is NOT suitable for weighted graphs.

### Depth-First Search (DFS)

- DFS explores as far as possible along each path before backtracking.
- It does not guarantee the shortest path and is not optimal for pathfinding but can be useful for exploring or checking graph connectivity.

### Greedy Best-First Search

- Greedy Best-First Search uses only the heuristic to choose which node to expand next.
- It focuses on the direction of the goal but does not guarantee the shortest path and can get stuck in suboptimal routes.

### Bellman-Ford Algorithm

- Bellman-Ford finds the shortest path from a start node to all other nodes, even with negative edge weights.
- It is slower than Dijkstra’s but works in situations where Dijkstra’s cannot, such as graphs with negative weights.

### Floyd-Warshall Algorithm

- Floyd-Warshall calculates shortest paths between all pairs of nodes in a graph.
- It is suitable for small, dense graphs but is computationally expensive and not used for single-source pathfinding.

### Uniform-Cost Search (UCS)

- UCS is similar to Dijkstra’s algorithm but focuses only on finding the shortest path to a specific goal node.
- It expands the least-cost node first and guarantees the shortest path, making it optimal but slower than A* for large graphs.


## Grid coordinates

Rows increase down the page; columns increase to the right. For x/y coordinates, x is horizontal (column) and y is
vertical (row). Keep one convention within a solution, and name row/column explicitly when a puzzle's wording differs.
