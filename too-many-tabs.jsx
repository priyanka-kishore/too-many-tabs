import { useState, useEffect, useRef } from "react";

const EMOTIONS = [
  { emoji: "😬", label: "dreading" },
  { emoji: "😤", label: "guilty" },
  { emoji: "🤩", label: "excited" },
  { emoji: "😰", label: "anxious" },
  { emoji: "🥺", label: "hopeful" },
  { emoji: "😶", label: "meh" },
  { emoji: "🔥", label: "motivated" },
  { emoji: "🤯", label: "overwhelmed" },
];

const CATEGORIES = ["Health", "Career", "Finance", "Creative", "Social", "Personal"];

const CATEGORY_COLORS = {
  Health: "#f97316",
  Career: "#8b5cf6",
  Finance: "#10b981",
  Creative: "#ec4899",
  Social: "#3b82f6",
  Personal: "#f59e0b",
};

const ACTION_OPTIONS = [
  { value: "yep", label: "✅ Yep, did it", color: "#10b981" },
  { value: "kinda", label: "🌀 Kinda sorta", color: "#f59e0b" },
  { value: "nope", label: "💤 Just thinking", color: "#6b7280" },
];

const SEED_TABS = [
  { id: 1, thought: "going to the gym", category: "Health", emotion: "😤", emotionLabel: "guilty", intensity: 4, actionTaken: "nope", active: true, timestamp: Date.now() - 86400000 * 2, closedAt: null },
  { id: 2, thought: "applying to jobs", category: "Career", emotion: "😬", emotionLabel: "dreading", intensity: 5, actionTaken: "nope", active: true, timestamp: Date.now() - 86400000, closedAt: null },
  { id: 3, thought: "building an app to make money", category: "Creative", emotion: "🤩", emotionLabel: "excited", intensity: 4, actionTaken: "kinda", active: true, timestamp: Date.now() - 3600000 * 5, closedAt: null },
  { id: 4, thought: "saving more money", category: "Finance", emotion: "😰", emotionLabel: "anxious", intensity: 3, actionTaken: "nope", active: false, timestamp: Date.now() - 86400000 * 3, closedAt: Date.now() - 3600000 * 2 },
  { id: 5, thought: "calling my parents more", category: "Social", emotion: "🥺", emotionLabel: "hopeful", intensity: 2, actionTaken: "nope", active: false, timestamp: Date.now() - 86400000 * 4, closedAt: Date.now() - 86400000 },
];

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  return `${days}d ago`;
}

function ActiveTabCard({ tab, onDeactivate }) {
  const color = CATEGORY_COLORS[tab.category] || "#6b7280";
  const action = ACTION_OPTIONS.find(a => a.value === tab.actionTaken);

  return (
    <div style={{
      background: "#1e1a17",
      border: `1px solid ${color}44`,
      borderTop: `3px solid ${color}`,
      borderRadius: "0 0 12px 12px",
      padding: "16px",
      transition: "transform 0.15s",
    }}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
            <span style={{
              background: `${color}22`, color, fontSize: 11, fontWeight: 700,
              padding: "2px 8px", borderRadius: 99, letterSpacing: "0.05em",
              fontFamily: "monospace", textTransform: "uppercase",
            }}>{tab.category}</span>
            <span style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace" }}>{timeAgo(tab.timestamp)}</span>
          </div>
          <p style={{ margin: "0 0 10px", fontSize: 16, color: "#f5f0ea", fontWeight: 600, lineHeight: 1.4 }}>
            {tab.thought}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13, color: "#a09080" }}>{tab.emotion} {tab.emotionLabel}</span>
            <div style={{ display: "flex", gap: 3 }}>
              {[1,2,3,4,5].map(i => (
                <div key={i} style={{
                  width: 8, height: 8, borderRadius: 2,
                  background: i <= tab.intensity ? color : "#2d2520",
                }} />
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
            background: "#2d2520", border: "1px solid #3d3028",
            color: "#6b7280", cursor: "pointer",
            fontSize: 11, padding: "5px 10px", borderRadius: 6,
            fontFamily: "monospace", flexShrink: 0,
            transition: "all 0.15s", whiteSpace: "nowrap",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#3d2520"; e.currentTarget.style.color = "#f97316"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#2d2520"; e.currentTarget.style.color = "#6b7280"; }}
        >
          ✕ not anymore
        </button>
      </div>
    </div>
  );
}

function RecentlyClosedSection({ tabs, onReactivate }) {
  const [expanded, setExpanded] = useState(false);
  if (tabs.length === 0) return null;

  return (
    <div style={{ marginTop: 32 }}>
      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          background: "none", border: "none",
          display: "flex", alignItems: "center", gap: 8,
          cursor: "pointer", padding: "4px 0", width: "100%",
        }}
      >
        <div style={{ flex: 1, height: 1, background: "#1e1a17" }} />
        <span style={{
          fontSize: 11, color: "#4b4540", fontFamily: "monospace",
          textTransform: "uppercase", letterSpacing: "0.08em",
          whiteSpace: "nowrap",
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <span style={{ opacity: 0.5 }}>{expanded ? "▲" : "▼"}</span>
          recently closed · {tabs.length}
        </span>
        <div style={{ flex: 1, height: 1, background: "#1e1a17" }} />
      </button>

      {expanded && (
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8, animation: "fadeIn 0.2s ease" }}>
          <div style={{ fontSize: 11, color: "#4b4540", fontFamily: "monospace", textAlign: "center", marginBottom: 4 }}>
            these aren't affecting your active data ✓
          </div>
          {tabs.map(tab => {
            const color = CATEGORY_COLORS[tab.category] || "#6b7280";
            return (
              <div key={tab.id} style={{
                background: "#13110e",
                border: "1px solid #1e1a17",
                borderRadius: 10,
                padding: "12px 14px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                opacity: 0.6,
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                    <div style={{ width: 6, height: 6, borderRadius: 99, background: color, flexShrink: 0 }} />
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
                    background: "#1e1a17", border: "1px solid #2d2520",
                    color: "#6b7280", cursor: "pointer",
                    fontSize: 11, padding: "5px 10px", borderRadius: 6,
                    fontFamily: "monospace", flexShrink: 0,
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#f59e0b"; e.currentTarget.style.borderColor = "#f59e0b44"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#6b7280"; e.currentTarget.style.borderColor = "#2d2520"; }}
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

function TabReport({ tabs }) {
  const active = tabs.filter(t => t.active);
  const all = tabs;

  if (all.length === 0) return (
    <div style={{ textAlign: "center", color: "#6b7280", padding: "40px 0", fontFamily: "monospace" }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>🌿</div>
      <div>No data yet. Open some tabs first.</div>
    </div>
  );

  const byCategory = {};
  const byEmotion = {};
  let actionCount = { yep: 0, kinda: 0, nope: 0 };

  all.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + 1;
    byEmotion[t.emotionLabel] = (byEmotion[t.emotionLabel] || 0) + 1;
    actionCount[t.actionTaken] = (actionCount[t.actionTaken] || 0) + 1;
  });

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
  const topEmotion = Object.entries(byEmotion).sort((a, b) => b[1] - a[1])[0];
  const doNothingPct = Math.round((actionCount.nope / all.length) * 100);

  const insights = [
    topCategory && `Your brain keeps circling back to ${topCategory[0]}. It's clearly not done with that one.`,
    topEmotion && `"${topEmotion[0]}" is your most common tab status. Worth sitting with.`,
    doNothingPct > 50 && `${doNothingPct}% of your tabs never turned into action. That's not failure — that's data.`,
    actionCount.yep > 0 && `You actually followed through on ${actionCount.yep} thing${actionCount.yep > 1 ? "s" : ""}. Don't skip past that.`,
    active.length > 4 && `You've got ${active.length} tabs open right now. Your brain is working overtime.`,
  ].filter(Boolean);

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 24 }}>
        {[
          { label: "total tabs", value: all.length, emoji: "🗂️" },
          { label: "actually did", value: actionCount.yep, emoji: "✅" },
          { label: "just vibing", value: actionCount.nope, emoji: "💤" },
        ].map(stat => (
          <div key={stat.label} style={{
            background: "#1e1a17", border: "1px solid #2d2520",
            borderRadius: 12, padding: "14px 10px", textAlign: "center",
          }}>
            <div style={{ fontSize: 20 }}>{stat.emoji}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#f5f0ea", fontFamily: "monospace" }}>{stat.value}</div>
            <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Active vs closed bar */}
      <div style={{ background: "#1e1a17", border: "1px solid #2d2520", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>active vs closed</div>
        <div style={{ display: "flex", height: 8, borderRadius: 99, overflow: "hidden", gap: 2 }}>
          {active.length > 0 && <div style={{ flex: active.length, background: "#f59e0b", transition: "flex 0.5s ease" }} />}
          {(all.length - active.length) > 0 && <div style={{ flex: all.length - active.length, background: "#2d2520", transition: "flex 0.5s ease" }} />}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "#f59e0b", fontFamily: "monospace" }}>● {active.length} active</span>
          <span style={{ fontSize: 11, color: "#4b4540", fontFamily: "monospace" }}>● {all.length - active.length} closed</span>
        </div>
      </div>

      {/* Category breakdown */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>tab breakdown</div>
        {Object.entries(byCategory).sort((a, b) => b[1] - a[1]).map(([cat, count]) => {
          const color = CATEGORY_COLORS[cat] || "#6b7280";
          const pct = Math.round((count / all.length) * 100);
          return (
            <div key={cat} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, color, fontFamily: "monospace" }}>{cat}</span>
                <span style={{ fontSize: 13, color: "#6b7280", fontFamily: "monospace" }}>{count} tab{count > 1 ? "s" : ""}</span>
              </div>
              <div style={{ height: 6, background: "#2d2520", borderRadius: 99, overflow: "hidden" }}>
                <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 99, transition: "width 0.5s ease" }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Insights */}
      <div>
        <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>what your tabs are saying</div>
        {insights.map((insight, i) => (
          <div key={i} style={{
            background: "#1e1a17", border: "1px solid #2d2520",
            borderRadius: 10, padding: "12px 14px", marginBottom: 8,
            fontSize: 13, color: "#c4b8a8", lineHeight: 1.6,
          }}>
            💡 {insight}
          </div>
        ))}
      </div>
    </div>
  );
}

function LogModal({ onSave, onClose }) {
  const [thought, setThought] = useState("");
  const [category, setCategory] = useState("");
  const [emotion, setEmotion] = useState(null);
  const [intensity, setIntensity] = useState(3);
  const [actionTaken, setActionTaken] = useState("nope");
  const inputRef = useRef();

  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100); }, []);

  const canSave = thought.trim() && category && emotion;
  const intensityLabels = ["", "barely there", "low hum", "definitely there", "kinda loud", "SCREAMING"];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 100,
      backdropFilter: "blur(6px)", background: "#0f0d0a99",
      display: "flex", alignItems: "flex-end", justifyContent: "center",
    }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: "#17140f", border: "1px solid #2d2520",
        borderRadius: "20px 20px 0 0", padding: "28px 24px 44px",
        width: "100%", maxWidth: 520,
        boxShadow: "0 -20px 60px #000c",
        animation: "slideUp 0.25s ease",
        maxHeight: "92vh", overflowY: "auto",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#f5f0ea" }}>open a new tab</div>
            <div style={{ fontSize: 12, color: "#6b7280", fontFamily: "monospace" }}>what's your brain on right now?</div>
          </div>
          <button onClick={onClose} style={{ background: "#2d2520", border: "none", color: "#6b7280", cursor: "pointer", padding: "6px 10px", borderRadius: 8, fontFamily: "monospace" }}>✕</button>
        </div>

        <div style={{ marginBottom: 16 }}>
          <input
            ref={inputRef}
            value={thought}
            onChange={e => setThought(e.target.value)}
            placeholder="going to the gym, applying to jobs..."
            maxLength={80}
            style={{
              width: "100%", boxSizing: "border-box",
              background: "#1e1a17", border: "1px solid #2d2520",
              borderRadius: 10, padding: "12px 14px",
              color: "#f5f0ea", fontSize: 16,
              fontFamily: "'Georgia', serif", outline: "none",
            }}
            onFocus={e => e.target.style.borderColor = "#f59e0b"}
            onBlur={e => e.target.style.borderColor = "#2d2520"}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>which thread?</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {CATEGORIES.map(cat => {
              const color = CATEGORY_COLORS[cat];
              const selected = category === cat;
              return (
                <button key={cat} onClick={() => setCategory(cat)} style={{
                  background: selected ? `${color}22` : "#1e1a17",
                  border: `1px solid ${selected ? color : "#2d2520"}`,
                  color: selected ? color : "#6b7280",
                  padding: "6px 12px", borderRadius: 99, fontSize: 12,
                  fontFamily: "monospace", cursor: "pointer",
                  fontWeight: selected ? 700 : 400, transition: "all 0.15s",
                }}>{cat}</button>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>tab status (how's it feel?)</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {EMOTIONS.map(e => (
              <button key={e.label} onClick={() => setEmotion(e)} style={{
                background: emotion?.label === e.label ? "#f59e0b22" : "#1e1a17",
                border: `1px solid ${emotion?.label === e.label ? "#f59e0b" : "#2d2520"}`,
                borderRadius: 10, padding: "8px 10px", cursor: "pointer",
                fontSize: 13, color: emotion?.label === e.label ? "#f5f0ea" : "#6b7280",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
                transition: "all 0.15s", minWidth: 58,
              }}>
                <span style={{ fontSize: 20 }}>{e.emoji}</span>
                <span style={{ fontSize: 9, fontFamily: "monospace" }}>{e.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em" }}>how loud is this tab?</div>
            <div style={{ fontSize: 11, color: "#f59e0b", fontFamily: "monospace" }}>{intensityLabels[intensity]}</div>
          </div>
          <input type="range" min={1} max={5} value={intensity} onChange={e => setIntensity(+e.target.value)} style={{ width: "100%", accentColor: "#f59e0b" }} />
        </div>

        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>did you actually do anything about it?</div>
          <div style={{ display: "flex", gap: 8 }}>
            {ACTION_OPTIONS.map(a => (
              <button key={a.value} onClick={() => setActionTaken(a.value)} style={{
                flex: 1, padding: "10px 6px",
                background: actionTaken === a.value ? `${a.color}22` : "#1e1a17",
                border: `1px solid ${actionTaken === a.value ? a.color : "#2d2520"}`,
                borderRadius: 10, color: actionTaken === a.value ? a.color : "#6b7280",
                fontSize: 12, fontFamily: "monospace", cursor: "pointer",
                transition: "all 0.15s", textAlign: "center",
              }}>{a.label}</button>
            ))}
          </div>
        </div>

        <button
          onClick={() => canSave && onSave({ thought: thought.trim(), category, emotion: emotion?.emoji, emotionLabel: emotion?.label, intensity, actionTaken })}
          disabled={!canSave}
          style={{
            width: "100%", padding: "14px",
            background: canSave ? "#f59e0b" : "#2d2520",
            border: "none", borderRadius: 12,
            color: canSave ? "#0a0800" : "#4b4540",
            fontSize: 15, fontWeight: 800, cursor: canSave ? "pointer" : "not-allowed",
            fontFamily: "monospace", transition: "all 0.2s",
          }}
        >
          {canSave ? "📌 pin this tab" : "fill in the fields above"}
        </button>
      </div>
    </div>
  );
}

export default function TooManyTabs() {
  const [tabs, setTabs] = useState(SEED_TABS);
  const [view, setView] = useState("tabs");
  const [showLog, setShowLog] = useState(false);

  const activeTabs = tabs.filter(t => t.active);
  const closedTabs = tabs.filter(t => !t.active).sort((a, b) => b.closedAt - a.closedAt);

  const handleSave = (data) => {
    setTabs(prev => [{ ...data, id: Date.now(), active: true, timestamp: Date.now(), closedAt: null }, ...prev]);
    setShowLog(false);
  };

  const handleDeactivate = (id) => {
    setTabs(prev => prev.map(t => t.id === id ? { ...t, active: false, closedAt: Date.now() } : t));
  };

  const handleReactivate = (id) => {
    setTabs(prev => prev.map(t => t.id === id ? { ...t, active: true, closedAt: null } : t));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0d0a", color: "#f5f0ea", fontFamily: "'Georgia', serif" }}>
      <style>{`
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0f0d0a; }
        ::-webkit-scrollbar-thumb { background: #2d2520; border-radius: 4px; }
      `}</style>

      <div style={{ maxWidth: 520, margin: "0 auto", paddingBottom: 120 }}>

        {/* Header */}
        <div style={{
          padding: "28px 20px 16px",
          borderBottom: "1px solid #1e1a17",
          position: "sticky", top: 0,
          background: "#0f0d0a", zIndex: 10,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                <span style={{ fontSize: 22 }}>🗂️</span>
                <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em" }}>too many tabs</span>
              </div>
              <div style={{ fontSize: 11, color: "#6b7280", fontFamily: "monospace" }}>
                {activeTabs.length} tab{activeTabs.length !== 1 ? "s" : ""} currently open
                {closedTabs.length > 0 && ` · ${closedTabs.length} closed`}
              </div>
            </div>

            {/* Live tab bar visual */}
            <div style={{ display: "flex", gap: 3, alignItems: "flex-end", paddingBottom: 2 }}>
              {activeTabs.slice(0, 6).map((t, i) => (
                <div key={t.id} style={{
                  width: 14,
                  height: 5 + (i === 0 ? 3 : 0),
                  background: CATEGORY_COLORS[t.category] || "#6b7280",
                  borderRadius: "2px 2px 0 0",
                  opacity: 1 - i * 0.12,
                  transition: "all 0.3s ease",
                }} />
              ))}
              {activeTabs.length > 6 && (
                <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", paddingBottom: 2 }}>+{activeTabs.length - 6}</div>
              )}
            </div>
          </div>

          {/* Nav */}
          <div style={{ display: "flex", gap: 4 }}>
            {[{ id: "tabs", label: "open tabs" }, { id: "report", label: "tab report" }].map(v => (
              <button key={v.id} onClick={() => setView(v.id)} style={{
                padding: "7px 14px",
                background: view === v.id ? "#f59e0b" : "#1e1a17",
                border: "none", borderRadius: 99,
                color: view === v.id ? "#0a0800" : "#6b7280",
                fontSize: 12, fontFamily: "monospace",
                cursor: "pointer", fontWeight: view === v.id ? 800 : 400,
                transition: "all 0.15s",
              }}>{v.label}</button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "20px 20px 0" }}>
          {view === "tabs" && (
            <>
              {activeTabs.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#6b7280" }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🌿</div>
                  <div style={{ fontSize: 16, color: "#a09080", marginBottom: 6 }}>No tabs open.</div>
                  <div style={{ fontSize: 13, fontFamily: "monospace" }}>Enjoy it while it lasts.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {activeTabs.map((tab, i) => (
                    <div key={tab.id} style={{ animation: `fadeIn 0.25s ease ${i * 0.05}s both` }}>
                      <ActiveTabCard tab={tab} onDeactivate={handleDeactivate} />
                    </div>
                  ))}
                </div>
              )}

              <RecentlyClosedSection tabs={closedTabs} onReactivate={handleReactivate} />
            </>
          )}

          {view === "report" && <TabReport tabs={tabs} />}
        </div>
      </div>

      {/* FAB */}
      <div style={{ position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 50 }}>
        <button
          onClick={() => setShowLog(true)}
          style={{
            background: "#f59e0b", border: "none", borderRadius: 99,
            padding: "14px 28px", color: "#0a0800",
            fontSize: 14, fontWeight: 800, fontFamily: "monospace",
            cursor: "pointer", boxShadow: "0 4px 24px #f59e0b55",
            display: "flex", alignItems: "center", gap: 8,
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = "0 6px 32px #f59e0b77"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 24px #f59e0b55"; }}
        >
          <span style={{ fontSize: 16 }}>＋</span> new tab
        </button>
      </div>

      {showLog && <LogModal onSave={handleSave} onClose={() => setShowLog(false)} />}
    </div>
  );
}