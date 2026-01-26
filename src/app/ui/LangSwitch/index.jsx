"use client";

import { useRouter, useSearchParams } from "next/navigation";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


export default function LanguageSwitcher() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentLang = searchParams.get("lang") || "en";

  const changeLang = (lang) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", lang);
    router.push(`?${params.toString()}`);
  };

  const label = currentLang === "en" ? "English" : "العربية";

  return (
    <div className="dropdown">
      <button
        className="btn btn-dark dropdown-toggle px-2 py-1 rounded-3 border shadow-sm"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        style={{
          fontWeight: 500,
          fontSize: "15px",
        }}
      >
        {label}
      </button>

      <ul className="dropdown-menu shadow-sm rounded-3">
        <li>
          <button
            className="dropdown-item"
            onClick={() => changeLang("en")}
          >
            English
          </button>
        </li>
        <li>
          <button
            className="dropdown-item"
            onClick={() => changeLang("ar")}
          >
            العربية
          </button>
        </li>
      </ul>
    </div>
  );
}
