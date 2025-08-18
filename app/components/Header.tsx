"use client";
import { useState, useEffect } from "react"; // Importing useState and useEffect hooks from React
import { useRouter, usePathname } from "next/navigation"; // Importing useRouter and usePathname from Next.js for navigation

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
 // Initializing state for menu visibility and theme

 // Using Next.js router and pathname for navigation
  const router = useRouter();
  const pathname = usePathname();

  const savePage = (path: string) => {
    document.cookie = `lastPage=${path}; path=/; max-age=31536000`;
    router.push(path);
  };

  //Always restore last visited page (except if already on it)
  useEffect(() => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("lastPage="));

    if (cookie) {
      const lastPage = cookie.split("=")[1];
      if (lastPage && lastPage !== pathname) {
        router.push(lastPage);
      }
    }
  }, [pathname, router]);

  // theme (light mode default)
  useEffect(() => {
    document.body.style.background = "#fff";
    document.body.style.color = "#000";

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.style.background = savedTheme === "dark" ? "#111" : "#fff";
      document.body.style.color = savedTheme === "dark" ? "#fff" : "#000";
    }
  }, []);
// this just toggles the theme between light and dark modes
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
        flexDirection: "column",
        alignItems: "center",
        padding: "10px 20px",
        background: theme === "dark" ? "#222" : "#eee",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <div style={{ fontWeight: "bold", fontSize: "24px", marginBottom: "8px" }}>Web App</div>

      <nav
        aria-label="Main navigation"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>Student No. 22284386</span>
          <p>|</p>  {/* Savepage is used for cookies */}
          <button onClick={() => savePage("/")}>Tabs</button>
          <button onClick={() => savePage("/pre-lab")}>Pre-lab Quest</button>
          <button onClick={() => savePage("/escape-room")}>Escape Room</button>
          <button onClick={() => savePage("/coding-races")}>Coding Races</button>
          <button onClick={() => savePage("/about")}>About</button>
        </div>

        
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          {/*Theme mode toggler */}
          <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <input
              type="checkbox"
              checked={theme === "dark"}
              onChange={toggleTheme}
            />
            Dark Mode
          </label>

          {/* hamburger menu - animation/transition came from ChatGPT */}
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
