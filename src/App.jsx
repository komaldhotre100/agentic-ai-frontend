// import FarmerForm from "./components/FarmerForm";

// function App() {
//   return (
//     <div>
//       <FarmerForm />
//     </div>
//   );
// }

// export default App;


import FarmerForm from "./components/FarmerForm";
import { useState } from "react";
import AdvisoryForm from "./components/AdvisoryForm";
import AdvisoryResult from "./components/AdvisoryResult";
import { generateAdvisory } from "./services/api";
import FinanceAdvisor from "./components/FinanceAdvisor";

const App = () => {
  const [advisory, setAdvisory] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      const result = await generateAdvisory(formData);
      setAdvisory(result);
    } catch (err) {
      alert("Error fetching advisory. Check backend.");
    }
  };

  return (
    <div>
      <FarmerForm />
      <h1>Crop Advisory & Risk Management Agent</h1>
      <AdvisoryForm onSubmit={handleSubmit} />
      <AdvisoryResult result={advisory} />
      <FinanceAdvisor />
    </div>
  );
};

export default App;

