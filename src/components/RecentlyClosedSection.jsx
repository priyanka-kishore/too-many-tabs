import { useState } from "react";
import { CATEGORY_COLORS } from "../constants.js";
import { timeAgo } from "../utils.js";

export default function RecentlyClosedSection({ tabs, onReactivate }) {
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
        <div style={{ flex: 1, height: 1, background: "#1e1a17" }} />
        <span
          style={{
            fontSize: 11,
            color: "#4b4540",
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
        <div style={{ flex: 1, height: 1, background: "#1e1a17" }} />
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
              color: "#4b4540",
              fontFamily: "monospace",
              textAlign: "center",
              marginBottom: 4,
            }}
          >
            these aren't affecting your active data ✓
          </div>
          {tabs.map((tab) => {
            const color = CATEGORY_COLORS[tab.category] || "#6b7280";
            return (
              <div
                key={tab.id}
                style={{
                  background: "#13110e",
                  border: "1px solid #1e1a17",
                  borderRadius: 10,
                  padding: "12px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  opacity: 0.6,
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
                    <span style={{ fontSize: 13, color: "#a09080" }}>{tab.thought}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#4b4540", fontFamily: "monospace" }}>
                    {tab.emotion} {tab.emotionLabel} · closed {timeAgo(tab.closedAt)}
                  </div>
                </div>
                <button
                  onClick={() => onReactivate(tab.id)}
                  title="Back on my mind"
                  style={{
                    background: "#1e1a17",
                    border: "1px solid #2d2520",
                    color: "#6b7280",
                    cursor: "pointer",
                    fontSize: 11,
                    padding: "5px 10px",
                    borderRadius: 6,
                    fontFamily: "monospace",
                    flexShrink: 0,
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#f59e0b";
                    e.currentTarget.style.borderColor = "#f59e0b44";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#6b7280";
                    e.currentTarget.style.borderColor = "#2d2520";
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
