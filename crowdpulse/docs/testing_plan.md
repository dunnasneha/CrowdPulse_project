# CrowdPulse Testing & Validation Plan

## 1. Load Simulation (Locust)
Simulating 60,000 concurrent fans accessing the API and WebSockets.

```python
from locust import HttpUser, task, between

class FanUser(HttpUser):
    wait_time = test_wait = between(1, 5)

    @task
    def check_map(self):
        self.client.get("/v1/map/status")

    @task
    def get_route(self):
        self.client.post("/v1/wayfinding/route", json={
            "start": "SEC_102", "end": "GATE_B"
        })
```

## 2. Sensor Simulation
- **Video Replay:** Use 200 concurrent FFmpeg streams playing looped stadium footage to test Edge AI node throughput.
- **Probe Injection:** Mock script to push synthetic Wi-Fi probe logs to the MQTT broker.

## 3. Success Metrics (KPIs)
| Metric | Target |
|--------|--------|
| API Latency | < 100ms (P95) |
| Density Accuracy | +/- 5% against manual count |
| Wayfinding Reroute Speed | < 500ms after density shift |
| Edge CPU Utilization | < 70% during peak |

## 4. Field Testing
- **Shadow Mode:** Run system for a 10% capacity event without user notifications to calibrate sensors.
- **Canary Release:** Roll out wayfinding to "Section 101" only during a full event to measure flow impact.
