# Density Estimation Algorithm Logic

This module describes the fusion of Wi-Fi probe data and camera frame analysis.

## 1. Background Subtraction & Human Counting (Camera)
Edge nodes use YOLOv8-tiny for object detection. However, to optimize for 50+ cameras, we use a hybrid approach:
- **Phase A: Motion Detection** (MOG2 Background Subtraction) to identify active zones.
- **Phase B: YOLO Inference** on active zones to count "person" classes.
- **Phase C: Perspective Transformation** to map pixel coordinates to a 2D ground plane (GeoJSON nodes).

## 2. Wi-Fi Probe Request Analysis
- Wi-Fi APs capture `(HashedMAC, RSSI, Timestamp)`.
- **Filtering:** Filter out static devices (staff, stationary kiosk tablets) by tracking MAC volatility.
- **Triangulation:** If a MAC is seen by 3+ APs, use trilateration; otherwise, map to the nearest AP based on Max RSSI.
- **Scaling Factor:** Total people = `DeviceCount * (1 / CaptureRate)`. (CaptureRate is estimated based on historical opt-in ratios).

## 3. Sensor Fusion Algorithm (Pseudocode)

```python
def estimate_zone_density(zone_id, camera_count, wifi_device_count):
    """
    Returns a unified density score [0.0 - 1.0] for a stadium node.
    """
    # 1. Normalize Camera Data (Ground Truth for local area)
    # Assume max_capacity for the zone is known
    capacity = STADIUM_METADATA[zone_id].capacity
    camera_density = camera_count / capacity
    
    # 2. Normalize Wi-Fi Data (Wider coverage, lower precision)
    # K is the observed ratio of people carrying active Wi-Fi devices
    K_FACTOR = 0.85 
    estimated_from_wifi = wifi_device_count / K_FACTOR
    wifi_density = estimated_from_wifi / capacity
    
    # 3. Weighted Fusion
    # If camera visibility is high, weight it more (C_WEIGHT)
    # If camera is obscured or missing, rely on Wi-Fi (W_WEIGHT)
    if camera_available(zone_id):
        C_WEIGHT = 0.7
        W_WEIGHT = 0.3
    else:
        C_WEIGHT = 0.0
        W_WEIGHT = 1.0
        
    fused_score = (camera_density * C_WEIGHT) + (wifi_density * W_WEIGHT)
    
    # 4. Hysteresis Smoothing
    # Prevent jitter in digital signage
    current_state = Redis.get(f"density:{zone_id}")
    smoothed_score = (fused_score * 0.2) + (current_state * 0.8)
    
    return min(1.0, smoothed_score)
```

## 4. Predicting Queue Times
Queue time `T_wait` is calculated using Little's Law: `L = λW`.
- `L` = Number of people in line (YOLO count).
- `λ` = Service rate (average departures per minute detected by camera exit-line crossing).
- `W` (Wait Time) = `L / λ`.
