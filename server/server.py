from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import json

app = Flask(__name__)
CORS(app)

model = pickle.load(open('bangalore_house_price_model.pkl', 'rb'))

with open('columns.json', 'r') as f:
    data_columns = json.load(f)['data_columns']


@app.route('/locations', methods=['GET'])
def get_locations():
    print(data_columns[3:])
    return jsonify({
        "locations": data_columns[3:]
    })


@app.route('/predict', methods=['POST'])
def predict():

    data = request.json

    location = data['location']
    sqft = float(data['sqft'])
    bath = int(data['bath'])
    bhk = int(data['bhk'])

    x = np.zeros(len(data_columns))

    x[0] = sqft
    x[1] = bath
    x[2] = bhk

    if location.lower() in data_columns:
        loc_index = data_columns.index(location.lower())
        x[loc_index] = 1

    prediction = model.predict([x])[0]

    return jsonify({
        "price": round(float(prediction), 2)
    })


if __name__ == "__main__":
    app.run(debug=True)