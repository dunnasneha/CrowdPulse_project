import requests
import time
import random

BACKEND_URL = "http://localhost:4000/api/v1/telemetry/density"
ZONES = ["SEC_101", "SEC_102", "GATE_A"]

def simulate_edge_node():
    print("Starting CrowdPulse Edge Node Simulation...")
    while True:
        for zone in ZONES:
            # Simulate a fluctuating density
            density = round(random.uniform(0.1, 0.9), 2)
            human_count = int(density * 1000)
            
            payload = {
                "zone_id": zone,
                "density": density,
                "human_count": human_count
            }
            
            try:
                response = requests.post(BACKEND_URL, json=payload)
                print(f"[{zone}] Sent density {density}. Status: {response.status_code}")
            except Exception as e:
                print(f"Error sending data for {zone}: {e}")
                
        time.sleep(5) # Update every 10 seconds

if __name__ == "__main__":
    simulate_edge_node()
