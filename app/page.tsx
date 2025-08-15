"use client";
import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      background: "#222",
      color: "#fff"
    }}>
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

      {/* Right: Student No. & Hamburger */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <span>Student No.</span>

        {/* Hamburger menu for small screens */}
        <div
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: "4px"
          }}
        >
          <div style={{
            width: "20px", height: "2px",
            background: "#fff",
            transform: isMenuOpen ? "rotate(45deg) translate(3px, 3px)" : "none",
            transition: "0.3s"
          }}></div>
          <div style={{
            width: "20px", height: "2px",
            background: "#fff",
            opacity: isMenuOpen ? 0 : 1,
            transition: "0.3s"
          }}></div>
          <div style={{
            width: "20px", height: "2px",
            background: "#fff",
            transform: isMenuOpen ? "rotate(-45deg) translate(3px, -3px)" : "none",
            transition: "0.3s"
          }}></div>
        </div>
      </div>
    </header>
  );
}
