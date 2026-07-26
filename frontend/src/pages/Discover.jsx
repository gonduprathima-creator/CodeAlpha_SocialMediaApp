import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";

export default function Discover() {
  const { user, setUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = (q = "") => {
    setLoading(true);
    api
      .get("/users", { params: q ? { q } : {} })
      .then((res) => setUsers(Array.isArray(res.data) ? res.data : []))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => load(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  const isFollowing = (target) =>
    user && target.followers.some((f) => f === user.id || f?._id === user.id);

  const toggleFollow = async (target) => {
    if (!user) return;
    setBusyId(target.id);
    try {
      await api.post(`/users/${target.id}/follow`);
      load(query);
      const me = await api.get("/users/me");
      setUser(me.data);
    } finally {
      setBusyId(null);
    }
  };

  const others = users.filter((u) => !user || u.id !== user.id);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="font-display text-2xl font-semibold mb-1" style={{ color: "var(--ink)" }}>
        Discover people
      </h1>
      <p className="text-gray-500 text-sm mb-4">Find people to follow and see what they're into.</p>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name or username"
        className="w-full px-4 py-2.5 rounded-full border outline-none focus:ring-2 mb-6"
        style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
      />

      {loading ? (
        <p className="text-gray-400 text-sm font-mono">loading people…</p>
      ) : others.length === 0 ? (
        <p className="text-gray-400 text-sm">No one matches that search yet.</p>
      ) : (
        <div className="space-y-1">
          {others.map((u) => (
            <div
              key={u.id}
              className="flex items-center gap-3 py-3 border-b"
              style={{ borderColor: "var(--thread-line)" }}
            >
              <Link to={`/u/${u.username}`}>
                <Avatar name={u.name} color={u.avatarColor} size={44} />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/u/${u.username}`} className="font-semibold hover:underline">
                  {u.name}
                </Link>
                <p className="text-sm text-gray-500 font-mono truncate">@{u.username}</p>
                {u.bio && <p className="text-sm mt-0.5 truncate">{u.bio}</p>}
              </div>
              <div className="text-xs text-gray-400 font-mono hidden sm:block">
                {u.followers.length} followers
              </div>
              {user && user.id !== u.id && (
                <button
                  onClick={() => toggleFollow(u)}
                  disabled={busyId === u.id}
                  className="px-4 py-1.5 rounded-full text-sm font-medium disabled:opacity-50 shrink-0"
                  style={{
                    backgroundColor: isFollowing(u) ? "transparent" : "var(--ink)",
                    color: isFollowing(u) ? "var(--ink)" : "white",
                    border: isFollowing(u) ? "1px solid var(--ink)" : "none",
                  }}
                >
                  {isFollowing(u) ? "Following" : "Follow"}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
