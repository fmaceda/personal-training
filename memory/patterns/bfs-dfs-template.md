# BFS / DFS Templates

**Type**: Pattern  
**Referenced by**: graphs, trees, algorithms, data-structures

---

## When to Use What

| Goal | Prefer |
|---|---|
| Shortest path (unweighted) | BFS |
| Level-order traversal | BFS |
| Explore all paths / exhaustive search | DFS |
| Topological sort | DFS |
| Cycle detection | DFS |
| Connected components | Either |
| Maze / grid traversal (shortest) | BFS |

---

## BFS Template
```python
from collections import deque

def bfs(graph, start):
    visited = set([start])
    queue = deque([start])
    distance = {start: 0}

    while queue:
        node = queue.popleft()

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                distance[neighbor] = distance[node] + 1
                queue.append(neighbor)

    return distance
```
**Key**: Use a `deque` for O(1) popleft. Mark visited **when enqueuing** (not when processing) to avoid re-adding.

---

## DFS Template (Iterative)
```python
def dfs(graph, start):
    visited = set()
    stack = [start]

    while stack:
        node = stack.pop()
        if node in visited:
            continue
        visited.add(node)

        for neighbor in graph[node]:
            if neighbor not in visited:
                stack.append(neighbor)
```

## DFS Template (Recursive)
```python
def dfs(graph, node, visited=None):
    if visited is None:
        visited = set()
    visited.add(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)
```

---

## Tree-Specific Traversals
```python
# Inorder (Left → Root → Right) — gives sorted order for BST
def inorder(root):
    if not root: return
    inorder(root.left)
    process(root.val)
    inorder(root.right)

# Level-order (BFS on tree)
def level_order(root):
    if not root: return []
    queue = deque([root])
    result = []
    while queue:
        level = []
        for _ in range(len(queue)):       # process one level at a time
            node = queue.popleft()
            level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(level)
    return result
```

---

## Grid BFS Template
```python
def bfs_grid(grid, start_r, start_c):
    rows, cols = len(grid), len(grid[0])
    visited = set([(start_r, start_c)])
    queue = deque([(start_r, start_c, 0)])   # (row, col, distance)
    directions = [(0,1),(0,-1),(1,0),(-1,0)]

    while queue:
        r, c, dist = queue.popleft()
        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in visited:
                if grid[nr][nc] != 'WALL':
                    visited.add((nr, nc))
                    queue.append((nr, nc, dist + 1))
```

---

## Complexity
- Time: O(V + E) — each vertex and edge visited once
- Space: O(V) — visited set + queue/stack
