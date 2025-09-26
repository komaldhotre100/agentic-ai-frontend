import React, { useState } from "react";
import axios from "axios";

const FinanceAdvisor = () => {
  const [form, setForm] = useState({
    farmerId: "",
    crop: "",
    qtyQtl: "",
    expectedPricePerQtl: "",
  });

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/api/finance/generate", form);
      setResponse(res.data);
    } catch (err) {
      console.error("Finance API error:", err);
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto bg-white shadow-lg rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-green-700">💰 Farmer Finance Advisor</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="farmerId"
          placeholder="Farmer ID"
          value={form.farmerId}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="text"
          name="crop"
          placeholder="Crop (e.g., Wheat, Tomato)"
          value={form.crop}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="number"
          name="qtyQtl"
          placeholder="Quantity (in qtl)"
          value={form.qtyQtl}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="number"
          name="expectedPricePerQtl"
          placeholder="Expected Price per qtl"
          value={form.expectedPricePerQtl}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full py-2 px-4 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700"
        >
          {loading ? "Analyzing..." : "Get Finance Advice"}
        </button>
      </form>

      {/* Response */}
      {response && (
        <div className="mt-6 p-4 border rounded-lg bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            📌 Recommendation
          </h3>
          <p><b>Action:</b> {response.action}</p>
          <p><b>Expected Profit per Qtl:</b> ₹{response.expectedProfitPerQtl}</p>
          <p><b>Risk Alert:</b> {response.riskAlert}</p>

          <h4 className="text-md font-semibold mt-4">Reasoning Trace:</h4>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            {response.reasoningTrace?.map((t, i) => (
              <li key={i}>
                <b>{t.step}:</b> {t.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FinanceAdvisor;
