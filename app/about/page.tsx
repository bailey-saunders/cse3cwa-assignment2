"use client";
import { useState } from "react";
import Link from "next/link";

export default function AboutPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
          background: "#222",
          color: "#fff",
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

        {/* Right: Student No. & Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>22284386</span>

          {/* Hamburger menu for small screens */}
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
                background: "#fff",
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
                background: "#fff",
                opacity: isMenuOpen ? 0 : 1,
                transition: "0.3s",
              }}
            ></div>
            <div
              style={{
                width: "20px",
                height: "2px",
                background: "#fff",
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
          <p>
            This short video demonstrates how to navigate and use all the
            features of the site.
          </p>

          <h3 style={{ color: "red" }}>Finish video before submitting!!</h3>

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
