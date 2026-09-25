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
