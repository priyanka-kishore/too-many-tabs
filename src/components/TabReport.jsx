import { useTheme } from "../context/ThemeContext.jsx";
import { CATEGORY_COLORS } from "../constants.js";

export default function TabReport({ tabs }) {
  const { theme: t } = useTheme();
  const active = tabs.filter((tab) => tab.active);

  if (tabs.length === 0)
    return (
      <div
        style={{
          textAlign: "center",
          color: t.textMuted,
          padding: "40px 0",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 32, marginBottom: 12 }}>🌿</div>
        <div>No data yet. Open some tabs first.</div>
      </div>
    );

  const byCategory = {};
  const byEmotion = {};
  const actionCount = { yep: 0, kinda: 0, nope: 0 };

  tabs.forEach((tab) => {
    byCategory[tab.category] = (byCategory[tab.category] || 0) + 1;
    byEmotion[tab.emotionLabel] = (byEmotion[tab.emotionLabel] || 0) + 1;
    actionCount[tab.actionTaken] = (actionCount[tab.actionTaken] || 0) + 1;
  });

  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
  const topEmotion = Object.entries(byEmotion).sort((a, b) => b[1] - a[1])[0];
  const doNothingPct = Math.round((actionCount.nope / tabs.length) * 100);

  const insights = [
    topCategory && `Your brain keeps circling back to ${topCategory[0]}. It's clearly not done with that one.`,
    topEmotion && `"${topEmotion[0]}" is your most common tab status. Worth sitting with.`,
    doNothingPct > 50 && `${doNothingPct}% of your tabs never turned into action. That's not failure — that's data.`,
    actionCount.yep > 0 &&
      `You actually followed through on ${actionCount.yep} thing${actionCount.yep > 1 ? "s" : ""}. Don't skip past that.`,
    active.length > 4 && `You've got ${active.length} tabs open right now. Your brain is working overtime.`,
  ].filter(Boolean);

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 24 }}>
        {[
          { label: "total tabs", value: tabs.length, emoji: "🗂️" },
          { label: "actually did", value: actionCount.yep, emoji: "✅" },
          { label: "just vibing", value: actionCount.nope, emoji: "💤" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: t.bgCard,
              border: `1px solid ${t.border}`,
              borderRadius: 12,
              padding: "14px 10px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20 }}>{stat.emoji}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: t.text, fontFamily: "monospace" }}>
              {stat.value}
            </div>
            <div
              style={{
                fontSize: 10,
                color: t.textMuted,
                fontFamily: "monospace",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Active vs closed bar */}
      <div
        style={{
          background: t.bgCard,
          border: `1px solid ${t.border}`,
          borderRadius: 12,
          padding: "14px 16px",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: t.textMuted,
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: 12,
          }}
        >
          active vs closed
        </div>
        <div style={{ display: "flex", height: 8, borderRadius: 99, overflow: "hidden", gap: 2 }}>
          {active.length > 0 && (
            <div style={{ flex: active.length, background: t.accent, transition: "flex 0.5s ease" }} />
          )}
          {tabs.length - active.length > 0 && (
            <div
              style={{ flex: tabs.length - active.length, background: t.bgButton, transition: "flex 0.5s ease" }}
            />
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: t.accent, fontFamily: "monospace" }}>● {active.length} active</span>
          <span style={{ fontSize: 11, color: t.textVeryMuted, fontFamily: "monospace" }}>
            ● {tabs.length - active.length} closed
          </span>
        </div>
      </div>

      {/* Category breakdown */}
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            fontSize: 11,
            color: t.textMuted,
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: 10,
          }}
        >
          tab breakdown
        </div>
        {Object.entries(byCategory)
          .sort((a, b) => b[1] - a[1])
          .map(([cat, count]) => {
            const color = CATEGORY_COLORS[cat] || t.textMuted;
            const pct = Math.round((count / tabs.length) * 100);
            return (
              <div key={cat} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color, fontFamily: "monospace" }}>{cat}</span>
                  <span style={{ fontSize: 13, color: t.textMuted, fontFamily: "monospace" }}>
                    {count} tab{count > 1 ? "s" : ""}
                  </span>
                </div>
                <div style={{ height: 6, background: t.bgButton, borderRadius: 99, overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${pct}%`,
                      height: "100%",
                      background: color,
                      borderRadius: 99,
                      transition: "width 0.5s ease",
                    }}
                  />
                </div>
              </div>
            );
          })}
      </div>

      {/* Insights */}
      <div>
        <div
          style={{
            fontSize: 11,
            color: t.textMuted,
            fontFamily: "monospace",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            marginBottom: 10,
          }}
        >
          what your tabs are saying
        </div>
        {insights.map((insight, i) => (
          <div
            key={i}
            style={{
              background: t.bgCard,
              border: `1px solid ${t.border}`,
              borderRadius: 10,
              padding: "12px 14px",
              marginBottom: 8,
              fontSize: 13,
              color: t.textSecondary,
              lineHeight: 1.6,
            }}
          >
            💡 {insight}
          </div>
        ))}
      </div>
    </div>
  );
}
