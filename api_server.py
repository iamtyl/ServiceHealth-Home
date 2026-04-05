from flask import Flask, jsonify
from flask_cors import CORS
import random
import sqlite3
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

# Database initialization
DATABASE = 'timing_data.db'

def init_db():
    """Initialize the SQLite database and create the timing_data table"""
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS timing_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            timing_value INTEGER
        )
    ''')

    conn.commit()
    conn.close()

def save_timing(timing_value):
    """Save a timing value to the database"""
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    cursor.execute('''
        INSERT INTO timing_data (timing_value) VALUES (?)
    ''', (timing_value,))

    conn.commit()
    conn.close()

def get_historical_data(limit=60):
    """Retrieve historical timing data"""
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    cursor.execute('''
        SELECT timestamp, timing_value FROM timing_data
        ORDER BY timestamp DESC LIMIT ?
    ''', (limit,))

    data = cursor.fetchall()
    conn.close()

    # Convert to list of dictionaries
    return [{'timestamp': row[0], 'timing_value': row[1]} for row in data]

def cleanup_old_data(days=30):
    """Remove data older than specified days"""
    conn = sqlite3.connect(DATABASE)
    cursor = conn.cursor()

    cutoff_date = datetime.now() - timedelta(days=days)
    cursor.execute('''
        DELETE FROM timing_data WHERE timestamp < ?
    ''', (cutoff_date.strftime('%Y-%m-%d %H:%M:%S'),))

    conn.commit()
    conn.close()

@app.route('/api/gettiming', methods=['GET'])
def get_timing():
    """Returns a random timing value between 5 and 30 minutes"""
    timing = random.randint(5, 30)
    save_timing(timing)  # Save to database
    return jsonify({
        'timing': timing,
        'unit': 'minutes'
    })

@app.route('/api/history', methods=['GET'])
def get_history():
    """Returns historical timing data"""
    try:
        data = get_historical_data()
        return jsonify(data)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Initialize database on startup
    init_db()
    # Cleanup old data (older than 30 days)
    cleanup_old_data()
    app.run(debug=True, port=5000)
