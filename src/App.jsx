import { useState } from "react";
import { CATEGORY_COLORS } from "./constants.js";
import { useTabs } from "./hooks/useTabs.js";
import { useTheme } from "./context/ThemeContext.jsx";
import ActiveTabCard from "./components/ActiveTabCard.jsx";
import RecentlyClosedSection from "./components/RecentlyClosedSection.jsx";
import TabReport from "./components/TabReport.jsx";
import LogModal from "./components/LogModal.jsx";
import Tooltip from "./components/Tooltip.jsx";

const THEME_MODES = [
  { id: "dark", label: "🌙" },
  { id: "system", label: "💻" },
  { id: "light", label: "☀️" },
];

export default function App() {
  const { tabs, handleSave, handleDeactivate, handleReactivate, handleUpdate, handleReorder, handleDelete } = useTabs();
  const { theme: t, mode, setMode } = useTheme();
  const [view, setView] = useState("tabs");
  const [showLog, setShowLog] = useState(false);
  const [editingTab, setEditingTab] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);

  const handleModalSave = (data) => {
    if (editingTab) {
      handleUpdate(editingTab.id, data);
      setEditingTab(null);
    } else {
      handleSave(data);
    }
    setShowLog(false);
  };

  const handleEdit = (tab) => {
    setEditingTab(tab);
    setShowLog(true);
  };

  const handleModalClose = () => {
    setShowLog(false);
    setEditingTab(null);
  };

  const activeTabs = tabs.filter((tab) => tab.active);
  const closedTabs = tabs.filter((tab) => !tab.active).sort((a, b) => b.closedAt - a.closedAt);

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.text, fontFamily: "'Georgia', serif" }}>
      <style>{`
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes tooltipIn { from { opacity: 0; transform: translateX(-50%) translateY(3px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${t.bg}; }
        ::-webkit-scrollbar-thumb { background: ${t.scrollbar}; border-radius: 4px; }
      `}</style>

      <div style={{ maxWidth: 520, margin: "0 auto", paddingBottom: 120 }}>

        {/* Header */}
        <div
          style={{
            padding: "28px 20px 16px",
            borderBottom: `1px solid ${t.border}`,
            position: "sticky",
            top: 0,
            background: t.bg,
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
              <div style={{ fontSize: 11, color: t.textMuted, fontFamily: "monospace" }}>
                {activeTabs.length} tab{activeTabs.length !== 1 ? "s" : ""} currently open
                {closedTabs.length > 0 && ` · ${closedTabs.length} closed`}
              </div>
            </div>

            {/* Live tab bar visual */}
            <Tooltip content="your open tabs" position="bottom">
            <div style={{ display: "flex", gap: 3, alignItems: "flex-end", paddingBottom: 2 }}>
              {activeTabs.slice(0, 6).map((tab, i) => (
                <div
                  key={tab.id}
                  style={{
                    width: 14,
                    height: 5 + (i === 0 ? 3 : 0),
                    background: CATEGORY_COLORS[tab.category] || t.textMuted,
                    borderRadius: "2px 2px 0 0",
                    opacity: 1 - i * 0.12,
                    transition: "all 0.3s ease",
                  }}
                />
              ))}
              {activeTabs.length > 6 && (
                <div style={{ fontSize: 10, color: t.textMuted, fontFamily: "monospace", paddingBottom: 2 }}>
                  +{activeTabs.length - 6}
                </div>
              )}
            </div>
            </Tooltip>
          </div>

          {/* Nav + theme toggle */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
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
                    background: view === v.id ? t.accent : t.bgCard,
                    border: "none",
                    borderRadius: 99,
                    color: view === v.id ? t.accentText : t.textMuted,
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

            {/* Theme toggle */}
            <div
              style={{
                display: "flex",
                background: t.bgButton,
                border: `1px solid ${t.border}`,
                borderRadius: 99,
                padding: 2,
                gap: 1,
              }}
            >
              {THEME_MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  title={m.id}
                  style={{
                    background: mode === m.id ? t.bg : "transparent",
                    border: "none",
                    borderRadius: 99,
                    padding: "4px 7px",
                    cursor: "pointer",
                    fontSize: 12,
                    lineHeight: 1,
                    boxShadow: mode === m.id ? `0 1px 3px ${t.border}` : "none",
                    transition: "all 0.15s",
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "20px 20px 0" }}>
          {view === "tabs" && (
            <>
              {activeTabs.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 0", color: t.textMuted }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>🌿</div>
                  <div style={{ fontSize: 16, color: t.textSecondary, marginBottom: 6 }}>No tabs open.</div>
                  <div style={{ fontSize: 13, fontFamily: "monospace" }}>Enjoy it while it lasts.</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {activeTabs.map((tab, i) => (
                    <div
                      key={tab.id}
                      onDragOver={(e) => { e.preventDefault(); setDragOverId(tab.id); }}
                      onDrop={() => {
                        if (dragId && dragOverId && dragId !== dragOverId) handleReorder(dragId, dragOverId);
                        setDragId(null);
                        setDragOverId(null);
                      }}
                      style={{
                        animation: dragId ? "none" : `fadeIn 0.25s ease ${i * 0.05}s both`,
                        opacity: dragId === tab.id ? 0.4 : 1,
                        borderTop: dragOverId === tab.id && dragId !== tab.id ? `2px solid ${t.accent}` : "2px solid transparent",
                        transition: "opacity 0.15s, border-color 0.1s",
                      }}
                    >
                      <ActiveTabCard
                        tab={tab}
                        onDeactivate={handleDeactivate}
                        onEdit={handleEdit}
                        onDragStart={() => setDragId(tab.id)}
                        onDragEnd={() => { setDragId(null); setDragOverId(null); }}
                      />
                    </div>
                  ))}
                </div>
              )}
              <RecentlyClosedSection
                tabs={closedTabs}
                onReactivate={handleReactivate}
                onDelete={handleDelete}
                isDraggingActive={dragId !== null}
                onDropToClose={() => {
                  if (dragId) handleDeactivate(dragId);
                  setDragId(null);
                  setDragOverId(null);
                }}
              />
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
            background: t.accent,
            border: "none",
            borderRadius: 99,
            padding: "14px 28px",
            color: t.accentText,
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

      {showLog && (
        <LogModal
          onSave={handleModalSave}
          onClose={handleModalClose}
          initialTab={editingTab}
          allTabs={tabs}
        />
      )}
    </div>
  );
}
