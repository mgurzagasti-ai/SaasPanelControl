function isValidDate(date: Date) {
  return !Number.isNaN(date.getTime());
}

export function formatCompactDate(value?: string | null) {
  if (!value) {
    return "Sin fecha";
  }

  const date = new Date(value);

  if (!isValidDate(date)) {
    return "Sin fecha";
  }

  return new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "short",
  }).format(date);
}

export function toSlugLabel(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}
