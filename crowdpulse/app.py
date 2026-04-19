import os
from flask import Flask, jsonify

app = Flask(__name__)

# Database will be added later – for now, just health checks
@app.route('/')
def health():
    return jsonify({"status": "CrowdPulse online", "version": "0.2"})

@app.route('/api/density')
def density():
    # Placeholder – real density data will come from edge AI
    return jsonify({"zones": [], "message": "Demo mode – connect Cloud SQL and ingest data"})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8000))
    app.run(host='0.0.0.0', port=port)