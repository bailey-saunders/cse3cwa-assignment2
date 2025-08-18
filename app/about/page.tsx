"use client";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h1>About This Website</h1>

        <p><strong>Name:</strong> Bailey Saunders</p>
        <p><strong>Student Number:</strong> 22284386</p>

        <section style={{ marginTop: "20px" }}>
          <h2>How to Use This Website</h2>
          <p>This short video demonstrates how to navigate and use all the features of the site.</p>
          <br />
          <h1>There is a brief pause in the video towards the end, this is just because of privacy reasons while saving the HTML file.</h1>
          <br />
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
      <Footer />
    </>
  );
}
