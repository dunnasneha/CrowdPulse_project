-- CrowdPulse Database Schema
-- Features: PostgreSQL + TimescaleDB for time-series data

-- Enable TimescaleDB extension
CREATE EXTENSION IF NOT EXISTS timescaledb CASCADE;

-- 1. Stadium Topology (Static/Reference)
CREATE TABLE stadium_nodes (
    node_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    label TEXT NOT NULL,
    category TEXT CHECK (category IN ('gate', 'concourse', 'restroom', 'concession', 'seat_block', 'exit')),
    location GEOMETRY(Point, 4326),
    capacity INTEGER,
    metadata JSONB
);

CREATE TABLE stadium_edges (
    edge_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_node_id UUID REFERENCES stadium_nodes(node_id),
    target_node_id UUID REFERENCES stadium_nodes(node_id),
    distance_meters FLOAT,
    base_weight FLOAT DEFAULT 1.0,
    is_oneway BOOLEAN DEFAULT FALSE
);

-- 2. Real-time Density (Time-Series)
CREATE TABLE density_telemetry (
    time TIMESTAMPTZ NOT NULL,
    node_id UUID REFERENCES stadium_nodes(node_id),
    device_count_wifi INTEGER,
    human_count_camera INTEGER,
    fused_density_score FLOAT, -- Unified metric 0.0 to 1.0
    aggregator_id TEXT
);

-- Convert to hypertable for TimescaleDB optimization
SELECT create_hypertable('density_telemetry', 'time');

-- 3. Queue Times (Time-Series)
CREATE TABLE queue_telemetry (
    time TIMESTAMPTZ NOT NULL,
    node_id UUID REFERENCES stadium_nodes(node_id), -- usually concession/restroom
    wait_time_seconds INTEGER,
    queue_length INTEGER,
    service_rate FLOAT -- people per minute
);

SELECT create_hypertable('queue_telemetry', 'time');

-- 4. Fan Flow Incentives
CREATE TABLE flow_recommendations (
    recommendation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    source_zone UUID REFERENCES stadium_nodes(node_id),
    target_zone UUID REFERENCES stadium_nodes(node_id),
    incentive_type TEXT, -- e.g., 'reward_points', 'express_order'
    status TEXT -- 'active', 'expired'
);

-- 5. Staff Tasks (Central Ops)
CREATE TABLE staff_tasks (
    task_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    assigned_to TEXT,
    location_id UUID REFERENCES stadium_nodes(node_id),
    priority TEXT CHECK (priority IN ('low', 'medium', 'high', 'critical')),
    description TEXT,
    resolved_at TIMESTAMPTZ
);

-- Performance Indexes
CREATE INDEX idx_density_node_time ON density_telemetry (node_id, time DESC);
CREATE INDEX idx_queue_node_time ON queue_telemetry (node_id, time DESC);
