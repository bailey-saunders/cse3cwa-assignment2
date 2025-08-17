// app/components/Footer.tsx
"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const currentDate = new Date().toLocaleDateString();

  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-900 text-center py-4 mt-10 border-t">
      <p className="text-sm text-gray-600 dark:text-gray-300">
        © {currentYear} | Student Name: <b>Your Name</b> | Student Number: <b>12345678</b> | Date: {currentDate}
      </p>
    </footer>
  );
}
//e
