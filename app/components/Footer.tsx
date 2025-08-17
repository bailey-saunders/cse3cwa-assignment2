// app/components/Footer.tsx
"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const currentDate = new Date().toLocaleDateString();

  return (
      <footer className="w-full text-center py-4">
        <p className="text-sm">
          © {currentYear} | Student Name: <b>Bailey Saunders</b> | Student Number:{" "}
          <b>22284386</b> | Date: {currentDate}
        </p>
      </footer>
  );
}
//e
