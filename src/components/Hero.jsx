import { useEffect, useRef } from "react";

const HERO_STYLES = {
  section: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    background: "var(--bg-primary)",
  },
  canvas: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background:
      "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(0, 212, 255, 0.05) 0%, transparent 70%), " +
      "radial-gradient(ellipse 40% 30% at 30% 40%, rgba(0, 212, 255, 0.03) 0%, transparent 60%)",
    pointerEvents: "none",
  },
  content: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    maxWidth: "900px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "6px 18px",
    borderRadius: "100px",
    background: "var(--accent-dim)",
    border: "1px solid var(--border-accent)",
    fontSize: "0.8rem",
    color: "var(--accent)",
    letterSpacing: "0.06em",
    marginBottom: "32px",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "var(--accent)",
    display: "inline-block",
    animation: "pulse-dot 2s ease-in-out infinite",
  },
  title: {
    fontSize: "clamp(2.8rem, 6vw, 5rem)",
    fontWeight: 800,
    lineHeight: 1.08,
    letterSpacing: "-0.03em",
    color: "var(--text-primary)",
    marginBottom: "20px",
  },
  accent: {
    background: "linear-gradient(135deg, var(--accent) 0%, #7b61ff 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    fontSize: "1.15rem",
    color: "var(--text-secondary)",
    lineHeight: 1.7,
    maxWidth: "640px",
    margin: "0 auto 40px",
    fontWeight: 300,
  },
  actions: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    flexWrap: "wrap",
  },
  primaryBtn: {
    padding: "14px 40px",
    borderRadius: "var(--radius)",
    background: "var(--accent)",
    color: "#07070a",
    fontSize: "0.95rem",
    fontWeight: 600,
    border: "none",
    cursor: "pointer",
    transition: "all 0.3s ease",
    letterSpacing: "0.02em",
    textDecoration: "none",
  },
  secondaryBtn: {
    padding: "14px 40px",
    borderRadius: "var(--radius)",
    background: "transparent",
    color: "var(--text-primary)",
    fontSize: "0.95rem",
    fontWeight: 500,
    border: "1px solid var(--border)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    letterSpacing: "0.02em",
    textDecoration: "none",
  },
  scrollHint: {
    position: "absolute",
    bottom: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "8px",
    color: "var(--text-muted)",
    fontSize: "0.75rem",
    letterSpacing: "0.08em",
    animation: "fade-in-up 2s ease 2s both",
  },
  scrollBar: {
    width: 1,
    height: 40,
    background: "linear-gradient(to bottom, var(--text-muted), transparent)",
  },
};

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.8 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.speedY = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.6 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.reset();
        if (this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
        ctx.fill();
      }
    }

    const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 8000));
    for (let i = 0; i < count; i++) particles.push(new Particle());

    const drawGrid = () => {
      ctx.strokeStyle = "rgba(0, 212, 255, 0.04)";
      ctx.lineWidth = 0.5;
      const spacing = 80;
      for (let x = 0; x < canvas.width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGrid();
      particles.forEach((p) => { p.update(); p.draw(); });
      drawConnections();
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section id="hero" style={HERO_STYLES.section}>
      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
      <canvas ref={canvasRef} style={HERO_STYLES.canvas} />
      <div style={HERO_STYLES.overlay} />

      <div style={HERO_STYLES.content}>
        <div style={HERO_STYLES.badge}>
          <span style={HERO_STYLES.dot} />
          WMS / ERP 实施顾问
        </div>

        <h1 style={HERO_STYLES.title}>
          陈金辉
          <br />
          <span style={HERO_STYLES.accent}>用系统思维赋能业务增长</span>
        </h1>

        <p style={HERO_STYLES.subtitle}>
          2025 届浙江工业大学信息管理与信息系统专业本科毕业生。
          具备 WMS 系统实施、自动化测试与流程优化实战经验，
          致力于以技术推动企业数字化运营效率提升。
        </p>

        <div style={HERO_STYLES.actions}>
          <a
            href="#about"
            style={HERO_STYLES.primaryBtn}
            onMouseEnter={(e) => { e.target.style.boxShadow = "0 0 30px var(--accent-glow)"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.target.style.boxShadow = "none"; e.target.style.transform = "none"; }}
          >
            了解更多
          </a>
          <a
            href="#contact"
            style={HERO_STYLES.secondaryBtn}
            onMouseEnter={(e) => { e.target.style.borderColor = "var(--accent)"; e.target.style.color = "var(--accent)"; }}
            onMouseLeave={(e) => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--text-primary)"; }}
          >
            联系我 →
          </a>
        </div>
      </div>

      <div style={HERO_STYLES.scrollHint}>
        <span>向下滚动</span>
        <div style={HERO_STYLES.scrollBar} />
      </div>
    </section>
  );
}
