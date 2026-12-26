import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [location, setLocation] = useState("");
  const [sqft, setSqft] = useState("");
  const [bath, setBath] = useState("");
  const [bhk, setBhk] = useState("");
  const [price, setPrice] = useState("");
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/locations")
      .then((response) => {
        console.log(response)
        setLocations(response.data.locations);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const predictPrice = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          location,
          sqft,
          bath,
          bhk,
        }
      );

      setPrice(response.data.price);
    } catch (error) {
      console.error(error);
      alert("Prediction failed. Check Flask server.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f4f6f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "450px",
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 5px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#2563eb" }}>
          🏠 Bengaluru House Price Predictor
        </h1>

        <label>Location</label>
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <option value="">Select Location</option>

          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <label>Area (sqft)</label>
        <input
          type="number"
          placeholder="Enter Square Feet"
          value={sqft}
          onChange={(e) => setSqft(e.target.value)}
          style={{
            width: "95%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        />

        <label>Bathrooms</label>
        <select
          value={bath}
          onChange={(e) => setBath(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <option value="">Select Bathrooms</option>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        <label>BHK</label>
        <select
          value={bhk}
          onChange={(e) => setBhk(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "8px",
          }}
        >
          <option value="">Select BHK</option>
          <option value="1">1 BHK</option>
          <option value="2">2 BHK</option>
          <option value="3">3 BHK</option>
          <option value="4">4 BHK</option>
          <option value="5">5 BHK</option>
        </select>

        <button
          onClick={predictPrice}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Predict Price
        </button>

        {price && (
          <div
            style={{
              marginTop: "25px",
              padding: "20px",
              background: "#e8f5e9",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <h3>Estimated Market Value</h3>
            <h1 style={{ color: "#16a34a" }}>
              ₹ {price} Lakhs
            </h1>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;



/*
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [location, setLocation] = useState("");
  const [sqft, setSqft] = useState("");
  const [bath, setBath] = useState("");
  const [bhk, setBhk] = useState("");
  const [price, setPrice] = useState("");
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/locations")
      .then((response) => {
        setLocations(response.data.locations);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const predictPrice = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          location,
          sqft,
          bath,
          bhk,
        }
      );

      setPrice(response.data.price);
    } catch (error) {
      console.error(error);
      alert("Prediction failed");
    }
  };

  return (
    <div className="app">

      <div className="header">
        <h1>🏠 Bengaluru House Price Predictor</h1>
        <p>AI Powered Property Valuation System</p>
      </div>

      <div className="stats">

        <div className="stat-card">
          <h3>Area</h3>
          <h2>{sqft || "--"} sqft</h2>
        </div>

        <div className="stat-card">
          <h3>BHK</h3>
          <h2>{bhk || "--"}</h2>
        </div>

        <div className="stat-card">
          <h3>Bathrooms</h3>
          <h2>{bath || "--"}</h2>
        </div>

      </div>

      <div className="dashboard">

        <div className="form-card">

          <h2>Property Details</h2>

          <label>Location</label>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">Select Location</option>

            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <label>Area (sqft)</label>

          <input
            type="number"
            placeholder="Enter Square Feet"
            value={sqft}
            onChange={(e) => setSqft(e.target.value)}
          />

          <label>Bathrooms</label>

          <select
            value={bath}
            onChange={(e) => setBath(e.target.value)}
          >
            <option value="">Select Bathrooms</option>

            {[1,2,3,4,5].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>

          <label>BHK</label>

          <select
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
          >
            <option value="">Select BHK</option>

            {[1,2,3,4,5].map((num) => (
              <option key={num} value={num}>
                {num} BHK
              </option>
            ))}
          </select>

          <button onClick={predictPrice}>
            Predict Price
          </button>

        </div>

        <div className="result-card">

          <h2>Price Estimation</h2>

          {price ? (
            <>
              <div className="price">
                ₹ {price} Lakhs
              </div>

              <div className="success">
                ✓ AI Prediction Complete
              </div>

              <div className="details">
                <p><strong>Location:</strong> {location}</p>
                <p><strong>Area:</strong> {sqft} sqft</p>
                <p><strong>BHK:</strong> {bhk}</p>
                <p><strong>Bathrooms:</strong> {bath}</p>
              </div>
            </>
          ) : (
            <div className="waiting">
              Enter property details and click Predict Price
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;
*/