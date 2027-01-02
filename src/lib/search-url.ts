export function buildSearchQs(q: string, category: string) {
  const p = new URLSearchParams();
  if (q.trim()) p.set("q", q.trim());
  if (category) p.set("category", category);
  return p.toString();
}