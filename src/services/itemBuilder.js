export function normalizeFilter(filter) {
  if (!filter || filter.trim() === "") {
    return "B";
  }

  return filter.trim().toUpperCase();
}

export function buildItem(comment, filter) {
  const normalized = normalizeFilter(filter);

  return `${comment} (${normalized})`;
}

export function mergeMarks(marks) {
  const order = ["E", "N", "S", "W"];

  const unique = [...new Set(marks)];

  return order
    .filter((m) => unique.includes(m))
    .join(",");
}