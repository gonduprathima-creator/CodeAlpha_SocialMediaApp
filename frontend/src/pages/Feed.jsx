import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";

export default function Feed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    api
      .get("/posts", { params: { type: "post" } })
      .then((res) => setPosts(Array.isArray(res.data) ? res.data : []))
      .catch((err) => setLoadError(err.response?.data?.message || "Couldn't reach the server"))
      .finally(() => setLoading(false));
  }, []);

  const submitPost = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setPosting(true);
    try {
      const res = await api.post("/posts", { text, type: "post" });
      setPosts([res.data, ...posts]);
      setText("");
    } finally {
      setPosting(false);
    }
  };

  const updatePost = (updated) =>
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));

  const deletePost = (id) => setPosts((prev) => prev.filter((p) => p._id !== id));

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h1 className="font-display text-2xl font-semibold mb-4" style={{ color: "var(--ink)" }}>
        The feed
      </h1>

      {user ? (
        <form onSubmit={submitPost} className="flex gap-3 pb-6 border-b" style={{ borderColor: "var(--thread-line)" }}>
          <Avatar name={user.name} color={user.avatarColor} />
          <div className="flex-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What's on your mind?"
              maxLength={500}
              rows={2}
              className="w-full resize-none rounded-md border px-3 py-2 outline-none focus:ring-2"
              style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-gray-400 font-mono">{text.length}/500</span>
              <button
                type="submit"
                disabled={posting || !text.trim()}
                className="px-4 py-1.5 rounded-full text-white text-sm font-medium disabled:opacity-40"
                style={{ backgroundColor: "var(--teal)" }}
              >
                {posting ? "Posting…" : "Post"}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div
          className="rounded-lg px-4 py-3 mb-6 text-sm border"
          style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
        >
          Log in to post, like, and comment.
        </div>
      )}

      {loading ? (
        <p className="text-gray-400 text-sm mt-6 font-mono">loading feed…</p>
      ) : loadError ? (
        <p className="text-sm mt-6" style={{ color: "var(--coral)" }}>{loadError}</p>
      ) : posts.length === 0 ? (
        <p className="text-gray-400 text-sm mt-6">No posts yet. Be the first to share something.</p>
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard key={post._id} post={post} onUpdate={updatePost} onDelete={deletePost} />
          ))}
        </div>
      )}
    </div>
  );
}
