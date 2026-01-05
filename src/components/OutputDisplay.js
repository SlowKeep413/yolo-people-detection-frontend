// frontend/src/components/OutputDisplay.js
import React from "react";

function OutputDisplay({ output, count }) {
  if (!output) return null;

  const isVideo = /\.(mp4|avi|mov|mkv)$/i.test(output);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "18px",
      padding: "20px"
    }}>
      <div style={{
        background: "#071731",
        padding: "18px 26px",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
        textAlign: "center"
      }}>
        <h3 style={{ color: "#00bfff", margin: 0 }}>Detection Results</h3>
        <p style={{ color: "#e6f7ff", marginTop: "6px" }}>Max people detected in any frame: <strong style={{color:"#fff"}}>{count}</strong></p>
      </div>

      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        {isVideo ? (
          <video
            controls
            style={{
              width: "480px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,191,255,0.12)"
            }}
          >
            <source src={output} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <img
            src={output}
            alt="Processed output"
            style={{
              width: "480px",
              borderRadius: "12px",
              boxShadow: "0 10px 30px rgba(0,191,255,0.12)"
            }}
          />
        )}
      </div>
    </div>
  );
}

export default OutputDisplay;
