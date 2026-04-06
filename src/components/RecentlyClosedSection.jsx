import { useState } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { CATEGORY_COLORS } from "../constants.js";
import { timeAgo } from "../utils.js";

export default function RecentlyClosedSection({ tabs, onReactivate }) {
  const { theme: t } = useTheme();
  const [expanded, setExpanded] = useState(false);
  if (tabs.length === 0) return null;

  return (
    <div style={{ marginTop: 32 }}>
      <button
        onClick={() => setExpanded((e) => !e)}
        style={{
          background: "none",
          border: "none",
          display: "flex",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
          padding: "4px 0",
          width: "100%",
        }}
      >
        <div style={{ flex: 1, height: 1, background: t.bgCard }} />
        <span
          style={{
            fontSize: 11,
            color: t.textVeryMuted,
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ opacity: 0.5 }}>{expanded ? "▲" : "▼"}</span>
          recently closed · {tabs.length}
        </span>
        <div style={{ flex: 1, height: 1, background: t.bgCard }} />
      </button>

      {expanded && (
        <div
          style={{
            marginTop: 12,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            animation: "fadeIn 0.2s ease",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: t.textVeryMuted,
              fontFamily: "monospace",
              textAlign: "center",
              marginBottom: 4,
            }}
          >
            these aren't affecting your active data ✓
          </div>
          {tabs.map((tab) => {
            const color = CATEGORY_COLORS[tab.category] || t.textMuted;
            return (
              <div
                key={tab.id}
                style={{
                  background: t.bgInset,
                  border: `1px solid ${t.border}`,
                  borderRadius: 10,
                  padding: "12px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  opacity: 0.7,
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 4,
                      flexWrap: "wrap",
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 99,
                        background: color,
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: 13, color: t.textSecondary }}>{tab.thought}</span>
                  </div>
                  <div style={{ fontSize: 11, color: t.textVeryMuted, fontFamily: "monospace" }}>
                    {tab.emotion} {tab.emotionLabel} · closed {timeAgo(tab.closedAt)}
                  </div>
                </div>
                <button
                  onClick={() => onReactivate(tab.id)}
                  title="Back on my mind"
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
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = t.accent;
                    e.currentTarget.style.borderColor = `${t.accent}44`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = t.textMuted;
                    e.currentTarget.style.borderColor = t.border;
                  }}
                >
                  ↑ reopen
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
