# CrowdPulse Deployment & Privacy

## 1. Deployment Architecture

### Edge Deployment (Docker Compose)
Deployed on NVIDIA Jetson / Google Coral nodes at camera/AP clusters.
```yaml
version: '3.8'
services:
  camera-ingestion:
    image: crowdpulse/edge-vision:latest
    deploy:
      resources:
        reservations:
          devices:
            - driver: nvidia
              count: 1
              capabilities: [gpu]
    environment:
      - RTSP_STREAMS=rtsp://cam1,rtsp://cam2
    volumes:
      - ./models:/app/models
  
  wifi-processor:
    image: crowdpulse/edge-wifi:latest
    network_mode: host
    privileged: true
```

### Cloud Deployment (Kubernetes)
Scalable backend for data fusion and API service.
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: flow-engine
spec:
  replicas: 5
  selector:
    matchLabels:
      app: flow-engine
  template:
    metadata:
      labels:
        app: flow-engine
    spec:
      containers:
      - name: engine
        image: crowdpulse/flow-engine:v1
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secrets
              key: uri
```

## 2. Privacy Impact Assessment (PIA)

### Anonymization Strategy
- **MAC Hashing:** All device MAC addresses are salted and SHA-256 hashed at the edge. The salt rotates every 4 hours to prevent long-term tracking.
- **Aggregated Vision:** YOLO detections only export counts and centroids. No video frames are ever recorded or transmitted to the cloud.
- **Opt-in Flow:** Personalized wayfinding is strictly opt-in via the PWA.

### Compliance (GDPR/CCPA)
- **Data Minimization:** Only density vectors and aggregated counts are stored.
- **Right to be Forgotten:** Since data is anonymous and transient, no PII is linked to density records.
- **Transparency:** QR codes linking to the PWA include a summary of the privacy policy.
