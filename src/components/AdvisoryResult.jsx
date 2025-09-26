import TraceList from "./TraceList";

const AdvisoryResult = ({ result }) => {
  if (!result) return null;

  return (
    <div>
      <h2>Recommended Action: {result.action}</h2>
      <p>Expected Profit per Qtl: ₹{result.expectedProfitPerQtl}</p>
      <p>Risk Alert: {result.riskAlert}</p>

      {/* Display Actionable Advice here */}
      {result.actionableAdvice && (
        <p><strong>Actionable Advice:</strong> {result.actionableAdvice}</p>
      )}


      <h3>Reasoning Trace:</h3>
      <TraceList trace={result.reasoningTrace} />
    </div>
  );
};

export default AdvisoryResult;
