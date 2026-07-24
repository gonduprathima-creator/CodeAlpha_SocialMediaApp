import { useState } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import { timeAgo } from "../utils/time";

export default function PostCard({ post, onUpdate, onDelete }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const liked = user && post.likes.some((id) => id === user.id || id?._id === user.id);
  const isOwn = user && (post.author._id === user.id || post.author.id === user.id);

  const toggleLike = async () => {
    if (!user) return;
    const res = await api.post(`/posts/${post._id}/like`);
    onUpdate({
      ...post,
      likes: res.data.liked
        ? [...post.likes, user.id]
        : post.likes.filter((id) => id !== user.id),
    });
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.post(`/posts/${post._id}/comments`, { text: commentText });
      onUpdate(res.data);
      setCommentText("");
    } finally {
      setSubmitting(false);
    }
  };

  const removePost = async () => {
    await api.delete(`/posts/${post._id}`);
    onDelete(post._id);
  };

  return (
    <div className="flex gap-3 py-5 border-b" style={{ borderColor: "var(--thread-line)" }}>
      <div className="flex flex-col items-center">
        <Link to={`/u/${post.author.username}`}>
          <Avatar name={post.author.name} color={post.author.avatarColor} />
        </Link>
        <div className="flex-1 w-px mt-2 stitch-line" style={{ minHeight: showComments ? 40 : 0 }} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 flex-wrap">
          <Link to={`/u/${post.author.username}`} className="font-semibold hover:underline">
            {post.author.name}
          </Link>
          <span className="text-sm text-gray-500 font-mono">@{post.author.username}</span>
          <span className="text-sm text-gray-400 font-mono">· {timeAgo(post.createdAt)}</span>
          {isOwn && (
            <button
              onClick={removePost}
              className="ml-auto text-xs font-mono hover:underline"
              style={{ color: "var(--coral)" }}
            >
              delete
            </button>
          )}
        </div>

        <p className="mt-1 text-[15px] leading-relaxed whitespace-pre-wrap" style={{ color: "var(--charcoal)" }}>
          {post.text}
        </p>

        <div className="flex items-center gap-5 mt-3 font-mono text-sm">
          <button
            onClick={toggleLike}
            disabled={!user}
            className="flex items-center gap-1.5 transition disabled:opacity-40"
            style={{ color: liked ? "var(--coral)" : "#8a8a8a" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={liked ? "var(--coral)" : "none"} stroke="currentColor" strokeWidth="2">
              <path d="M12 21s-7-4.35-9.5-9C.7 8.3 2.5 4 6.5 4c2 0 3.5 1.2 4.5 2.7C12 5.2 13.5 4 15.5 4c4 0 5.8 4.3 4 8-2.5 4.65-9.5 9-9.5 9z" />
            </svg>
            {post.likes.length}
          </button>
          <button
            onClick={() => setShowComments((s) => !s)}
            className="flex items-center gap-1.5 hover:text-gray-700 transition"
            style={{ color: "#8a8a8a" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
            </svg>
            {post.comments.length}
          </button>
        </div>

        {showComments && (
          <div className="mt-4 space-y-3">
            {post.comments.map((c, i) => (
              <div key={c._id || i} className="flex gap-2 items-start">
                <Avatar name={c.author?.name} color={c.author?.avatarColor} size={28} />
                <div className="rounded-xl px-3 py-2 flex-1" style={{ background: "var(--paper)" }}>
                  <div className="text-sm">
                    <span className="font-semibold">{c.author?.name}</span>{" "}
                    <span className="text-gray-500 font-mono text-xs">@{c.author?.username}</span>
                  </div>
                  <p className="text-sm mt-0.5">{c.text}</p>
                </div>
              </div>
            ))}

            {user && (
              <form onSubmit={submitComment} className="flex gap-2 items-center pt-1">
                <Avatar name={user.name} color={user.avatarColor} size={28} />
                <input
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment"
                  className="flex-1 text-sm rounded-full px-4 py-2 border outline-none focus:ring-2"
                  style={{ borderColor: "var(--thread-line)", background: "var(--paper)" }}
                />
                <button
                  type="submit"
                  disabled={submitting || !commentText.trim()}
                  className="text-sm font-mono px-3 py-2 rounded-full text-white disabled:opacity-40"
                  style={{ backgroundColor: "var(--teal)" }}
                >
                  reply
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
