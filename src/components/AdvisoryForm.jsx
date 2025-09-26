import { useState } from "react";

const AdvisoryForm = ({ onSubmit }) => {
  const [form, setForm] = useState({
    farmerId: "",
    crop: "",
    qtyQtl: "",
    storageCostPerQtl: "",
    storageDays: "",
    location: { city: "", lat: "", lon: "" }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "city" || name === "lat" || name === "lon") {
      setForm((prev) => ({
        ...prev,
        location: { ...prev.location, [name]: value }
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="farmerId" placeholder="Farmer ID" onChange={handleChange} required />
      <input name="crop" placeholder="Crop" onChange={handleChange} required />
      <input name="qtyQtl" type="number" placeholder="Quantity (qtl)" onChange={handleChange} required />
      <input name="storageCostPerQtl" type="number" placeholder="Storage Cost/qtl" onChange={handleChange} />
      <input name="storageDays" type="number" placeholder="Storage Days" onChange={handleChange} />
      <input name="city" placeholder="City" onChange={handleChange} />
      <input name="lat" type="number" placeholder="Latitude" onChange={handleChange} />
      <input name="lon" type="number" placeholder="Longitude" onChange={handleChange} />
      <button type="submit">Get Advisory</button>
    </form>
  );
};

export default AdvisoryForm;
