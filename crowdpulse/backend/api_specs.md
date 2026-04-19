# CrowdPulse API Specifications

## Base URL: `https://api.crowdpulse.stadium.com/v1`

| Endpoint | Method | Description | Auth Required |
|----------|--------|-------------|---------------|
| `/map/status` | `GET` | Returns GeoJSON of stadium with current heatmap layers. | No |
| `/queue/wait-times` | `GET` | Returns real-time wait times for all concessions/restrooms. | No |
| `/orders/pre-order` | `POST` | Submit a concession order for express pickup. | Yes |
| `/wayfinding/route` | `POST` | Calculate optimal path between nodes based on density. | No |
| `/staff/tasks` | `GET/PATCH` | Retrieve and update operations tasks. | Yes (Staff) |
| `/auth/login` | `POST` | Anonymous session linking or SSO integration. | Optional |

---

## WebSocket Interface: Live Streams
**Server:** `wss://live.crowdpulse.stadium.com`

### 1. Inbound (Client Subscription)
Clients subscribe to localized zones to receive micro-updates.
```json
{
  "action": "subscribe",
  "topic": "zone_updates",
  "params": { "zone_id": "SECTION_204" }
}
```

### 2. Outbound (Server Broadcast)
Real-time density and queue events.
```json
{
  "topic": "zone_updates",
  "data": {
    "zone_id": "SECTION_204",
    "density_level": "moderate",
    "wait_time_secs": 120,
    "last_updated": "2026-04-19T13:55:00Z"
  }
}
```

### 3. Staff Task Alerts
Ops dashboard push updates.
```json
{
  "topic": "incident_alert",
  "data": {
    "location": "GATE_D",
    "type": "congestion_threshold_exceeded",
    "severity": "high",
    "recommended_action": "Open Gate E for overflow"
  }
}
```
