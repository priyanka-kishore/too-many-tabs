import { CATEGORY_COLORS } from "../constants.js";

export default function TabReport({ tabs }) {
  const active = tabs.filter((t) => t.active);
  const all = tabs;

  if (all.length === 0)
    return (
      <div
        style={{
          textAlign: "center",
          color: "#6b7280",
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

  all.forEach((t) => {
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
    actionCount.yep > 0 &&
      `You actually followed through on ${actionCount.yep} thing${actionCount.yep > 1 ? "s" : ""}. Don't skip past that.`,
    active.length > 4 && `You've got ${active.length} tabs open right now. Your brain is working overtime.`,
  ].filter(Boolean);

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 24 }}>
        {[
          { label: "total tabs", value: all.length, emoji: "🗂️" },
          { label: "actually did", value: actionCount.yep, emoji: "✅" },
          { label: "just vibing", value: actionCount.nope, emoji: "💤" },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "#1e1a17",
              border: "1px solid #2d2520",
              borderRadius: 12,
              padding: "14px 10px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 20 }}>{stat.emoji}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#f5f0ea", fontFamily: "monospace" }}>
              {stat.value}
            </div>
            <div
              style={{
                fontSize: 10,
                color: "#6b7280",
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
          background: "#1e1a17",
          border: "1px solid #2d2520",
          borderRadius: 12,
          padding: "14px 16px",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: "#6b7280",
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
            <div style={{ flex: active.length, background: "#f59e0b", transition: "flex 0.5s ease" }} />
          )}
          {all.length - active.length > 0 && (
            <div
              style={{ flex: all.length - active.length, background: "#2d2520", transition: "flex 0.5s ease" }}
            />
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ fontSize: 11, color: "#f59e0b", fontFamily: "monospace" }}>● {active.length} active</span>
          <span style={{ fontSize: 11, color: "#4b4540", fontFamily: "monospace" }}>
            ● {all.length - active.length} closed
          </span>
        </div>
      </div>

      {/* Category breakdown */}
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            fontSize: 11,
            color: "#6b7280",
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
            const color = CATEGORY_COLORS[cat] || "#6b7280";
            const pct = Math.round((count / all.length) * 100);
            return (
              <div key={cat} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color, fontFamily: "monospace" }}>{cat}</span>
                  <span style={{ fontSize: 13, color: "#6b7280", fontFamily: "monospace" }}>
                    {count} tab{count > 1 ? "s" : ""}
                  </span>
                </div>
                <div style={{ height: 6, background: "#2d2520", borderRadius: 99, overflow: "hidden" }}>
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
            color: "#6b7280",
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
              background: "#1e1a17",
              border: "1px solid #2d2520",
              borderRadius: 10,
              padding: "12px 14px",
              marginBottom: 8,
              fontSize: 13,
              color: "#c4b8a8",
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
