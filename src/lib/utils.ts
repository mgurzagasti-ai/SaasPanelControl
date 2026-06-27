export function formatCompactDate(value: string) {
  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
  }).format(new Date(value));
}

export function toSlugLabel(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}
