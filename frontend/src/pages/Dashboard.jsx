import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import { timeAgo } from "../utils/time";

function StatCard({ label, value }) {
  return (
    <div
      className="rounded-xl border px-4 py-3 text-center"
      style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
    >
      <div className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>
        {value}
      </div>
      <div className="text-xs text-gray-500 font-mono mt-0.5">{label}</div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    api
      .get(`/users/${user.username}`)
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) return <p className="text-center text-gray-400 mt-10 font-mono text-sm">loading dashboard…</p>;
  if (!data || !Array.isArray(data.posts)) return null;

  const { profile, posts } = data;
  const textPosts = posts.filter((p) => p.type !== "reel");
  const reels = posts.filter((p) => p.type === "reel");
  const totalLikes = posts.reduce((sum, p) => sum + p.likes.length, 0);
  const totalComments = posts.reduce((sum, p) => sum + p.comments.length, 0);
  const recent = [...posts].slice(0, 5);

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <Avatar name={profile.name} color={profile.avatarColor} size={48} />
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>
            Your dashboard
          </h1>
          <p className="text-sm text-gray-500 font-mono">@{profile.username}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-8">
        <StatCard label="posts" value={textPosts.length} />
        <StatCard label="reels" value={reels.length} />
        <StatCard label="likes received" value={totalLikes} />
        <StatCard label="comments received" value={totalComments} />
        <StatCard label="followers" value={profile.followers.length} />
        <StatCard label="following" value={profile.following.length} />
      </div>

      <div className="flex gap-3 mb-8">
        <Link
          to="/discover"
          className="flex-1 text-center py-2 rounded-md text-sm font-medium border"
          style={{ borderColor: "var(--thread-line)", color: "var(--ink)" }}
        >
          Find people
        </Link>
        <Link
          to="/reels"
          className="flex-1 text-center py-2 rounded-md text-sm font-medium border"
          style={{ borderColor: "var(--thread-line)", color: "var(--ink)" }}
        >
          Post a reel
        </Link>
        <Link
          to="/"
          className="flex-1 text-center py-2 rounded-md text-sm font-medium text-white"
          style={{ backgroundColor: "var(--ink)" }}
        >
          Write a post
        </Link>
      </div>

      <h2 className="font-display text-lg font-semibold mb-3" style={{ color: "var(--ink)" }}>
        Recent activity
      </h2>

      {recent.length === 0 ? (
        <p className="text-gray-400 text-sm">You haven't posted anything yet.</p>
      ) : (
        <div className="space-y-2">
          {recent.map((p) => (
            <div
              key={p._id}
              className="flex items-center gap-3 rounded-lg border px-3 py-2"
              style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
            >
              <span
                className="text-xs font-mono px-2 py-1 rounded-full shrink-0"
                style={{ background: "var(--canvas)", color: "var(--ink)" }}
              >
                {p.type === "reel" ? "reel" : "post"}
              </span>
              <p className="text-sm flex-1 truncate">{p.text || "(no caption)"}</p>
              <span className="text-xs text-gray-400 font-mono shrink-0">{timeAgo(p.createdAt)}</span>
              <span className="text-xs text-gray-400 font-mono shrink-0">
                {p.likes.length}♥ {p.comments.length}💬
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
