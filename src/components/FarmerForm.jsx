import { useState } from "react";
import axios from "axios";

export default function FarmerForm() {
  const [crop, setCrop] = useState("Tomato");
  const [qty, setQty] = useState(10);
  const [city, setCity] = useState("Pune");
  const [lat, setLat] = useState(18.5204);
  const [lon, setLon] = useState(73.8567);
  const [expectedPrice, setExpectedPrice] = useState(2200);
  const [maxDistance, setMaxDistance] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resp = await axios.post("http://localhost:8080/api/agent/query", {
        farmerId: "demo-farmer-1",
        crop,
        qtyQtl: Number(qty),
        location: { city, lat: Number(lat), lon: Number(lon) },
        expectedPricePerQtl: Number(expectedPrice),
      });

      const data = resp.data;

      const marketTrace = data.reasoningTrace.find((t) =>
        t.step.toLowerCase().includes("market")
      );
      const weatherTrace = data.reasoningTrace.find((t) =>
        t.step.toLowerCase().includes("weather")
      );

      const marketPrice = marketTrace
        ? marketTrace.text.split("₹")[1]?.split("/")[0] || "N/A"
        : "N/A";
      const weatherRisk = weatherTrace
        ? weatherTrace.text.replace("Weather risk at location: ", "")
        : "N/A";

      const bestProfit = Math.max(...data.options.map((o) => o.expectedProfitTotal));

      setResults({ ...data, marketPrice, weatherRisk, bestProfit });
    } catch (err) {
      console.error(err);
      alert("Error contacting backend. Make sure backend is running on http://localhost:8080");
    } finally {
      setLoading(false);
    }
  };

  const filteredOptions = results?.options.filter((opt) => {
    if (!maxDistance) return true;
    return opt.distanceKm <= Number(maxDistance);
  });

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🌾 FarmToMarket AI - Find Buyers</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.field}>
          <label style={styles.label}>Crop</label>
          <input style={styles.input} value={crop} onChange={(e) => setCrop(e.target.value)} required />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Quantity (Qtl)</label>
          <input type="number" style={styles.input} value={qty} onChange={(e) => setQty(e.target.value)} required />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>City</label>
          <input style={styles.input} value={city} onChange={(e) => setCity(e.target.value)} required />
        </div>
        <div style={styles.inlineRow}>
          <div style={styles.field}>
            <label style={styles.label}>Latitude</label>
            <input type="number" style={styles.input} value={lat} onChange={(e) => setLat(e.target.value)} required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Longitude</label>
            <input type="number" style={styles.input} value={lon} onChange={(e) => setLon(e.target.value)} required />
          </div>
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Expected Price per Qtl</label>
          <input type="number" style={styles.input} value={expectedPrice} onChange={(e) => setExpectedPrice(e.target.value)} required />
        </div>
        <div style={styles.field}>
          <label style={styles.label}>Filter by Max Distance (km)</label>
          <input
            type="number"
            style={styles.input}
            value={maxDistance}
            onChange={(e) => setMaxDistance(e.target.value)}
            placeholder="e.g., 50"
          />
        </div>
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "🔎 Searching..." : "🚜 Find Buyers"}
        </button>
      </form>

      {results && (
        <div style={styles.results}>
          <h3 style={styles.subHeading}>📊 Market Data</h3>
          <p><strong>Market price (avg):</strong> ₹{results.marketPrice}</p>
          <p><strong>Weather risk:</strong> {results.weatherRisk}</p>

          {/* ✅ Add Actionable Advice here */}
    {results.actionableAdvice && (
      <p style={{ color: "darkred", fontWeight: "bold" }}>
        💡 Actionable Advice: {results.actionableAdvice}
      </p>
    )}

          <h3 style={styles.subHeading}>🤝 Buyer Options</h3>
          <ul style={styles.list}>
            {filteredOptions.map((opt) => (
              <li
                key={opt.buyerId}
                style={{
                  ...styles.option,
                  ...(opt.expectedProfitTotal === results.bestProfit
                    ? styles.bestOption
                    : {}),
                }}
              >
                <strong>{opt.buyerName}</strong> — Offered: ₹{opt.offeredPricePerQtl}/qtl, Distance: {opt.distanceKm} km, Transport: ₹{opt.transportCostTotal}, Profit: ₹{opt.expectedProfitTotal}
                <div style={styles.reason}>{opt.reason}</div>
              </li>
            ))}
          </ul>

          <h3 style={styles.subHeading}>🧠 Reasoning Trace</h3>
          <ol style={styles.traceList}>
            {results.reasoningTrace.map((t, idx) => (
              <li key={idx}><strong>{t.step}:</strong> {t.text}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "30px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9f9f9",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    fontSize: "28px",
    marginBottom: "25px",
    color: "#2e7d32",
  },
  subHeading: {
    marginTop: "20px",
    marginBottom: "10px",
    fontSize: "20px",
    color: "#1565c0",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    marginBottom: "25px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontWeight: "bold",
    marginBottom: "5px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  inlineRow: {
    display: "flex",
    gap: "20px",
  },
  button: {
    marginTop: "10px",
    padding: "12px",
    fontSize: "16px",
    fontWeight: "bold",
    backgroundColor: "#388e3c",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
  },
  results: {
    marginTop: "30px",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 2px 8px rgba(0,0,0,0.05)",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  option: {
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#fafafa",
  },
  bestOption: {
    border: "2px solid #2e7d32",
    backgroundColor: "#e8f5e9",
    fontWeight: "bold",
  },
  reason: {
    fontStyle: "italic",
    marginTop: "5px",
    color: "#555",
  },
  traceList: {
    paddingLeft: "20px",
    color: "#444",
  },
};
