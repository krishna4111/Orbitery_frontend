export const cleanParams = (params) => {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([key, value]) => value !== "" && value !== undefined && value !== null,
    ),
  );
};
