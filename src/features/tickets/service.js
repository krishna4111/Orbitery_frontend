export const priorityDropDown = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

export const filterPriorityDropDown = [
  { label: "All", value: "all" },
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
  { label: "All", value: "all" },
  ...statusDropDown,
];

export const usersDropDown = (users) => {
  return users.map((user) => {
    const { _id: userId, username, email } = user;

    return { label: `${username}-${email}`, value: userId };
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
  low: "bg-green-400/15 text-green-300",
  medium: "bg-amber-400/15 text-amber-300",
  high: "bg-red-400/15 text-red-300",
};

export const statusBadgeColor = {
  backlog: "bg-slate-400/15 text-slate-300",
  todo: "bg-blue-400/15 text-blue-300",
  inprogress: "bg-amber-400/15 text-amber-300",
  review: "bg-purple-400/15 text-purple-300",
  closed: "bg-green-400/15 text-green-300",
};
