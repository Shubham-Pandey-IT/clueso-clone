export const getSentiment = (text) => {
  const t = text.toLowerCase();

  if (
    t.includes("slow") ||
    t.includes("bug") ||
    t.includes("crash") ||
    t.includes("issue") ||
    t.includes("problem")
  ) {
    return "negative";
  }

  if (
    t.includes("love") ||
    t.includes("great") ||
    t.includes("awesome") ||
    t.includes("good") ||
    t.includes("excellent")
  ) {
    return "positive";
  }

  return "neutral";
};
