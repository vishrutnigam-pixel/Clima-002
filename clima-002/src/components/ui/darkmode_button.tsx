import { Moon, Sun } from "lucide-react";
import React, { useEffect, useState } from "react";

const DarkModeButton = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-1.5 border rounded-md text-sm dark:border-yellow-600 border-gray-500 flex items-center cursor-pointer scale-90 rotate-0"
    >
      {darkMode ? (
        <Sun className="h-6 w-6 text-yellow-500 rotate-0 transition-all scale-88" />
      ) : (
        <Moon className="h-6 w-6 text-blue-500 rotate-0 transition-all scale-85" />
      )}
    </button>
  );
};

export default DarkModeButton;