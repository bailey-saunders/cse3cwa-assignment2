"use client";
import Header from "../app/components/Header"; // import your reusable Header

export default function AboutPage() {
  return (
    <>
      <Header />  {/* ✅ reusing the header instead of duplicating */}
      <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>Stuffs</h1>
      </main>
    </>
  );
}
