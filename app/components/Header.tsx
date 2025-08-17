"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Always start with light mode
    document.body.style.background = "#fff";
    document.body.style.color = "#000";

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.style.background = savedTheme === "dark" ? "#111" : "#fff";
      document.body.style.color = savedTheme === "dark" ? "#fff" : "#000";
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.body.style.background = newTheme === "dark" ? "#111" : "#fff";
    document.body.style.color = newTheme === "dark" ? "#fff" : "#000";
  };

  return (
    <header
      style={{
        display: "flex",
        flexDirection: "column", // stack title above nav
        alignItems: "center",
        padding: "10px 20px",
        background: theme === "dark" ? "#222" : "#eee",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      {/* Title */}
      <div style={{ fontWeight: "bold", fontSize: "24px", marginBottom: "8px" }}>
        Web App
      </div>

      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* Left side */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>Student No. 22284386</span>
          <p>|</p>
          <Link href="/">Tabs</Link>
          <Link href="/pre-lab">Pre-lab Quest</Link>
          <Link href="/escape-room">Escape Room</Link>
          <Link href="/coding-races">Coding Races</Link>
        </div>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <Link href="/about">About</Link>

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
      </nav>
    </header>
  );
}
