import { useState, useEffect } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { authFetch } from "../utils/api";
import { connectSocket, disconnectSocket } from "../utils/socket";

const STATUS_STYLES = {
  new: { label: "new", text: "text-status-new", bg: "bg-status-new-bg" },
  in_review: {
    label: "in review",
    text: "text-status-inreview",
    bg: "bg-status-inreview-bg",
  },
  in_progress: {
    label: "in progress",
    text: "text-status-inprogress",
    bg: "bg-status-inprogress-bg",
  },
  resolved: {
    label: "resolved",
    text: "text-status-resolved",
    bg: "bg-status-resolved-bg",
  },
  closed: {
    label: "closed",
    text: "text-status-closed",
    bg: "bg-status-closed-bg",
  },
  duplicate: {
    label: "duplicate",
    text: "text-status-duplicate",
    bg: "bg-status-duplicate-bg",
  },
};

function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.closed;
  return (
    <span
      className={`font-mono text-sm font-medium px-2.5 py-1 rounded ${style.bg} ${style.text}`}
    >
      {style.label}
    </span>
  );
}

function Dashboard() {
  const [reports, setReports] = useState([]);
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [onlineCount, setOnlineCount] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();
  const statusFilter = searchParams.get("status") || "all";
  const categoryFilter = searchParams.get("category") || "all";

  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await authFetch("/reports");
        if (!res) return;

        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Failed to load reports");
          setLoading(false);
          return;
        }

        setReports(data);
        setLoading(false);
      } catch (err) {
        setError("Something went wrong. Please try again.");
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  useEffect(() => {
    const socket = connectSocket();

    socket.on("activity", (event) => {
      setActivity((prev) => [event, ...prev]);
    });

    socket.on("report-status-updated", (updatedReport) => {
      setReports((prev) =>
        prev.map((report) =>
          report.id === updatedReport.id ? updatedReport : report,
        ),
      );
    });

    socket.on("online-users", (userIds) => {
      setOnlineCount(userIds.length);
    });

    return () => {
      disconnectSocket();
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const filteredReports = reports.filter((report) => {
    const statusMatch =
      statusFilter === "all" || report.status === statusFilter;
    const categoryMatch =
      categoryFilter === "all" || report.category === categoryFilter;
    return statusMatch && categoryMatch;
  });

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setSearchParams(params);
  };

  const openCount = reports.filter(
    (r) => r.status === "new" || r.status === "in_review",
  ).length;
  const progressCount = reports.filter(
    (r) => r.status === "in_progress",
  ).length;
  const resolvedCount = reports.filter((r) => r.status === "resolved").length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-text-primary font-sans">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base text-text-primary font-sans flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-hairline flex flex-col p-5">
        <div className="font-mono text-xl font-semibold mb-8 tracking-tight">
          echoboard
        </div>
        <nav className="flex flex-col gap-1 text-base">
          <span className="flex items-center gap-2 px-3 py-2.5 rounded bg-surface text-text-primary font-medium">
            Dashboard
          </span>
          <Link
            to="/dashboard/team"
            className="flex items-center gap-2 px-3 py-2.5 rounded text-text-muted hover:text-text-primary hover:bg-surface"
          >
            Team
          </Link>
          <Link
            to="/dashboard/settings"
            className="flex items-center gap-2 px-3 py-2.5 rounded text-text-muted hover:text-text-primary hover:bg-surface"
          >
            Settings
          </Link>
        </nav>

        <div className="mt-auto pt-4 border-t border-hairline">
          <p className="text-text-primary text-sm font-medium truncate">
            {JSON.parse(localStorage.getItem("user") || "{}").name}
          </p>
          <p className="text-text-muted text-xs truncate mb-3">
            {JSON.parse(localStorage.getItem("user") || "{}").email}
          </p>
          <button
            onClick={handleLogout}
            className="w-full bg-base border border-hairline text-text-muted hover:text-status-duplicate hover:border-status-duplicate text-sm rounded px-3 py-2 transition-colors"
          >
            Log out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 min-w-0 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Reports</h1>
          <div className="flex items-center gap-2 font-mono text-sm text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-signal inline-block animate-pulse" />
            {onlineCount} online
          </div>
        </div>

        {error && <p className="text-status-duplicate mb-4 text-sm">{error}</p>}

        {/* Summary strip */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-surface rounded-lg p-4">
            <div className="text-text-muted text-sm mb-1">Open</div>
            <div className="text-status-new font-mono text-2xl font-medium">
              {openCount}
            </div>
          </div>
          <div className="bg-surface rounded-lg p-4">
            <div className="text-text-muted text-sm mb-1">In progress</div>
            <div className="text-status-inprogress font-mono text-2xl font-medium">
              {progressCount}
            </div>
          </div>
          <div className="bg-surface rounded-lg p-4">
            <div className="text-text-muted text-sm mb-1">Resolved</div>
            <div className="text-status-resolved font-mono text-2xl font-medium">
              {resolvedCount}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6">
          <select
            value={statusFilter}
            onChange={(e) => updateFilter("status", e.target.value)}
            className="bg-surface border border-hairline text-text-primary text-base rounded px-3 py-2"
          >
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="in_review">In review</option>
            <option value="in_progress">In progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
            <option value="duplicate">Duplicate</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => updateFilter("category", e.target.value)}
            className="bg-surface border border-hairline text-text-primary text-base rounded px-3 py-2"
          >
            <option value="all">All categories</option>
            <option value="bug">Bug</option>
            <option value="feature_request">Feature request</option>
            <option value="question">Question</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Report list */}
        <div className="border border-hairline rounded-lg overflow-hidden">
          {filteredReports.length === 0 && (
            <p className="text-text-muted text-base p-4">
              No reports match these filters.
            </p>
          )}

          {filteredReports.map((report, i) => (
            <Link
              key={report.id}
              to={`/dashboard/reports/${report.id}`}
              className={`flex items-center gap-4 px-4 py-4 hover:bg-surface ${
                i !== filteredReports.length - 1
                  ? "border-b border-hairline"
                  : ""
              }`}
            >
              <StatusBadge status={report.status} />
              <div className="flex-1 min-w-0">
                <h2 className="text-base font-medium truncate text-text-primary">
                  {report.title}
                </h2>
                <p className="text-text-muted text-sm">{report.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Activity sidebar */}
      <aside className="w-64 border-l border-hairline p-6">
        <h3 className="text-base font-semibold mb-4">Recent activity</h3>
        {activity.length === 0 && (
          <p className="text-text-muted text-sm">No recent activity.</p>
        )}
        <ul className="flex flex-col gap-3">
          {activity.map((event, index) => (
            <li key={index} className="flex gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-signal mt-1.5 flex-shrink-0" />
              <span className="text-sm text-text-primary leading-relaxed">
                {event.message}
              </span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export default Dashboard;
