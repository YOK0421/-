const SECTION = {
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
              <img
                src="/photo.jpg"
                alt="陈金辉证件照"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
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
