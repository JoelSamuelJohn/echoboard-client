import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { authFetch } from "../utils/api";

function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [role, setRole] = useState("viewer");
  const [inviteMessage, setInviteMessage] = useState("");
  const [inviteLink, setInviteLink] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchMembers = async () => {
      const res = await authFetch("/tenant/users");
      if (!res) return;

      const data = await res.json();
      setMembers(data);
      setLoading(false);
    };

    fetchMembers();
  }, []);

  const handleInvite = async (e) => {
    e.preventDefault();
    setInviteMessage("");
    setInviteLink("");

    const res = await authFetch("/tenant/invite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, role }),
    });
    if (!res) return;

    const data = await res.json();

    if (!res.ok) {
      setInviteMessage("Failed to send invite.");
      return;
    }

    const link = `${window.location.origin}/invite/${data.invitation.token}`;
    setInviteLink(link);
    setInviteMessage(`Invite created for ${email}`);
    setEmail("");
    setRole("viewer");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = currentUser.role === "admin";

  const ROLE_STYLES = {
    admin: "text-status-duplicate",
    editor: "text-status-inprogress",
    viewer: "text-text-muted",
  };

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
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-3 py-2.5 rounded text-text-muted hover:text-text-primary hover:bg-surface"
          >
            Dashboard
          </Link>
          <span className="flex items-center gap-2 px-3 py-2.5 rounded bg-surface text-text-primary font-medium">
            Team
          </span>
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
        <h1 className="text-2xl font-semibold mb-6">Team</h1>

        {/* Members list */}
        <div className="border border-hairline rounded-lg overflow-hidden mb-8">
          {members.length === 0 && (
            <p className="text-text-muted text-sm p-4">No team members yet.</p>
          )}
          {members.map((member, i) => (
            <div
              key={member.id}
              className={`flex items-center justify-between px-4 py-3 ${
                i !== members.length - 1 ? "border-b border-hairline" : ""
              }`}
            >
              <div>
                <p className="text-text-primary text-sm font-medium">
                  {member.name}
                </p>
                <p className="text-text-muted text-xs">{member.email}</p>
              </div>
              <span
                className={`font-mono text-xs font-medium ${ROLE_STYLES[member.role] || "text-text-muted"}`}
              >
                {member.role}
              </span>
            </div>
          ))}
        </div>

        {/* Invite form — admin only */}
        {isAdmin && (
          <div className="bg-surface p-6 rounded-lg">
            <h2 className="text-lg font-semibold mb-4 text-text-primary">
              Invite a team member
            </h2>
            <form onSubmit={handleInvite} className="flex gap-2 flex-wrap">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 min-w-[200px] bg-base border border-hairline text-text-primary text-sm rounded px-3 py-2 outline-none focus:border-signal"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="bg-base border border-hairline text-text-primary text-sm rounded px-3 py-2"
              >
                <option value="admin">Admin</option>
                <option value="editor">Editor</option>
                <option value="viewer">Viewer</option>
              </select>
              <button
                type="submit"
                className="bg-signal text-base font-medium text-sm px-4 py-2 rounded hover:opacity-90"
              >
                Send invite
              </button>
            </form>

            {inviteMessage && (
              <p className="text-status-resolved text-sm mt-3">
                {inviteMessage}
              </p>
            )}

            {inviteLink && (
              <div className="flex gap-2 mt-3">
                <input
                  type="text"
                  readOnly
                  value={inviteLink}
                  className="flex-1 bg-base border border-hairline text-text-primary text-sm font-mono p-2.5 rounded outline-none"
                />
                <button
                  onClick={handleCopy}
                  className="bg-signal text-base font-medium text-sm px-4 py-2 rounded hover:opacity-90 whitespace-nowrap"
                >
                  {copied ? "Copied!" : "Copy link"}
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default Team;
