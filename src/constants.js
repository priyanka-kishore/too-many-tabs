export const EMOTIONS = [
  { emoji: "😬", label: "dreading" },
  { emoji: "😤", label: "guilty" },
  { emoji: "🤩", label: "excited" },
  { emoji: "😰", label: "anxious" },
  { emoji: "🥺", label: "hopeful" },
  { emoji: "😶", label: "meh" },
  { emoji: "🔥", label: "motivated" },
  { emoji: "🤯", label: "overwhelmed" },
];

export const CATEGORIES = ["Health", "Career", "Finance", "Creative", "Social", "Personal"];

export const CATEGORY_COLORS = {
  Health: "#f97316",
  Career: "#8b5cf6",
  Finance: "#10b981",
  Creative: "#ec4899",
  Social: "#3b82f6",
  Personal: "#f59e0b",
};

export const ACTION_OPTIONS = [
  { value: "yep", label: "✅ Yep, did it", color: "#10b981" },
  { value: "kinda", label: "🌀 Kinda sorta", color: "#f59e0b" },
  { value: "nope", label: "💤 Just thinking", color: "#6b7280" },
];

export const SEED_TABS = [
  { id: 1, thought: "going to the gym", category: "Health", emotion: "😤", emotionLabel: "guilty", intensity: 4, actionTaken: "nope", active: true, timestamp: Date.now() - 86400000 * 2, closedAt: null },
  { id: 2, thought: "applying to jobs", category: "Career", emotion: "😬", emotionLabel: "dreading", intensity: 5, actionTaken: "nope", active: true, timestamp: Date.now() - 86400000, closedAt: null },
  { id: 3, thought: "building an app to make money", category: "Creative", emotion: "🤩", emotionLabel: "excited", intensity: 4, actionTaken: "kinda", active: true, timestamp: Date.now() - 3600000 * 5, closedAt: null },
  { id: 4, thought: "saving more money", category: "Finance", emotion: "😰", emotionLabel: "anxious", intensity: 3, actionTaken: "nope", active: false, timestamp: Date.now() - 86400000 * 3, closedAt: Date.now() - 3600000 * 2 },
  { id: 5, thought: "calling my parents more", category: "Social", emotion: "🥺", emotionLabel: "hopeful", intensity: 2, actionTaken: "nope", active: false, timestamp: Date.now() - 86400000 * 4, closedAt: Date.now() - 86400000 },
];
