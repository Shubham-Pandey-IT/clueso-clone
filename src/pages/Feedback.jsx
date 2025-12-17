import { useEffect, useState } from "react";
import { addFeedback, getFeedbacks } from "../services/feedback";

export default function Feedback() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load feedback on mount
  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        setLoading(true);
        const data = await getFeedbacks();
        setList(data);
      } catch (error) {
        console.error("Failed to fetch feedback:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, []);

  // Submit feedback
  const submitFeedback = async () => {
    if (!text.trim()) return;

    try {
      setLoading(true);
      await addFeedback(text);
      setText("");

      // Reload feedback
      const data = await getFeedbacks();
      setList(data);
    } catch (error) {
      console.error("Failed to submit feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Customer Feedback</h1>

      <textarea
        className="border w-full p-2 mb-2 rounded"
        rows="4"
        placeholder="Enter customer feedback..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={submitFeedback}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-4 disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>

      {/* Loading State */}
      {loading && <p>Loading feedback...</p>}

      {/* Empty State */}
      {!loading && list.length === 0 && (
        <p className="text-gray-500 mt-4">
          No feedback yet. Be the first to add one!
        </p>
      )}

      {/* Feedback List */}
      <ul>
        {list.map((f) => (
          <li
            key={f.id}
            className="border p-3 mb-2 rounded bg-white"
          >
            <p className="mb-2">{f.content}</p>

            <div className="flex gap-2 text-sm">
              <span className="px-2 py-1 bg-gray-200 rounded">
                {f.sentiment}
              </span>

              {f.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-blue-100 text-blue-700 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
