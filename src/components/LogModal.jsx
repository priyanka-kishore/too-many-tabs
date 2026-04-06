import { useState, useEffect, useRef } from "react";
import { CATEGORIES, CATEGORY_COLORS, EMOTIONS, ACTION_OPTIONS } from "../constants.js";

export default function LogModal({ onSave, onClose }) {
  const [thought, setThought] = useState("");
  const [category, setCategory] = useState("");
  const [emotion, setEmotion] = useState(null);
  const [intensity, setIntensity] = useState(3);
  const [actionTaken, setActionTaken] = useState("nope");
  const inputRef = useRef();

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const canSave = thought.trim() && category && emotion;
  const intensityLabels = ["", "barely there", "low hum", "definitely there", "kinda loud", "SCREAMING"];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backdropFilter: "blur(6px)",
        background: "#0f0d0a99",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: "#17140f",
          border: "1px solid #2d2520",
          borderRadius: "20px 20px 0 0",
          padding: "28px 24px 44px",
          width: "100%",
          maxWidth: 520,
          boxShadow: "0 -20px 60px #000c",
          animation: "slideUp 0.25s ease",
          maxHeight: "92vh",
          overflowY: "auto",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 20,
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#f5f0ea" }}>open a new tab</div>
            <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "monospace" }}>
              what's your brain on right now?
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "#2d2520",
              border: "none",
              color: "#6b7280",
              cursor: "pointer",
              padding: "6px 10px",
              borderRadius: 8,
              fontFamily: "monospace",
            }}
          >
            ✕
          </button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <input
            ref={inputRef}
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="going to the gym, applying to jobs..."
            maxLength={80}
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: "#1e1a17",
              border: "1px solid #2d2520",
              borderRadius: 10,
              padding: "12px 14px",
              color: "#f5f0ea",
              fontSize: 16,
              fontFamily: "'Georgia', serif",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#f59e0b")}
            onBlur={(e) => (e.target.style.borderColor = "#2d2520")}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div
            style={{
              fontSize: 11,
              color: "#6b7280",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 8,
            }}
          >
            which thread?
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {CATEGORIES.map((cat) => {
              const color = CATEGORY_COLORS[cat];
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{
                    background: selected ? `${color}22` : "#1e1a17",
                    border: `1px solid ${selected ? color : "#2d2520"}`,
                    color: selected ? color : "#6b7280",
                    padding: "6px 12px",
                    borderRadius: 99,
                    fontSize: 12,
                    fontFamily: "monospace",
                    cursor: "pointer",
                    fontWeight: selected ? 700 : 400,
                    transition: "all 0.15s",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div
            style={{
              fontSize: 11,
              color: "#6b7280",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 8,
            }}
          >
            tab status (how's it feel?)
          </div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {EMOTIONS.map((e) => (
              <button
                key={e.label}
                onClick={() => setEmotion(e)}
                style={{
                  background: emotion?.label === e.label ? "#f59e0b22" : "#1e1a17",
                  border: `1px solid ${emotion?.label === e.label ? "#f59e0b" : "#2d2520"}`,
                  borderRadius: 10,
                  padding: "8px 10px",
                  cursor: "pointer",
                  fontSize: 13,
                  color: emotion?.label === e.label ? "#f5f0ea" : "#6b7280",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                  transition: "all 0.15s",
                  minWidth: 58,
                }}
              >
                <span style={{ fontSize: 20 }}>{e.emoji}</span>
                <span style={{ fontSize: 9, fontFamily: "monospace" }}>{e.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <div
              style={{
                fontSize: 11,
                color: "#6b7280",
                fontFamily: "monospace",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              how loud is this tab?
            </div>
            <div style={{ fontSize: 11, color: "#f59e0b", fontFamily: "monospace" }}>
              {intensityLabels[intensity]}
            </div>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={intensity}
            onChange={(e) => setIntensity(+e.target.value)}
            style={{ width: "100%", accentColor: "#f59e0b" }}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontSize: 11,
              color: "#6b7280",
              fontFamily: "monospace",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 8,
            }}
          >
            did you actually do anything about it?
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {ACTION_OPTIONS.map((a) => (
              <button
                key={a.value}
                onClick={() => setActionTaken(a.value)}
                style={{
                  flex: 1,
                  padding: "10px 6px",
                  background: actionTaken === a.value ? `${a.color}22` : "#1e1a17",
                  border: `1px solid ${actionTaken === a.value ? a.color : "#2d2520"}`,
                  borderRadius: 10,
                  color: actionTaken === a.value ? a.color : "#6b7280",
                  fontSize: 12,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  textAlign: "center",
                }}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() =>
            canSave &&
            onSave({
              thought: thought.trim(),
              category,
              emotion: emotion?.emoji,
              emotionLabel: emotion?.label,
              intensity,
              actionTaken,
            })
          }
          disabled={!canSave}
          style={{
            width: "100%",
            padding: "14px",
            background: canSave ? "#f59e0b" : "#2d2520",
            border: "none",
            borderRadius: 12,
            color: canSave ? "#0a0800" : "#4b4540",
            fontSize: 15,
            fontWeight: 800,
            cursor: canSave ? "pointer" : "not-allowed",
            fontFamily: "monospace",
            transition: "all 0.2s",
          }}
        >
          {canSave ? "📌 pin this tab" : "fill in the fields above"}
        </button>
      </div>
    </div>
  );
}
