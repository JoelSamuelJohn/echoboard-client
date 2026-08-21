import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { authFetch } from "../utils/api";

const STATUS_STYLES = {
  new: { label: "new", text: "text-status-new", bg: "bg-status-new-bg" },
  in_review: { label: "in review", text: "text-status-inreview", bg: "bg-status-inreview-bg" },
  in_progress: { label: "in progress", text: "text-status-inprogress", bg: "bg-status-inprogress-bg" },
  resolved: { label: "resolved", text: "text-status-resolved", bg: "bg-status-resolved-bg" },
  closed: { label: "closed", text: "text-status-closed", bg: "bg-status-closed-bg" },
  duplicate: { label: "duplicate", text: "text-status-duplicate", bg: "bg-status-duplicate-bg" },
};

function ReportDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [notes, setNotes] = useState([]);
  const [replies, setReplies] = useState([]);
  const [newNote, setNewNote] = useState("");
  const [newReply, setNewReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [reportRes, notesRes, repliesRes] = await Promise.all([
          authFetch(`/reports/${id}`),
          authFetch(`/reports/${id}/notes`),
          authFetch(`/reports/${id}/replies`),
        ]);

        if (!reportRes || !notesRes || !repliesRes) return;

        const reportData = await reportRes.json();
        const notesData = await notesRes.json();
        const repliesData = await repliesRes.json();

        if (!reportRes.ok) {
          setError(reportData.error || "Failed to load report");
          setLoading(false);
          return;
        }

        setReport(reportData);
        setNotes(notesData);
        setReplies(repliesData);
        setLoading(false);
      } catch (err) {
        setError("Something went wrong. Please try again.");
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    setUpdatingStatus(true);
    try {
      const res = await authFetch(`/reports/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res) return;

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to update status");
        setUpdatingStatus(false);
        return;
      }

      setReport(data);
      setUpdatingStatus(false);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setUpdatingStatus(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;

    try {
      const res = await authFetch(`/reports/${id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newNote }),
      });
      if (!res) return;

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to add note");
        return;
      }

      setNotes([...notes, data]);
      setNewNote("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleAddReply = async (e) => {
    e.preventDefault();
    if (!newReply.trim()) return;

    try {
      const res = await authFetch(`/reports/${id}/replies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newReply }),
      });
      if (!res) return;

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to add reply");
        return;
      }

      setReplies([...replies, data]);
      setNewReply("");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-text-primary font-sans">
        Loading...
      </div>
    );
  }

  if (error && !report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base text-status-duplicate font-sans">
        {error}
      </div>
    );
  }

  const statusStyle = STATUS_STYLES[report.status] || STATUS_STYLES.closed;

  return (
    <div className="min-h-screen bg-base text-text-primary font-sans flex">
      {/* Sidebar */}
      <aside className="w-56 border-r border-hairline flex flex-col p-5">
        <div className="font-mono text-xl font-semibold mb-8 tracking-tight">echoboard</div>
        <nav className="flex flex-col gap-1 text-base">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-3 py-2.5 rounded text-text-muted hover:text-text-primary hover:bg-surface"
          >
            Dashboard
          </Link>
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
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 max-w-3xl mx-auto">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-text-muted hover:text-text-primary mb-4 text-sm"
        >
          ← Back to dashboard
        </button>

        {error && <p className="text-status-duplicate mb-4 text-sm">{error}</p>}

        {/* Report card */}
        <div className="bg-surface p-6 rounded-lg mb-6">
          <h1 className="text-2xl font-semibold mb-2 text-text-primary">{report.title}</h1>
          <p className="text-text-muted mb-4">{report.description}</p>

          <div className="flex gap-3 items-center text-sm mb-4 flex-wrap">
            <span className="bg-base border border-hairline text-text-primary px-3 py-1 rounded font-mono text-xs">
              {report.category}
            </span>
            {report.ai_category && (
              <span className="bg-status-inreview-bg text-status-inreview px-3 py-1 rounded font-mono text-xs font-medium">
                AI: {report.ai_category}
              </span>
            )}
          </div>

          {report.duplicate_of && (
            <div className="bg-status-new-bg border border-status-new text-status-new p-3 rounded mb-4 text-sm">
              ⚠ This report was flagged as a possible duplicate of report #{report.duplicate_of}
            </div>
          )}

          <div className="flex items-center gap-3">
            <label className="text-text-muted text-sm">Status</label>
            <select
              value={report.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={updatingStatus}
              className="bg-base border border-hairline text-text-primary text-sm rounded px-3 py-2"
            >
              <option value="new">New</option>
              <option value="in_review">In review</option>
              <option value="in_progress">In progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
              <option value="duplicate">Duplicate</option>
            </select>
            <span className={`font-mono text-xs font-medium px-2.5 py-1 rounded ${statusStyle.bg} ${statusStyle.text}`}>
              {statusStyle.label}
            </span>
          </div>
        </div>

        {/* Internal notes */}
        <div className="bg-surface p-6 rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-4 text-text-primary">Internal notes</h2>

          <div className="flex flex-col gap-3 mb-4">
            {notes.length === 0 && <p className="text-text-muted text-sm">No notes yet.</p>}
            {notes.map((note) => (
              <div key={note.id} className="bg-base border border-hairline p-3 rounded">
                <p className="text-text-primary text-sm">{note.content}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddNote} className="flex gap-2">
            <input
              type="text"
              placeholder="Add a note..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="flex-1 bg-base border border-hairline text-text-primary text-sm rounded px-3 py-2 outline-none focus:border-signal"
            />
            <button
              type="submit"
              className="bg-status-inprogress text-base font-medium text-sm px-4 py-2 rounded hover:opacity-90"
            >
              Add
            </button>
          </form>
        </div>

        {/* Public replies */}
        <div className="bg-surface p-6 rounded-lg">
          <h2 className="text-lg font-semibold mb-1 text-text-primary">Public replies</h2>
          <p className="text-text-muted text-sm mb-4">
            Visible to the person who submitted this report.
          </p>

          <div className="flex flex-col gap-3 mb-4">
            {replies.length === 0 && <p className="text-text-muted text-sm">No replies yet.</p>}
            {replies.map((reply) => (
              <div key={reply.id} className="bg-base border border-hairline p-3 rounded">
                <p className="text-text-primary text-sm">{reply.content}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddReply} className="flex gap-2">
            <input
              type="text"
              placeholder="Reply to submitter..."
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              className="flex-1 bg-base border border-hairline text-text-primary text-sm rounded px-3 py-2 outline-none focus:border-signal"
            />
            <button
              type="submit"
              className="bg-status-resolved text-base font-medium text-sm px-4 py-2 rounded hover:opacity-90"
            >
              Reply
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default ReportDetail;