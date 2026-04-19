# CrowdPulse: Full Stack Orchestration

This project is a complete implementation of the CrowdPulse stadium orchestration system.

## Project Structure
- **/backend**: Node.js Express server with Socket.io.
- **/mobile**: React PWA for fans.
- **/dashboard**: React dashboard for operations.
- **/edge**: Python simulation for sensor data.
- **/data**: GeoJSON stadium topology.
- **/docs**: Engineering blueprints and API specs.

## Quick Start (Local Development)

### 1. Backend
```bash
cd backend
npm install
npm start
```

### 2. Mobile PWA
```bash
cd mobile
npm install
npm run dev
```

### 3. Ops Dashboard
```bash
cd dashboard
npm install
npm run dev
```

### 4. Edge Simulator
```bash
cd edge
pip install requests
python simulator.py
```

## Docker Deployment
Run the entire stack using:
```bash
docker-compose up --build
```
