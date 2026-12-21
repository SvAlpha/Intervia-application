import react from "react";
export default function InterviaHeader() {
  return (
    <header
      style={{
        width: "100%",
        height: "68px",
        display: "flex",
        alignItems: "center",
        padding: "0 clamp(20px, 4vw, 64px)",
        backgroundColor: "#191A1E",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          userSelect: "none",
        }}
      >
        {/* Intervia Logo */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="8" cy="9" r="5.5" fill="#9699FA" />

          <path
            d="M3 17H10C13 17 14 18 15 21L20 33L34 7
               C35 5 37 4 39 4H46C47 4 48 5 47 7
               L28 42C27 44 25 45 22 45H18
               C15 45 13 43 12 41L2 20
               C1 18 2 17 3 17Z"
            fill="#9699FA"
          />
        </svg>

        {/* Brand Name */}
        <span
          style={{
            fontFamily: "'Geist', 'Inter', 'Segoe UI', sans-serif",
            fontSize: "26px",
            fontWeight: 650,
            letterSpacing: "-1.1px",
            color: "#F5F5F7",
            lineHeight: 1,
          }}
        >
          Intervia
        </span>
      </div>
    </header>
  );
}

