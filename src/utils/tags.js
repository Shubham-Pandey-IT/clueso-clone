export const getTags = (text) => {
  const t = text.toLowerCase();
  const tags = [];

  if (t.includes("slow") || t.includes("lag")) tags.push("performance");
  if (t.includes("login") || t.includes("signup")) tags.push("auth");
  if (t.includes("ui") || t.includes("design") || t.includes("button"))
    tags.push("ui");
  if (t.includes("crash") || t.includes("bug")) tags.push("bug");

  return tags.length ? tags : ["general"];
};
