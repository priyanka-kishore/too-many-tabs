import { useState, useEffect } from "react";
import { SEED_TABS } from "../constants.js";

const STORAGE_KEY = "tmt-tabs";

export function useTabs() {
  const [tabs, setTabs] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : SEED_TABS;
    } catch {
      return SEED_TABS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tabs));
  }, [tabs]);

  const handleSave = (data) => {
    setTabs((prev) => [
      { ...data, id: Date.now(), active: true, timestamp: Date.now(), closedAt: null },
      ...prev,
    ]);
  };

  const handleDeactivate = (id) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, active: false, closedAt: Date.now() } : t))
    );
  };

  const handleReactivate = (id) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, active: true, closedAt: null } : t))
    );
  };

  return { tabs, handleSave, handleDeactivate, handleReactivate };
}
