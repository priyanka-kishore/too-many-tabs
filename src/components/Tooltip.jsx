import { useState, useRef } from "react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Tooltip({ content, children, position = "top" }) {
  const { theme: t } = useTheme();
  const [visible, setVisible] = useState(false);
  const timer = useRef(null);

  const show = () => {
    timer.current = setTimeout(() => setVisible(true), 120);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setVisible(false);
  };

  const isTop = position !== "bottom";
  const verticalAnchor = isTop
    ? { bottom: "calc(100% + 7px)" }
    : { top: "calc(100% + 7px)" };

  return (
    <div
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      {children}
      {visible && (
        <div
          style={{
            position: "absolute",
            ...verticalAnchor,
            left: "50%",
            transform: "translateX(-50%)",
            background: t.bgCard,
            border: `1px solid ${t.borderStrong}`,
            color: t.textSecondary,
            fontSize: 11,
            fontFamily: "monospace",
            padding: "5px 10px",
            borderRadius: 6,
            whiteSpace: "nowrap",
            pointerEvents: "none",
            zIndex: 200,
            boxShadow: "0 4px 16px #0009",
            animation: `tooltipIn 0.12s ease`,
          }}
        >
          {content}
          {/* Arrow */}
          <div
            style={{
              position: "absolute",
              ...(isTop ? { top: "100%" } : { bottom: "100%" }),
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              ...(isTop
                ? { borderTop: `5px solid ${t.borderStrong}` }
                : { borderBottom: `5px solid ${t.borderStrong}` }),
            }}
          />
          <div
            style={{
              position: "absolute",
              ...(isTop ? { top: "calc(100% - 1px)" } : { bottom: "calc(100% - 1px)" }),
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "4px solid transparent",
              borderRight: "4px solid transparent",
              ...(isTop
                ? { borderTop: `4px solid ${t.bgCard}` }
                : { borderBottom: `4px solid ${t.bgCard}` }),
            }}
          />
        </div>
      )}
    </div>
  );
}
