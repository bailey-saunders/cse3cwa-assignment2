"use client";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import { useState, useEffect, JSXElementConstructor, ReactElement, ReactNode, ReactPortal } from "react";

export default function TabsBuilder() {
  // Load from localStorage OR default to one tab
  const [tabs, setTabs] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("tabs");
      return saved ? JSON.parse(saved) : [{ label: "Tab 1", content: "" }];
    }
    return [{ label: "Tab 1", content: "" }];
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [output, setOutput] = useState("");

  // Save to localStorage whenever tabs change
  useEffect(() => {
    localStorage.setItem("tabs", JSON.stringify(tabs));
  }, [tabs]);

  const addTab = () => {
    if (tabs.length < 15) {
      const name = prompt("Enter a name for the new tab:", `Tab ${tabs.length + 1}`);
      if (!name) return;

      setTabs([...tabs, { label: name, content: "" }]);
      setActiveIndex(tabs.length);
    }
  };

  const removeTab = (index: number) => {
    if (tabs.length > 1) {
      const newTabs = tabs.filter((_: { label: string; content: string }, i: number) => i !== index);
      setTabs(newTabs);
      setActiveIndex(0);
    }
  };

  const updateTab = (key: "label" | "content", value: string) => {
    const newTabs = [...tabs];
    newTabs[activeIndex][key] = value;
    setTabs(newTabs);
  };

  const currentYear = new Date().getFullYear();
  const currentDate = new Date().toLocaleDateString();

  // Generate output code
  const generateOutput = () => {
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
      border-top-left-radius: 5px;
      border-top-right-radius: 5px;
    }
    .tab.active {
      background: white;
      font-weight: bold;
    }
    /* Content area */
    .tab-content {
      border: 1px solid #ccc;
      padding: 15px;
      border-radius: 0 5px 5px 5px;
      background: white;
    }
  </style>
</head>
<body>
  <!-- Tabs -->
  <div class="tab-bar">
    ${tabs
      .map(
        (t: { label: string; content: string }, i: number) => `
        <div class="tab" onclick="showTab(${i})">${i + 1}. ${t.label}</div>
      `
      )
      .join("")}
  </div>

  <!-- Tab Content -->
  <div id="tab-content" class="tab-content">
    ${tabs[0].content}
  </div>

  <script>
    const contents = ${JSON.stringify(tabs.map((t: { label: string; content: string }) => t.content))};

    function showTab(i) {
      document.getElementById("tab-content").innerHTML = contents[i];

      document.querySelectorAll(".tab").forEach((tab, idx) => {
        tab.classList.toggle("active", idx === i);
      });
    }

    // Make the first tab active on load
    document.querySelectorAll(".tab")[0].classList.add("active");
  </script>
</body>
</html>
    `;
    setOutput(html);
  };

  return (
    <>
      <Header />

      <main style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", padding: "20px" }}>
        {/* Box 1: Tab Manager */}
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
          <h3>Tabs</h3>
          <button
            style={{ border: "1px solid #ccc", padding: "5px 10px", marginBottom: "10px" }}
            onClick={addTab}
          >
            + Add Tab
          </button>

          {tabs.length > 1 && (
            <button
              style={{ border: "1px solid #ccc", padding: "5px 10px", marginBottom: "10px", marginLeft: "5px" }}
              onClick={() => removeTab(activeIndex)}
            >
              - Remove Tab
            </button>
          )}
          <ul>
            {tabs.map((tab: { label: string; content: string }, i: number) => (
              <li
                key={i}
                style={{ cursor: "pointer", fontWeight: i === activeIndex ? "bold" : "normal" }}
                onClick={() => setActiveIndex(i)}
              >
                {tab.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Box 2: Tab Editor */}
        <div style={{ border: "1px solid #ccc", padding: "10px" }}>
          <h3>Edit Tab</h3>
          <input
            type="text"
            value={tabs[activeIndex].label}
            onChange={(e) => updateTab("label", e.target.value)}
            placeholder="Tab Label"
            style={{ display: "block", marginBottom: "10px", width: "100%" }}
          />
          <textarea
            value={tabs[activeIndex].content}
            onChange={(e) => updateTab("content", e.target.value)}
            placeholder="Tab Content"
            style={{ width: "100%", height: "100px", border: "1px solid #ccc" }}
          />
        </div>

        {/* Box 3: Output */}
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
      </main>

      <Footer />
    </>
  );
}
