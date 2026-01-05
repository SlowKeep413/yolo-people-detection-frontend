import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UploadForm from "./components/UploadForm";
import OutputDisplay from "./components/OutputDisplay";

function App() {
  const [output, setOutput] = useState(null);
  const [count, setCount] = useState(null);

  const handleResult = (data) => {
    setOutput(data.output_url);
    setCount(data.count);
  };

  return (
    <div style={{ backgroundColor: "#0a0f24", color: "white", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <UploadForm onResult={handleResult} />
      {output && <OutputDisplay output={output} count={count} />}
    </div>
  );
}

export default App;
