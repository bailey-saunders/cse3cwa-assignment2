"use client";
import Header from "../app/components/Header";
import Footer from "../app/components/Footer";

export default function AboutPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />

      <main style={{ padding: "20px", fontFamily: "Arial, sans-serif", flexGrow: 1 }}>
        <h1>Stuffs</h1>
      </main>

      <Footer />
    </div>
  );
}