const SECTION = {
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
    desc: "曾在顺丰速运主导多套定制化 WMS 系统方案设计与落地，深入仓储一线诊断流程瓶颈，对入库、拣货、盘点等核心环节进行系统配置调优及二次开发需求提炼，显著提升仓内作业效率。",
    tags: ["WMS", "仓储物流", "精益生产", "流程优化"],
  },
  {
    icon: "🤖",
    title: "自动化测试与质量保障",
    desc: "主导部门级自动化测试框架搭建与二次开发，将核心业务自动化测试成功率从 70% 提升至 97%。结合日志分析与抓包工具精准定位系统缺陷，为多款产品发布质量保驾护航。",
    tags: ["自动化测试", "质量保障", "Python", "Selenium"],
  },
  {
    icon: "📋",
    title: "需求分析与方案定制",
    desc: "深入对接食品、美妆、鞋服、3C 等行业十余家核心客户，精准把握业务痛点与场景需求，主导完成多套定制化系统解决方案的设计、实施与迭代优化。",
    tags: ["需求调研", "方案设计", "BRD/PRD", "客户沟通"],
  },
  {
    icon: "📊",
    title: "数据分析与系统思维",
    desc: "具备扎实的数据结构与算法基础，熟练运用 Python、MySQL、R 语言进行数据分析与可视化，擅长将复杂的业务问题拆解为可量化的系统逻辑与数据策略。",
    tags: ["Python", "MySQL", "R语言", "数据可视化"],
  },
  {
    icon: "🔧",
    title: "系统配置与二次开发",
    desc: "深入仓储作业现场，运用精益生产理念进行系统流程诊断与 WMS 配置调优，提炼二次开发需求并协同开发团队落地，成功将单环节作业时效提升 30%。",
    tags: ["系统配置", "二次开发", "SQL", "流程优化"],
  },
  {
    icon: "🎯",
    title: "项目管理与团队协作",
    desc: "管理客户项目 10+ 家，带领过十余人的团队。擅长项目全生命周期管理、任务分解与优先级排序，驱动跨部门高效协同，确保项目按时交付与质量达标。",
    tags: ["项目管理", "团队带领", "跨部门协同", "客户管理"],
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
