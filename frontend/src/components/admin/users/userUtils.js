export const PAGE_SIZE = 8;

export const getUsername = (user) =>
  [user.first_name, user.last_name].filter(Boolean).join(" ");

export const formatDate = (date) => {
  if (!date) return "—";
  const parsedDate = new Date(date);
  return Number.isNaN(parsedDate.getTime())
    ? "—"
    : parsedDate.toLocaleDateString();
};
