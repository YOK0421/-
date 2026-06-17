const SECTION = {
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
