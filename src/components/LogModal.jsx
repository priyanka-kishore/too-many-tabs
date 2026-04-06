import { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext.jsx";
import { CATEGORIES, CATEGORY_COLORS, EMOTIONS, ACTION_OPTIONS } from "../constants.js";

export default function LogModal({ onSave, onClose, initialTab = null, allTabs = [] }) {
  const { theme: t } = useTheme();
  const [thought, setThought] = useState(initialTab?.thought ?? "");
  const [category, setCategory] = useState(initialTab?.category ?? "");
  const [emotion, setEmotion] = useState(
    initialTab ? EMOTIONS.find((e) => e.label === initialTab.emotionLabel) ?? null : null
  );
  const [description, setDescription] = useState(initialTab?.description ?? "");
  const [intensity, setIntensity] = useState(initialTab?.intensity ?? 3);
  const [actionTaken, setActionTaken] = useState(initialTab?.actionTaken ?? "nope");
  const inputRef = useRef();
  const isEditing = initialTab !== null;

  useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const normalizedThought = thought.trim().toLowerCase();
  const isDuplicate =
    normalizedThought.length > 0 &&
    allTabs.some(
      (tab) => tab.id !== initialTab?.id && tab.thought.toLowerCase() === normalizedThought
    );

  const canSave = thought.trim() && category && emotion && !isDuplicate;
  const intensityLabels = ["", "barely there", "low hum", "definitely there", "kinda loud", "SCREAMING"];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        backdropFilter: "blur(6px)",
        background: `${t.bg}99`,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: t.bgModal,
          border: `1px solid ${t.border}`,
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
            <div style={{ fontSize: 18, fontWeight: 800, color: t.text }}>
              {isEditing ? "edit tab" : "open a new tab"}
            </div>
            <div style={{ fontSize: 12, color: t.textMuted, fontFamily: "monospace" }}>
              {isEditing ? "update what's changed" : "what's your brain on right now?"}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: t.bgButton,
              border: "none",
              color: t.textMuted,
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
              background: t.bgCard,
              border: `1px solid ${isDuplicate ? "#ef4444" : t.border}`,
              borderRadius: 10,
              padding: "12px 14px",
              color: t.text,
              fontSize: 16,
              fontFamily: "'Georgia', serif",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = isDuplicate ? "#ef4444" : t.accent)}
            onBlur={(e) => (e.target.style.borderColor = isDuplicate ? "#ef4444" : t.border)}
          />
          {isDuplicate && (
            <div style={{ fontSize: 11, color: "#ef4444", fontFamily: "monospace", marginTop: 6 }}>
              that tab's already open
            </div>
          )}
        </div>

        <div style={{ marginBottom: 16 }}>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="any extra thoughts... (optional)"
            maxLength={500}
            rows={2}
            style={{
              width: "100%",
              boxSizing: "border-box",
              background: t.bgCard,
              border: `1px solid ${t.border}`,
              borderRadius: 10,
              padding: "10px 14px",
              color: t.text,
              fontSize: 13,
              fontFamily: "'Georgia', serif",
              outline: "none",
              resize: "vertical",
              lineHeight: 1.5,
            }}
            onFocus={(e) => (e.target.style.borderColor = t.accent)}
            onBlur={(e) => (e.target.style.borderColor = t.border)}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div
            style={{
              fontSize: 11,
              color: t.textMuted,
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
                    background: selected ? `${color}22` : t.bgCard,
                    border: `1px solid ${selected ? color : t.border}`,
                    color: selected ? color : t.textMuted,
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
              color: t.textMuted,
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
                  background: emotion?.label === e.label ? `${t.accent}22` : t.bgCard,
                  border: `1px solid ${emotion?.label === e.label ? t.accent : t.border}`,
                  borderRadius: 10,
                  padding: "8px 10px",
                  cursor: "pointer",
                  fontSize: 13,
                  color: emotion?.label === e.label ? t.text : t.textMuted,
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
                color: t.textMuted,
                fontFamily: "monospace",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              how loud is this tab?
            </div>
            <div style={{ fontSize: 11, color: t.accent, fontFamily: "monospace" }}>
              {intensityLabels[intensity]}
            </div>
          </div>
          <input
            type="range"
            min={1}
            max={5}
            value={intensity}
            onChange={(e) => setIntensity(+e.target.value)}
            style={{ width: "100%", accentColor: t.accent }}
          />
        </div>

        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontSize: 11,
              color: t.textMuted,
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
                  background: actionTaken === a.value ? `${a.color}22` : t.bgCard,
                  border: `1px solid ${actionTaken === a.value ? a.color : t.border}`,
                  borderRadius: 10,
                  color: actionTaken === a.value ? a.color : t.textMuted,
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
              description: description.trim(),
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
            background: canSave ? t.accent : t.bgButton,
            border: "none",
            borderRadius: 12,
            color: canSave ? t.accentText : t.textVeryMuted,
            fontSize: 15,
            fontWeight: 800,
            cursor: canSave ? "pointer" : "not-allowed",
            fontFamily: "monospace",
            transition: "all 0.2s",
          }}
        >
          {canSave
            ? isEditing ? "✏️ update tab" : "📌 pin this tab"
            : isDuplicate ? "that tab's already open" : "fill in the fields above"}
        </button>
      </div>
    </div>
  );
}
