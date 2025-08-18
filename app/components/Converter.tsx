"use client";
import React from "react";

type Tab = { label: string; content: string };

interface ConverterProps {
  tabs: Tab[];
  setOutput: (output: string) => void;
  output: string;
}

const Converter: React.FC<ConverterProps> = ({ tabs, setOutput, output }) => {
  // Generate output code
  const generateOutput = () => {

    // Create HTML structure for tabs and javascript to handle tab switching
    const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    /* Tab bar */
    .tab-bar {
      display: flex;
      border-bottom: 1px solid #ccc;
      margin-bottom: 1em;
    }
    .tab {
      padding: 8px 15px;
      border: 1px solid #ccc;
      border-bottom: none;
      background: #f1f1f1;
      cursor: pointer;
      margin-right: 2px;
    }
    .tab.active {
      background: white;
    }
    /* Content area */
    .tab-content {
      border: 1px solid #ccc;
      padding: 15px;
      background: white;
    }
  </style>
</head>
<body>
  <!-- Tabs -->
  <div class="tab-bar">
    ${tabs
      .map(
        (t, i) => `
        <div class="tab" onclick="showTab(${i})">${i + 1}. ${t.label}</div>
      `
      )
      .join("")}
  </div>

  <!-- Tab Content -->
  <div id="tab-content" class="tab-content">
    ${tabs[0]?.content || ""}
  </div>

  <script>
    const contents = ${JSON.stringify(tabs.map((t) => t.content))};

    function showTab(i) {
      document.getElementById("tab-content").innerHTML = contents[i];
      document.querySelectorAll(".tab").forEach((tab, idx) => {
        tab.classList.toggle("active", idx === i);
      });
    }

    // Make the first tab active on load
    document.querySelectorAll(".tab")[0]?.classList.add("active");
  </script>
</body>
</html>
    `;
    setOutput(html);
  };
  // Render the output
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px" }}>
      <h3>Output</h3>
      <button
        style={{ border: "1px solid #ccc", padding: "5px 10px", marginBottom: "10px" }}
        onClick={generateOutput}
      >
        Generate Code
      </button>
      <textarea
        value={output}
        readOnly
        style={{ width: "100%", height: "400px", marginTop: "10px", fontFamily: "monospace" }}
      />
    </div>
  );
};

export default Converter;
