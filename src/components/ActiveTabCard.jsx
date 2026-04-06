import { useTheme } from "../context/ThemeContext.jsx";
import { CATEGORY_COLORS, ACTION_OPTIONS } from "../constants.js";
import { timeAgo } from "../utils.js";

export default function ActiveTabCard({ tab, onDeactivate }) {
  const { theme: t } = useTheme();
  const color = CATEGORY_COLORS[tab.category] || t.textMuted;
  const action = ACTION_OPTIONS.find((a) => a.value === tab.actionTaken);

  return (
    <div
      style={{
        background: t.bgCard,
        border: `1px solid ${color}44`,
        borderTop: `3px solid ${color}`,
        borderRadius: "0 0 12px 12px",
        padding: "16px",
        transition: "transform 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span
              style={{
                background: `${color}22`,
                color,
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 99,
                letterSpacing: "0.05em",
                fontFamily: "monospace",
                textTransform: "uppercase",
              }}
            >
              {tab.category}
            </span>
            <span style={{ fontSize: 11, color: t.textMuted, fontFamily: "monospace" }}>{timeAgo(tab.timestamp)}</span>
          </div>
          <p style={{ margin: "0 0 10px", fontSize: 16, color: t.text, fontWeight: 600, lineHeight: 1.4 }}>
            {tab.thought}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: t.textSecondary }}>
              {tab.emotion} {tab.emotionLabel}
            </span>
            <div style={{ display: "flex", gap: 3 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 2,
                    background: i <= tab.intensity ? color : t.bgButton,
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: 12, color: action?.color, fontWeight: 600, fontFamily: "monospace" }}>
              {action?.label}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDeactivate(tab.id)}
          title="Not on my mind anymore"
          style={{
            background: t.bgButton,
            border: `1px solid ${t.border}`,
            color: t.textMuted,
            cursor: "pointer",
            fontSize: 11,
            padding: "5px 10px",
            borderRadius: 6,
            fontFamily: "monospace",
            flexShrink: 0,
            transition: "all 0.15s",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = t.accentHover;
            e.currentTarget.style.borderColor = `${t.accentHover}44`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = t.textMuted;
            e.currentTarget.style.borderColor = t.border;
          }}
        >
          ✕ not anymore
        </button>
      </div>
    </div>
  );
}
