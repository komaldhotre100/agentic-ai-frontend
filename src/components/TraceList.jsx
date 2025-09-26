const TraceList = ({ trace }) => {
  if (!trace) return null;

  return (
    <ul>
      {trace.map((t, index) => (
        <li key={index}>
          <strong>{t.step}:</strong> {t.text}
        </li>
      ))}
    </ul>
  );
};

export default TraceList;
