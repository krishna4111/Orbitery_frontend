export const cleanParams = (params) => {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([key, value]) => value !== "" && value !== undefined && value !== null,
    ),
  );
};

export const normalizeFilterParams = (params) => {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => [
      key,
      value === "all" ? "" : value,
    ]),
  );
};
