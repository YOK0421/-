import { useState, useEffect } from "react";

const navLinks = [
  { label: "首页", href: "#hero" },
  { label: "关于我", href: "#about" },
  { label: "核心能力", href: "#strengths" },
  { label: "联系我", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = ["hero", "about", "strengths", "contact"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? "12px 0" : "20px 0",
        background: scrolled
          ? "rgba(7, 7, 10, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }}
    >
      <div className="section-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a
          href="#hero"
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--text-primary)",
            textDecoration: "none",
          }}
        >
          返回顶部
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: "0.875rem",
                fontWeight: active === link.href.slice(1) ? 600 : 400,
                color: active === link.href.slice(1) ? "var(--accent)" : "var(--text-secondary)",
                textDecoration: "none",
                transition: "color 0.3s ease",
                position: "relative",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => { e.target.style.color = "var(--text-primary)"; }}
              onMouseLeave={(e) => {
                e.target.style.color = active === link.href.slice(1) ? "var(--accent)" : "var(--text-secondary)";
              }}
            >
              {link.label}
              {active === link.href.slice(1) && (
                <span
                  style={{
                    position: "absolute",
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: "var(--accent)",
                    borderRadius: 1,
                  }}
                />
              )}
            </a>
          ))}

          
        </div>
      </div>
    </nav>
  );
}
