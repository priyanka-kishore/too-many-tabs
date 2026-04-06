import { useState } from "react";
import { CATEGORY_COLORS } from "./constants.js";
import { useTabs } from "./hooks/useTabs.js";
import ActiveTabCard from "./components/ActiveTabCard.jsx";
import RecentlyClosedSection from "./components/RecentlyClosedSection.jsx";
import TabReport from "./components/TabReport.jsx";
import LogModal from "./components/LogModal.jsx";

export default function App() {
  const { tabs, handleSave, handleDeactivate, handleReactivate } = useTabs();
  const [view, setView] = useState("tabs");
  const [showLog, setShowLog] = useState(false);

  const activeTabs = tabs.filter((t) => t.active);
  const closedTabs = tabs.filter((t) => !t.active).sort((a, b) => b.closedAt - a.closedAt);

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
        <div
          style={{
            padding: "28px 20px 16px",
            borderBottom: "1px solid #1e1a17",
            position: "sticky",
            top: 0,
            background: "#0f0d0a",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: 16,
            }}
          >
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
                <div
                  key={t.id}
                  style={{
                    width: 14,
                    height: 5 + (i === 0 ? 3 : 0),
                    background: CATEGORY_COLORS[t.category] || "#6b7280",
                    borderRadius: "2px 2px 0 0",
                    opacity: 1 - i * 0.12,
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
              {activeTabs.length > 6 && (
                <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", paddingBottom: 2 }}>
                  +{activeTabs.length - 6}
                </div>
              )}
            </div>
          </div>

          {/* Nav */}
          <div style={{ display: "flex", gap: 4 }}>
            {[
              { id: "tabs", label: "open tabs" },
              { id: "report", label: "tab report" },
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setView(v.id)}
                style={{
                  padding: "7px 14px",
                  background: view === v.id ? "#f59e0b" : "#1e1a17",
                  border: "none",
                  borderRadius: 99,
                  color: view === v.id ? "#0a0800" : "#6b7280",
                  fontSize: 12,
                  fontFamily: "monospace",
                  cursor: "pointer",
                  fontWeight: view === v.id ? 800 : 400,
                  transition: "all 0.15s",
                }}
              >
                {v.label}
              </button>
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
            background: "#f59e0b",
            border: "none",
            borderRadius: 99,
            padding: "14px 28px",
            color: "#0a0800",
            fontSize: 14,
            fontWeight: 800,
            fontFamily: "monospace",
            cursor: "pointer",
            boxShadow: "0 4px 24px #f59e0b55",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.04)";
            e.currentTarget.style.boxShadow = "0 6px 32px #f59e0b77";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 24px #f59e0b55";
          }}
        >
          <span style={{ fontSize: 16 }}>＋</span> new tab
        </button>
      </div>

      {showLog && <LogModal onSave={handleSave} onClose={() => setShowLog(false)} />}
    </div>
  );
}
