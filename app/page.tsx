"use client";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";
import Converter from "../app/components/Converter";
import { useState, useEffect } from "react";

export default function TabsBuilder() {
  const [tabs, setTabs] = useState<Tab[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("tabs");
      return saved ? JSON.parse(saved) : [{ label: "Tab 1", content: "" }]; // read tabs and content from localStorage when returning to the page / reloading
    }
    return [{ label: "Tab 1", content: "" }];
  });

  type Tab = {  // Define the structure of a tab to avoid TypeScript errors
  label: string;
  content: string;
  };

  const [activeIndex, setActiveIndex] = useState(0); // State to track the currently active tab
  const [output, setOutput] = useState("");

  useEffect(() => { // Save tabs to localStorage whenever they change
    localStorage.setItem("tabs", JSON.stringify(tabs));
  }, [tabs]);

  // Function to add a new tab 
  const addTab = () => { 
    if (tabs.length < 15) { //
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

  return (
    <>
      <Header />
        {/* Area for all three generator boxes */}
      <main style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px", padding: "20px" }}>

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
            {tabs.map((tab: Tab, i: number) => (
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

        {/* Tab editor */}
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

        {/* tab converter box */}
        <Converter tabs={tabs} setOutput={setOutput} output={output} />
      </main>

      <Footer />
    </>
  );
}
