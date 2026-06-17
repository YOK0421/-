import os

BASE = r"C:\Users\电脑\Documents\个人网站"

files = {}

# ============ Hero.jsx ============
files["src/components/Hero.jsx"] = """import { useEffect, useRef } from "react";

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
"""

# ============ About.jsx ============
files["src/components/About.jsx"] = """const SECTION = {
  padding: "120px 0",
  background: "var(--bg-secondary)",
};

const GRID = {
  display: "grid",
  gridTemplateColumns: "1fr 1.6fr",
  gap: "80px",
  alignItems: "start",
};

const AVATAR_WRAPPER = {
  position: "relative",
};

const AVATAR_FRAME = {
  width: "100%",
  aspectRatio: "1",
  maxWidth: "420px",
  borderRadius: "var(--radius-lg)",
  overflow: "hidden",
  border: "1px solid var(--border-accent)",
  position: "relative",
  background: "linear-gradient(135deg, rgba(0,212,255,0.08) 0%, rgba(123,97,255,0.05) 100%)",
};

const AVATAR_PLACEHOLDER = {
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "4rem",
  fontWeight: 300,
  color: "var(--text-muted)",
  letterSpacing: "0.1em",
};

const DECORATION = {
  position: "absolute",
  top: -12,
  right: -12,
  width: "100%",
  height: "100%",
  borderRadius: "var(--radius-lg)",
  border: "1px solid var(--border-accent)",
  zIndex: -1,
  opacity: 0.4,
};

const TAG = {
  display: "inline-block",
  padding: "6px 16px",
  borderRadius: "100px",
  background: "var(--accent-dim)",
  border: "1px solid var(--border-accent)",
  fontSize: "0.8rem",
  color: "var(--accent)",
  letterSpacing: "0.06em",
  marginBottom: "20px",
};

const HEADING = {
  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: "-0.02em",
  marginBottom: "24px",
};

const TEXT = {
  fontSize: "1rem",
  color: "var(--text-secondary)",
  lineHeight: 1.8,
  marginBottom: "16px",
  fontWeight: 300,
};

const STATS_GRID = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "24px",
  marginTop: "40px",
};

const STAT_CARD = {
  padding: "24px",
  borderRadius: "var(--radius)",
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
  textAlign: "center",
  transition: "all 0.3s ease",
};

const STAT_NUM = {
  fontSize: "2rem",
  fontWeight: 700,
  color: "var(--accent)",
  lineHeight: 1,
  marginBottom: "6px",
};

const STAT_LABEL = {
  fontSize: "0.8rem",
  color: "var(--text-muted)",
  letterSpacing: "0.04em",
};

const INFO_LIST = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  marginTop: "28px",
  padding: "24px",
  borderRadius: "var(--radius)",
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
};

const INFO_ROW = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  fontSize: "0.9rem",
  color: "var(--text-secondary)",
};

const INFO_LABEL = {
  color: "var(--text-muted)",
  minWidth: "60px",
  fontSize: "0.8rem",
  letterSpacing: "0.04em",
};

export default function About() {
  return (
    <section id="about" style={SECTION}>
      <div className="section-container">
        <div style={GRID}>
          {/* Left: Avatar */}
          <div style={AVATAR_WRAPPER}>
            <div style={DECORATION} />
            <div style={AVATAR_FRAME}>
              <div style={AVATAR_PLACEHOLDER}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "5rem", marginBottom: "8px" }}>👨‍💻</div>
                  <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 400 }}>WMS / ERP 实施顾问</div>
                </div>
              </div>
            </div>

            <div style={INFO_LIST}>
              <div style={INFO_ROW}>
                <span style={INFO_LABEL}>姓名</span>
                <span>陈金辉</span>
              </div>
              <div style={INFO_ROW}>
                <span style={INFO_LABEL}>毕业</span>
                <span>浙江工业大学 2025 届</span>
              </div>
              <div style={INFO_ROW}>
                <span style={INFO_LABEL}>专业</span>
                <span>信息管理与信息系统</span>
              </div>
              <div style={INFO_ROW}>
                <span style={INFO_LABEL}>邮箱</span>
                <span style={{ color: "var(--accent)" }}>1139232136@qq.com</span>
              </div>
              <div style={INFO_ROW}>
                <span style={INFO_LABEL}>电话</span>
                <span>(+86) 19557798299</span>
              </div>
              <div style={INFO_ROW}>
                <span style={INFO_LABEL}>坐标</span>
                <span>杭州 / 温州</span>
              </div>
            </div>
          </div>

          {/* Right: Bio */}
          <div>
            <div style={TAG}>关于我</div>
            <h2 style={HEADING}>
              从信息系统到业务落地
              <br />
              让数据驱动高效决策
            </h2>
            <p style={TEXT}>
              2025 年毕业于浙江工业大学信息管理与信息系统专业，具备扎实的
              Python、Java、SQL 等编程基础与数据分析能力。在校期间担任
              管理学院学生会文体负责人，累计策划执行活动 5000+ 人次。
            </p>
            <p style={TEXT}>
              曾在上海新炬网络（上市公司）担任功能测试实习生，主导自动化测试
              框架搭建与二次开发，将核心业务自动化测试成功率从 70% 提升至 97%。
              后在顺丰速运（世界 500 强）担任管培生，深入仓储一线，主导 WMS
              系统方案设计与实施优化，将单环节作业时效提升 30%，累计为企业
              节省人力成本 5 万余元。
            </p>

            <div style={STATS_GRID}>
              {[
                { num: "10+", label: "服务客户" },
                { num: "97%", label: "自动化成功率" },
                { num: "30%", label: "作业时效提升" },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={STAT_CARD}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-accent)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "none"; }}
                >
                  <div style={STAT_NUM}>{stat.num}</div>
                  <div style={STAT_LABEL}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
"""

# ============ Strengths.jsx ============
files["src/components/Strengths.jsx"] = """const SECTION = {
  padding: "120px 0",
  background: "var(--bg-primary)",
};

const HEADER = {
  textAlign: "center",
  marginBottom: "72px",
};

const TAG = {
  display: "inline-block",
  padding: "6px 16px",
  borderRadius: "100px",
  background: "var(--accent-dim)",
  border: "1px solid var(--border-accent)",
  fontSize: "0.8rem",
  color: "var(--accent)",
  letterSpacing: "0.06em",
  marginBottom: "20px",
};

const HEADING = {
  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
  fontWeight: 700,
  letterSpacing: "-0.02em",
};

const SUBTITLE = {
  fontSize: "1rem",
  color: "var(--text-secondary)",
  marginTop: "12px",
  fontWeight: 300,
};

const GRID = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "24px",
};

const CARD = {
  padding: "40px 32px",
  borderRadius: "var(--radius-lg)",
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
  transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
  cursor: "default",
  position: "relative",
  overflow: "hidden",
};

const ICON_WRAPPER = {
  width: "52px",
  height: "52px",
  borderRadius: "12px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.5rem",
  marginBottom: "24px",
  border: "1px solid var(--border-accent)",
  background: "var(--accent-dim)",
  transition: "all 0.3s ease",
};

const CARD_TITLE = {
  fontSize: "1.2rem",
  fontWeight: 600,
  marginBottom: "12px",
  letterSpacing: "-0.01em",
};

const CARD_DESC = {
  fontSize: "0.9rem",
  color: "var(--text-secondary)",
  lineHeight: 1.7,
  fontWeight: 300,
};

const SKILL_TAGS = {
  display: "flex",
  flexWrap: "wrap",
  gap: "8px",
  marginTop: "20px",
};

const TAG_ITEM = {
  padding: "4px 12px",
  borderRadius: "6px",
  fontSize: "0.75rem",
  background: "rgba(255,255,255,0.04)",
  color: "var(--text-muted)",
  border: "1px solid var(--border)",
};

const cards = [
  {
    icon: "📦",
    title: "WMS 系统实施与优化",
    desc: "曾在顺丰速运主导多套定制化 WMS 系统方案设计，深入仓储一线诊断流程瓶颈，对入库、拣货、盘点等环节进行系统配置调优及二次开发需求提炼。",
    tags: ["WMS", "仓储物流", "精益生产", "流程诊断"],
  },
  {
    icon: "🤖",
    title: "自动化测试与质量保障",
    desc: "主导部门级自动化测试框架搭建与二次开发，将核心业务自动化成功率从 70% 提升至 97%。结合日志分析与抓包工具精准定位系统缺陷。",
    tags: ["自动化测试", "缺陷定位", "Python", "Selenium"],
  },
  {
    icon: "📋",
    title: "需求分析与方案定制",
    desc: "深入对接食品、美妆、鞋服、3C 等行业十余家核心客户，精准把握业务痛点，主导完成多套定制化系统解决方案的设计与落地。",
    tags: ["需求调研", "方案设计", "BRD/PRD", "客户沟通"],
  },
  {
    icon: "📊",
    title: "数据分析与系统思维",
    desc: "具备扎实的数据结构与算法基础，熟练运用 Python、MySQL、R 语言进行数据分析，能将业务问题转化为可量化的系统逻辑。",
    tags: ["Python", "MySQL", "R语言", "数据分析"],
  },
  {
    icon: "🔧",
    title: "系统配置与二次开发",
    desc: "深入一线仓储作业现场，运用精益生产理念进行系统流程诊断与 WMS 配置调优，提炼二次开发需求，成功将单环节作业时效提升 30%。",
    tags: ["系统配置", "二次开发", "SQL", "流程优化"],
  },
  {
    icon: "🎯",
    title: "项目管理与团队协作",
    desc: "担任学生会文体负责人期间，策划组织十余场大型活动，累计参与 5000+ 人次。擅长任务分解、优先级排序与跨部门高效协同。",
    tags: ["活动策划", "团队协作", "时间管理", "跨部门沟通"],
  },
];

export default function Strengths() {
  return (
    <section id="strengths" style={SECTION}>
      <div className="section-container">
        <div style={HEADER}>
          <div style={TAG}>核心能力</div>
          <h2 style={HEADING}>专业优势</h2>
          <p style={SUBTITLE}>
            理论与实践并重，从校园到职场的实战积累
          </p>
        </div>

        <div style={GRID}>
          {cards.map((card, i) => (
            <div
              key={i}
              style={CARD}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--border-accent)";
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.background = "var(--bg-card-hover)";
                e.currentTarget.style.boxShadow = "0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(0,212,255,0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.background = "var(--bg-card)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div
                style={ICON_WRAPPER}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "#07070a"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--accent-dim)"; e.currentTarget.style.color = "inherit"; }}
              >
                {card.icon}
              </div>
              <h3 style={CARD_TITLE}>{card.title}</h3>
              <p style={CARD_DESC}>{card.desc}</p>
              <div style={SKILL_TAGS}>
                {card.tags.map((tag, j) => (
                  <span key={j} style={TAG_ITEM}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
"""

# ============ Contact.jsx ============
files["src/components/Contact.jsx"] = """const SECTION = {
  position: "relative",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "var(--bg-primary)",
  overflow: "hidden",
};

const BG_GRADIENT = {
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 60%), " +
    "radial-gradient(ellipse 30% 20% at 30% 60%, rgba(123,97,255,0.03) 0%, transparent 50%)",
  pointerEvents: "none",
};

const CONTENT = {
  position: "relative",
  zIndex: 2,
  textAlign: "center",
  maxWidth: "720px",
};

const TAG = {
  display: "inline-block",
  padding: "6px 16px",
  borderRadius: "100px",
  background: "var(--accent-dim)",
  border: "1px solid var(--border-accent)",
  fontSize: "0.8rem",
  color: "var(--accent)",
  letterSpacing: "0.06em",
  marginBottom: "24px",
};

const HEADING = {
  fontSize: "clamp(2rem, 4vw, 3.5rem)",
  fontWeight: 700,
  lineHeight: 1.15,
  letterSpacing: "-0.03em",
  marginBottom: "16px",
};

const SUBTITLE = {
  fontSize: "1.05rem",
  color: "var(--text-secondary)",
  lineHeight: 1.7,
  fontWeight: 300,
  marginBottom: "56px",
};

const CONTACT_GRID = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "20px",
  marginBottom: "56px",
};

const CONTACT_CARD = {
  padding: "32px 20px",
  borderRadius: "var(--radius)",
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
  transition: "all 0.3s ease",
  textDecoration: "none",
  color: "inherit",
  display: "block",
};

const CONTACT_ICON = {
  fontSize: "1.8rem",
  marginBottom: "12px",
};

const CONTACT_LABEL = {
  fontSize: "0.8rem",
  color: "var(--text-muted)",
  letterSpacing: "0.04em",
  marginBottom: "4px",
};

const CONTACT_VALUE = {
  fontSize: "0.95rem",
  color: "var(--text-primary)",
  fontWeight: 500,
};

const DIVIDER = {
  width: "60px",
  height: "1px",
  background: "var(--border-accent)",
  margin: "0 auto 40px",
};

const FOOTER_TEXT = {
  fontSize: "0.8rem",
  color: "var(--text-muted)",
  letterSpacing: "0.04em",
};

const contacts = [
  {
    icon: "📧",
    label: "邮箱",
    value: "1139232136@qq.com",
    href: "mailto:1139232136@qq.com",
  },
  {
    icon: "📱",
    label: "电话",
    value: "(+86) 19557798299",
    href: "tel:+8619557798299",
  },
  {
    icon: "📍",
    label: "坐标",
    value: "杭州 / 温州",
    href: null,
  },
];

export default function Contact() {
  return (
    <section id="contact" style={SECTION}>
      <style>{`
        .contact-particle {
          position: absolute;
          border-radius: 50%;
          background: var(--accent);
          pointer-events: none;
          opacity: 0.03;
          animation: float-particle 20s infinite linear;
        }
        @keyframes float-particle {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(-100vh) rotate(720deg); }
        }
      `}</style>

      <div style={BG_GRADIENT} />
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="contact-particle"
          style={{
            width: Math.random() * 6 + 2 + "px",
            height: Math.random() * 6 + 2 + "px",
            left: Math.random() * 100 + "%",
            bottom: "-10px",
            animationDelay: Math.random() * 20 + "s",
            animationDuration: Math.random() * 15 + 15 + "s",
          }}
        />
      ))}

      <div style={CONTENT}>
        <div style={TAG}>联系我</div>
        <h2 style={HEADING}>
          期待与你交流
          <br />
          共同探索数字化未来
        </h2>
        <p style={SUBTITLE}>
          如果你在寻找 WMS 系统实施、自动化测试或流程优化方向的伙伴，
          欢迎随时联系，期待与你合作。
        </p>

        <div style={CONTACT_GRID}>
          {contacts.map((item, i) => {
            const Wrapper = item.href ? "a" : "div";
            const extraProps = item.href ? { href: item.href } : {};
            return (
              <Wrapper
                key={i}
                style={CONTACT_CARD}
                {...extraProps}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-accent)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={CONTACT_ICON}>{item.icon}</div>
                <div style={CONTACT_LABEL}>{item.label}</div>
                <div style={CONTACT_VALUE}>{item.value}</div>
              </Wrapper>
            );
          })}
        </div>

        <div style={DIVIDER} />
        <div style={FOOTER_TEXT}>
          © 2026 陈金辉 · WMS/ERP 实施顾问 · 用系统思维赋能业务增长
        </div>
      </div>
    </section>
  );
}
"""

# ============ Write all files ============
for path, content in files.items():
    full = os.path.join(BASE, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content.lstrip("\n"))
    print(f"Wrote: {path}")

print("\nAll files updated!")
