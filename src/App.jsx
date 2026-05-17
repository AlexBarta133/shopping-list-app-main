import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import ShoppingListsPage from "./pages/ShoppingListsPage";
import ShoppingListDetailPage from "./pages/ShoppingListDetailPage";

import { translations } from "./i18n";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [lang, setLang] = useState(
    localStorage.getItem("lang") || "cs"
  );

  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem("lang", lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    document.body.dataset.theme = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <div className="app">

      {/* TOP BAR */}
      <div className="topbar">
        <button onClick={() => setDarkMode(v => !v)}>
          {darkMode ? "Light mode" : "Dark mode"}
        </button>

        <button onClick={() => setLang(l => (l === "cs" ? "en" : "cs"))}>
          {lang === "cs" ? "EN" : "CZ"}
        </button>
      </div>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/lists" />} />

          <Route
            path="/lists"
            element={<ShoppingListsPage t={t} />}
          />

          <Route
            path="/lists/:id"
            element={<ShoppingListDetailPage t={t} />}
          />
        </Routes>
      </BrowserRouter>

    </div>
  );
}