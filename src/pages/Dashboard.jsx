import { useEffect, useState } from "react";
import { getFeedbacks } from "../services/feedback";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  positive: "#22c55e",
  neutral: "#facc15",
  negative: "#ef4444",
};

export default function Dashboard() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getFeedbacks();
      setFeedbacks(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <p className="p-6">Loading dashboard...</p>;

  // Sentiment summary
  const sentimentCount = feedbacks.reduce(
    (acc, f) => {
      acc[f.sentiment] = (acc[f.sentiment] || 0) + 1;
      return acc;
    },
    {}
  );

  const sentimentData = Object.keys(sentimentCount).map((key) => ({
    name: key,
    value: sentimentCount[key],
  }));

  // Tag summary
  const tagCount = {};
  feedbacks.forEach((f) => {
    f.tags.forEach((tag) => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });

  const topTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Insights Dashboard</h1>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-gray-500">Total Feedback</h2>
          <p className="text-3xl font-bold">{feedbacks.length}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-gray-500">Positive</h2>
          <p className="text-3xl font-bold text-green-600">
            {sentimentCount.positive || 0}
          </p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-gray-500">Negative</h2>
          <p className="text-3xl font-bold text-red-600">
            {sentimentCount.negative || 0}
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded shadow mb-8">
        <h2 className="font-semibold mb-4">Sentiment Breakdown</h2>

        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={sentimentData}
              dataKey="value"
              nameKey="name"
              outerRadius={90}
              label
            >
              {sentimentData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[entry.name]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Tags */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-4">Top Issues</h2>

        {topTags.length === 0 && (
          <p className="text-gray-500">No tags yet</p>
        )}

        <ul>
          {topTags.map(([tag, count]) => (
            <li
              key={tag}
              className="flex justify-between border-b py-2"
            >
              <span>{tag}</span>
              <span className="font-semibold">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
