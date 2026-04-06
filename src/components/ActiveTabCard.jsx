import { CATEGORY_COLORS, ACTION_OPTIONS } from "../constants.js";
import { timeAgo } from "../utils.js";

export default function ActiveTabCard({ tab, onDeactivate }) {
  const color = CATEGORY_COLORS[tab.category] || "#6b7280";
  const action = ACTION_OPTIONS.find((a) => a.value === tab.actionTaken);

  return (
    <div
      style={{
        background: "#1e1a17",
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
            <span style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace" }}>{timeAgo(tab.timestamp)}</span>
          </div>
          <p style={{ margin: "0 0 10px", fontSize: 16, color: "#f5f0ea", fontWeight: 600, lineHeight: 1.4 }}>
            {tab.thought}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: "#a09080" }}>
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
                    background: i <= tab.intensity ? color : "#2d2520",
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
            background: "#2d2520",
            border: "1px solid #3d3028",
            color: "#6b7280",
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
            e.currentTarget.style.background = "#3d2520";
            e.currentTarget.style.color = "#f97316";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#2d2520";
            e.currentTarget.style.color = "#6b7280";
          }}
        >
          ✕ not anymore
        </button>
      </div>
    </div>
  );
}
