# Bengaluru House Price Prediction

**Residential price estimation** · React / Flask / scikit-learn

Enter a Bengaluru locality, floor area, bathroom count and bedroom count to estimate a home's price in lakh rupees. The app connects a form to a saved random forest regressor through two small Flask endpoints.

## How a prediction works

The [React client](client/src/App.js) populates its locality selector from `GET /locations`. On submission, the [Flask server](server/server.py) encodes the locality in the feature order stored in [columns.json](server/columns.json), adds the three numeric inputs, and calls the model. The client displays the rounded estimate.

## Run locally

Create and activate a Python virtual environment. In the first terminal:

```bash
cd server
python -m pip install -r requirements.txt
python server.py
```

Start in the `server` directory so Flask can find the serialized model and feature schema. In a second terminal:

```bash
cd client
npm ci
npm start
```

Open `http://localhost:3000`. Select a listed locality, enter a floor area such as 1,200 sq ft, two bathrooms and two bedrooms, and submit. The API runs on port 5000 and returns a JSON object with a numeric `price` field.

## Evaluation and next steps

The accompanying academic material contains a linear regression experiment with a held-out R² of 0.863 (20% test split, seed 10). The model served here is a **random forest**. Its held-out accuracy has not been established from the available artifacts. The next evaluation should record MAE in lakh rupees and break errors down by locality and price band. Inference uses the included model and feature schema without requiring the training dataset.
