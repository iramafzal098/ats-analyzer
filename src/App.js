
import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
  if (!file || !jobDesc) {
    alert("Please upload resume and paste job description");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("jobDesc", jobDesc);

  try {
    const res = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    console.log("Response:", data);

   setResult(data);
  } catch (error) {
    console.error(error);
    alert("Error connecting to backend");
  }
};

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#f3f4f6",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial"
    }}>

      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        ATS Resume Analyzer
      </h1>

      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        width: "500px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ marginBottom: "15px" }}
        />

        <textarea
          placeholder="Paste Job Description here..."
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          style={{
            width: "100%",
            height: "120px",
            marginBottom: "15px",
            padding: "10px"
          }}
        />

        <button
          onClick={handleAnalyze}
          style={{
            background: "#2563eb",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            width: "100%",
            cursor: "pointer"
          }}
        >
          Analyze Resume
        </button>
        {result && (
  <div style={{
    marginTop: "20px",
    background: "#f9fafb",
    padding: "15px",
    borderRadius: "10px"
  }}>
    
    <h2>Match Score: {result.score}%</h2>

    <h3>Missing Skills:</h3>
    <ul>
      {result.missing_keywords.map((skill, index) => (
        <li key={index}>❌ {skill}</li>
      ))}
    </ul>
    <h3>Suggestions:</h3>
    
<ul>
  {result.suggestions && result.suggestions.map((s, i) => (
    <li key={i}>💡 {s}</li>
  ))}
</ul>

  </div>
)}

      </div>
    </div>
  );
}

export default App;