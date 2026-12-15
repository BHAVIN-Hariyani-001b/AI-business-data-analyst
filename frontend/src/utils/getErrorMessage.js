export const getErrorMessage = (error, fallback = "Something went wrong") => {
  const detail = error.response?.data?.detail;

  if (!detail) return error.message || fallback;       // network error, etc.
  if (typeof detail === "string") return detail;        // detail: "message"
  if (Array.isArray(detail)) return detail[0]?.msg || fallback; // 422 validation
  return detail.message || fallback;                    // detail: { message }
};