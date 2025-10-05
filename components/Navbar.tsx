"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const Navbar = () => {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;
  console.log("Current them is " + currentTheme);

  return (
    <nav className=" shadow-4xl flex justify-end items-center p-4">
      <button
        onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
        className="p-2 lg:p-4 rounded-full hover:bg-gray-200 cursor-pointer">
        <i
          className={`h-5 w-5 md:text-xl lg:text-2xl pi ${
            currentTheme === "dark" ? "pi-sun" : "pi-moon"
          }`}
        />
      </button>
    </nav>
  );
};

export default Navbar;
