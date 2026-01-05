// frontend/src/components/UploadForm.js
import React, { useState } from "react";

function UploadForm({ onResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please choose a file first.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/upload`, {
      method: "POST",
      body: formData,
    });
      // fetch("http://127.0.0.1:5000/upload", {
      //   method: "POST",
      //   body: formData,
      // });

      const data = await res.json();
      if (data.error) {
        alert("Server error: " + data.error);
      } else {
        onResult(data);
      }
    } catch (err) {
      console.error(err);
      alert("Upload failed — check backend console");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      padding: "30px",
      gap: "20px",
      alignItems: "center"
    }}>
      <div style={{
        background: "#071731",
        padding: "28px",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
        width: "60%",
        maxWidth: "900px",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#00bfff", marginBottom: "12px" }}>Upload Image / Video</h2>

        <input
          type="file"
          accept="image/*,video/*"
          onChange={handleFileChange}
          style={{
            width: "80%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #12344a",
            background: "#f6f9fc",
            display: "block",
            margin: "0 auto 16px",
            fontSize: "14px"
          }}
        />

        <button
          onClick={handleUpload}
          disabled={loading}
          style={{
            background: "#005ea6",
            color: "white",
            padding: "14px 26px",
            borderRadius: "10px",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
            boxShadow: "0 6px 18px rgba(0,95,166,0.35)"
          }}
        >
          {loading ? "Processing..." : "Upload & Detect"}
        </button>

        <p style={{ color: "#cfefff", marginTop: "10px", fontSize: "13px" }}>
          Tip: smaller videos (720p or lower) process faster.
        </p>
      </div>
    </div>
  );
}

export default UploadForm;
