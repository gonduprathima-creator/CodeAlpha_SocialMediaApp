import { useEffect, useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import ReelCard from "../components/ReelCard";

export default function Reels() {
  const { user } = useAuth();
  const [reels, setReels] = useState([]);
  const [videoUrl, setVideoUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState("");
  const [showComposer, setShowComposer] = useState(false);

  useEffect(() => {
    api
      .get("/posts", { params: { type: "reel" } })
      .then((res) => setReels(Array.isArray(res.data) ? res.data : []))
      .catch(() => setReels([]))
      .finally(() => setLoading(false));
  }, []);

  const submitReel = async (e) => {
    e.preventDefault();
    setError("");
    if (!videoUrl.trim()) return;
    setPosting(true);
    try {
      const res = await api.post("/posts", { type: "reel", videoUrl, text: caption });
      setReels([res.data, ...reels]);
      setVideoUrl("");
      setCaption("");
      setShowComposer(false);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't post that reel");
    } finally {
      setPosting(false);
    }
  };

  const updateReel = (updated) =>
    setReels((prev) => prev.map((r) => (r._id === updated._id ? updated : r)));
  const deleteReel = (id) => setReels((prev) => prev.filter((r) => r._id !== id));

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>
          Reels
        </h1>
        {user && (
          <button
            onClick={() => setShowComposer((s) => !s)}
            className="text-sm font-mono px-3 py-1.5 rounded-full text-white"
            style={{ backgroundColor: "var(--teal)" }}
          >
            {showComposer ? "cancel" : "+ new reel"}
          </button>
        )}
      </div>

      {showComposer && (
        <form
          onSubmit={submitReel}
          className="rounded-xl border p-4 mb-6 space-y-3"
          style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
        >
          <input
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="Video URL (YouTube link or direct .mp4 link)"
            className="w-full px-3 py-2 rounded-md border outline-none focus:ring-2 text-sm"
            style={{ borderColor: "var(--thread-line)" }}
            required
          />
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Add a caption (optional)"
            rows={2}
            maxLength={500}
            className="w-full resize-none px-3 py-2 rounded-md border outline-none focus:ring-2 text-sm"
            style={{ borderColor: "var(--thread-line)" }}
          />
          {error && <p className="text-sm" style={{ color: "var(--coral)" }}>{error}</p>}
          <button
            type="submit"
            disabled={posting || !videoUrl.trim()}
            className="w-full py-2 rounded-md text-white text-sm font-medium disabled:opacity-40"
            style={{ backgroundColor: "var(--ink)" }}
          >
            {posting ? "Posting…" : "Post reel"}
          </button>
        </form>
      )}

      {!user && (
        <div
          className="rounded-lg px-4 py-3 mb-6 text-sm border"
          style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
        >
          Log in to post, like, and comment on reels.
        </div>
      )}

      {loading ? (
        <p className="text-gray-400 text-sm font-mono">loading reels…</p>
      ) : reels.length === 0 ? (
        <p className="text-gray-400 text-sm">No reels yet. Be the first to post one.</p>
      ) : (
        reels.map((reel) => (
          <ReelCard key={reel._id} post={reel} onUpdate={updateReel} onDelete={deleteReel} />
        ))
      )}
    </div>
  );
}
