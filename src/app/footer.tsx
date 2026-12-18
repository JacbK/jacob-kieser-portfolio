"use client";

import { Github, Linkedin, Mail, Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const theme =
    getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Still allow switching themes when the browser blocks storage.
  }
}

export default function Footer() {
  return (
    <footer className="links mt-7 grid grid-cols-[max-content_max-content] justify-items-start gap-x-10 text-[0.9375rem] font-medium sm:mt-16 sm:flex sm:flex-wrap sm:gap-6">
      <a href="mailto:jacobk2112@gmail.com">
        <Mail aria-hidden /> email
      </a>
      <a href="https://github.com/JacbK">
        <Github aria-hidden /> github
      </a>
      <a href="https://www.linkedin.com/in/jacobkieser/">
        <Linkedin aria-hidden /> linkedin
      </a>
      <button onClick={toggleTheme}>
        <span className="to-dark">
          <Moon aria-hidden /> dark
        </span>
        <span className="to-light">
          <Sun aria-hidden /> light
        </span>
      </button>
    </footer>
  );
}
