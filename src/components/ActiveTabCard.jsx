import { useRef } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { CATEGORY_COLORS, ACTION_OPTIONS } from "../constants.js";
import { timeAgo } from "../utils.js";
import Tooltip from "./Tooltip.jsx";

export default function ActiveTabCard({ tab, onDeactivate, onEdit, onDragStart, onDragEnd }) {
  const { theme: t } = useTheme();
  const color = CATEGORY_COLORS[tab.category] || t.textMuted;
  const action = ACTION_OPTIONS.find((a) => a.value === tab.actionTaken);
  const cardRef = useRef(null);

  return (
    <div
      ref={cardRef}
      style={{
        position: "relative",
        display: "flex",
        background: t.bgCard,
        border: `1px solid ${color}44`,
        borderTop: `3px solid ${color}`,
        borderRadius: "0 0 12px 12px",
        transition: "transform 0.15s",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      {/* Left drag handle */}
      <div
        data-drag-handle
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", String(tab.id));
          if (cardRef.current) e.dataTransfer.setDragImage(cardRef.current, 20, 40);
          onDragStart?.();
        }}
        onDragEnd={() => onDragEnd?.()}
        style={{
          width: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          cursor: "grab",
          color: t.textVeryMuted,
          borderRight: `1px solid ${t.border}44`,
          fontSize: 13,
          userSelect: "none",
          transition: "color 0.15s, background 0.15s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = t.textMuted;
          e.currentTarget.style.background = `${t.border}33`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = t.textVeryMuted;
          e.currentTarget.style.background = "transparent";
        }}
      >
        ⠿
      </div>

      {/* Card content */}
      <div style={{ flex: 1, padding: "16px 16px 32px" }}>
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
            {tab.description && (
              <p style={{ margin: "0 0 10px", fontSize: 13, color: t.textSecondary, lineHeight: 1.5, fontStyle: "italic" }}>
                {tab.description}
              </p>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: t.textSecondary }}>
                {tab.emotion} {tab.emotionLabel}
              </span>
              <Tooltip content={`loudness: ${tab.intensity}/5 — ${["", "barely there", "low hum", "definitely there", "kinda loud", "SCREAMING"][tab.intensity]}`}>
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
              </Tooltip>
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

        <button
          onClick={() => onEdit(tab)}
          title="Edit this tab"
          style={{
            position: "absolute",
            bottom: 8,
            right: 10,
            background: "none",
            border: "none",
            color: t.textVeryMuted,
            cursor: "pointer",
            fontSize: 10,
            fontFamily: "monospace",
            padding: "2px 4px",
            borderRadius: 4,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = t.accent)}
          onMouseLeave={(e) => (e.currentTarget.style.color = t.textVeryMuted)}
        >
          ✎ edit
        </button>
      </div>
    </div>
  );
}
