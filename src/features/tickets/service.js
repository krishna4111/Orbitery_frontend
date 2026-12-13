export const priorityDropDown = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

export const filterPriorityDropDown = [
  { label: "All Priorities", value: "all" },
  ...priorityDropDown,
];

export const statusDropDown = [
  { label: "Backlog", value: "backlog" },
  { label: "Todo", value: "todo" },
  { label: "Inprogress", value: "inprogress" },
  { label: "Review", value: "review" },
  { label: "Closed", value: "closed" },
];

export const filterStatusDropDown = [
  { label: "All Statuses", value: "all" },
  ...statusDropDown,
];

export const usersDropDown = (users) => {
  return users.map((user) => {
    const { _id: userId, username, email } = user;
    return { label: `${username} (${email})`, value: userId };
  });
};

export const statusLabel = {
  backlog: "Backlog",
  todo: "Todo",
  inprogress: "In Progress",
  review: "Review",
  closed: "Closed",
};

export const priorityBadgeColor = {
  low: "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50",
  medium: "bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50",
  high: "bg-rose-50 text-rose-700 border border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/50",
};

export const statusBadgeColor = {
  backlog: "bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700/60",
  todo: "bg-blue-50 text-blue-700 border border-blue-200/80 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800/50",
  inprogress: "bg-amber-50 text-amber-700 border border-amber-200/80 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/50",
  review: "bg-purple-50 text-purple-700 border border-purple-200/80 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/50",
  closed: "bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/50",
};

export const statusDotColor = {
  backlog: "bg-slate-400",
  todo: "bg-blue-500",
  inprogress: "bg-amber-500",
  review: "bg-purple-500",
  closed: "bg-emerald-500",
};

export const getReactSelectStyles = (isDark = false) => ({
  control: (base, state) => ({
    ...base,
    backgroundColor: isDark ? "#111827" : "#ffffff",
    borderColor: state.isFocused
      ? "#3b82f6"
      : isDark
      ? "#374151"
      : "#e2e8f0",
    borderRadius: "0.75rem",
    padding: "1px 2px",
    fontSize: "0.875rem",
    boxShadow: state.isFocused ? "0 0 0 2px rgba(59, 130, 246, 0.2)" : "none",
    "&:hover": {
      borderColor: isDark ? "#4b5563" : "#cbd5e1",
    },
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: isDark ? "#1f2937" : "#ffffff",
    border: `1px solid ${isDark ? "#374151" : "#e2e8f0"}`,
    borderRadius: "0.75rem",
    overflow: "hidden",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
    zIndex: 50,
  }),
  option: (base, state) => ({
    ...base,
    fontSize: "0.875rem",
    backgroundColor: state.isSelected
      ? "#2563eb"
      : state.isFocused
      ? isDark
        ? "#374151"
        : "#f1f5f9"
      : "transparent",
    color: state.isSelected
      ? "#ffffff"
      : isDark
      ? "#f3f4f6"
      : "#1f2937",
    cursor: "pointer",
  }),
  singleValue: (base) => ({
    ...base,
    color: isDark ? "#f3f4f6" : "#0f172a",
    fontSize: "0.875rem",
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: isDark ? "#374151" : "#e2e8f0",
    borderRadius: "0.375rem",
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: isDark ? "#f3f4f6" : "#0f172a",
    fontSize: "0.75rem",
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: isDark ? "#9ca3af" : "#64748b",
    ":hover": {
      backgroundColor: isDark ? "#4b5563" : "#cbd5e1",
      color: isDark ? "#ffffff" : "#0f172a",
    },
  }),
  input: (base) => ({
    ...base,
    color: isDark ? "#f3f4f6" : "#0f172a",
  }),
  placeholder: (base) => ({
    ...base,
    color: isDark ? "#9ca3af" : "#94a3b8",
    fontSize: "0.875rem",
  }),
});
