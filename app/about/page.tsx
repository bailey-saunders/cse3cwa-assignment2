"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  // Load theme from localStorage on first render
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.style.background = savedTheme === "dark" ? "#111" : "#fff";
      document.body.style.color = savedTheme === "dark" ? "#fff" : "#000";
    }
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.style.background = newTheme === "dark" ? "#111" : "#fff";
    document.body.style.color = newTheme === "dark" ? "#fff" : "#000";
  };

  return (
    <>
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
          background: theme === "dark" ? "#222" : "#eee",
          color: theme === "dark" ? "#fff" : "#000",
        }}
      >
        {/* Left: Navigation */}
        <nav style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Link href="/">Tabs</Link>
          <Link href="/pre-lab">Pre-lab Quest</Link>
          <Link href="/escape-room">Escape Room</Link>
          <Link href="/coding-races">Coding Races</Link>
          <Link href="/about">About</Link>
        </nav>

        {/* Center: Title */}
        <div style={{ fontWeight: "bold" }}>Title</div>

        {/* Right: Student No., Theme Switch, Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>22284386</span>

          {/* Dark Mode Toggle */}
          <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <input
              type="checkbox"
              checked={theme === "dark"}
              onChange={toggleTheme}
            />
            Dark Mode
          </label>

          {/* Hamburger menu */}
          <div
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "2px",
                background: theme === "dark" ? "#fff" : "#000",
                transform: isMenuOpen
                  ? "rotate(45deg) translate(3px, 3px)"
                  : "none",
                transition: "0.3s",
              }}
            ></div>
            <div
              style={{
                width: "20px",
                height: "2px",
                background: theme === "dark" ? "#fff" : "#000",
                opacity: isMenuOpen ? 0 : 1,
                transition: "0.3s",
              }}
            ></div>
            <div
              style={{
                width: "20px",
                height: "2px",
                background: theme === "dark" ? "#fff" : "#000",
                transform: isMenuOpen
                  ? "rotate(-45deg) translate(3px, -3px)"
                  : "none",
                transition: "0.3s",
              }}
            ></div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>About This Website</h1>

        <p>
          <strong>Name:</strong> Bailey Saunders
        </p>
        <p>
          <strong>Student Number:</strong> 22284386
        </p>

        <section style={{ marginTop: "20px" }}>
          <h2>How to Use This Website</h2>
          <p>This short video demonstrates how to navigate and use all the features of the site.</p>
          <h3 style={{ color: theme === "dark" ? "#f88" : "red" }}>
            Finish video before submitting!!
          </h3>

          <video
            width="640"
            height="360"
            controls
            style={{ border: "2px solid #ccc", borderRadius: "8px" }}
          >
            <source src="/how-to-use.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </section>
      </main>
    </>
  );
}
