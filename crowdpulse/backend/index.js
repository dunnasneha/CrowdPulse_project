const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

// In-memory state (Mocking Redis/TimescaleDB for demo)
let zones = {
    "SEC_101": { density: 0.2, wait_time: 120 },
    "SEC_102": { density: 0.5, wait_time: 300 },
    "GATE_A": { density: 0.1, wait_time: 60 }
};

let staffTasks = [
    { id: uuidv4(), location: "GATE_D", priority: "high", description: "Congestion alert. Deploy marshal." }
];

// REST Endpoints
app.get('/api/v1/map/status', (req, res) => {
    res.json({ success: true, zones });
});

app.post('/api/v1/telemetry/density', (req, res) => {
    const { zone_id, density, human_count } = req.body;
    if (zones[zone_id]) {
        zones[zone_id].density = density;
        zones[zone_id].last_update = new Date();
        
        // Broadcast update via WebSocket
        io.emit('zone_update', { zone_id, ...zones[zone_id] });
    }
    res.sendStatus(200);
});

app.get('/api/v1/staff/tasks', (req, res) => {
    res.json(staffTasks);
});

// WebSocket logic
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    socket.emit('init_sync', { zones, tasks: staffTasks });

    socket.on('subscribe_zone', (zone_id) => {
        socket.join(zone_id);
    });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
    console.log(`CrowdPulse Backend running on port ${PORT}`);
});
