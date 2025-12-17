import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow mb-6">
      <div className="max-w-5xl mx-auto p-4 flex gap-6">
        <Link to="/feedback" className="font-medium text-blue-600">
          Feedback
        </Link>
        <Link to="/dashboard" className="font-medium text-blue-600">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
