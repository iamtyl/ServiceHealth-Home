from flask import Flask, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

@app.route('/api/gettiming', methods=['GET'])
def get_timing():
    """Returns a random timing value between 5 and 30 minutes"""
    timing = random.randint(5, 30)
    return jsonify({
        'timing': timing,
        'unit': 'minutes'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
