import heapq

class CrowdPulseRouter:
    def __init__(self, graph):
        """
        graph: Dict mapping node_id -> {neighbor_id: base_distance}
        """
        self.graph = graph

    def calculate_edge_weight(self, source, target, current_density):
        """
        Dynamic weight function.
        Weight = Distance * (1 + DensityPenalty)
        DensityPenalty grows exponentially as density approaches 1.0.
        """
        base_dist = self.graph[source][target]
        # Density penalty multiplier: 1.0 (empty) to 20.0 (jammed)
        penalty = 1.0 + (current_density ** 2) * 19.0 
        return base_dist * penalty

    def find_optimal_path(self, start_node, end_node, live_densities):
        """
        Dijkstra with live density weights.
        live_densities: Dict node_id -> float [0.0 - 1.0]
        """
        queue = [(0, start_node, [])]
        visited = set()
        
        while queue:
            (cost, current, path) = heapq.heappop(queue)
            
            if current in visited:
                continue
                
            path = path + [current]
            visited.add(current)
            
            if current == end_node:
                return (cost, path)
                
            for neighbor, distance in self.graph[current].items():
                if neighbor not in visited:
                    # Lookup density for the edge (approx by target node density)
                    density = live_densities.get(neighbor, 0.0)
                    weight = self.calculate_edge_weight(current, neighbor, density)
                    heapq.heappush(queue, (cost + weight, neighbor, path))
                    
        return None

# Rerouting Frequency Logic
# 1. Recalculate paths every 30 seconds.
# 2. Use a "Hysteresis Threshold" (e.g. 15%): Only suggest a new route 
#    if the new path is significantly faster than the current one to avoid 
#    user confusion from frequent route changes.
