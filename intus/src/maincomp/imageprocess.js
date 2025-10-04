import React, { useState } from "react";
import "../App.css";

function Image() {
  const [file, setFile] = useState(null);
  const [phase, setPhase] = useState("arterial");
  const [processedImage, setProcessedImage] = useState(null);

const handleUpload = async () => {
  if (!file) return;

  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onloadend = async () => {
    const base64 = reader.result.split(",")[1]; 

    const payload = {
      image: base64,
      phase: phase
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error("Network response not ok");

      const result = await response.json();
      setProcessedImage("data:image/png;base64," + result.processed_image);
    } catch (err) {
      console.error("Error uploading image:", err);
    }
  };
};



  return (
    <div className="container">
      <h2>Arterial/Venous Image Processing</h2>

      <div className="input-section">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <select value={phase} onChange={(e) => setPhase(e.target.value)}>
          <option value="arterial">Arterial</option>
          <option value="venous">Venous</option>
        </select>
        <button onClick={handleUpload}>Process Image</button>
      </div>

      {file && (
        <div className="image-section">
          <div className="image-card">
            <h4>Original</h4>
            <img src={URL.createObjectURL(file)} alt="Original" />
          </div>

          <div className="image-card">
            <h4>Processed</h4>
            {processedImage && <img src={processedImage} alt="Processed" />}
          </div>
        </div>
      )}
    </div>
  );
}


export default Image