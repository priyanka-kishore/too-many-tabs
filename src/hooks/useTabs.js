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

  const handleUpdate = (id, data) => {
    setTabs((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...data } : t))
    );
  };

  const handleDelete = (id) => {
    setTabs((prev) => prev.filter((t) => t.id !== id));
  };

  const handleReorder = (dragId, dropId) => {
    setTabs((prev) => {
      const result = [...prev];
      const dragIdx = result.findIndex((t) => t.id === dragId);
      const [dragged] = result.splice(dragIdx, 1);
      const dropIdx = result.findIndex((t) => t.id === dropId);
      result.splice(dropIdx, 0, dragged);
      return result;
    });
  };

  return { tabs, handleSave, handleDeactivate, handleReactivate, handleUpdate, handleReorder, handleDelete };
}
