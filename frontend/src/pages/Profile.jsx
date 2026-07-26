import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";
import PostCard from "../components/PostCard";
import ReelCard from "../components/ReelCard";

export default function Profile() {
  const { username } = useParams();
  const { user, setUser } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [followBusy, setFollowBusy] = useState(false);

  const load = () => {
    setLoading(true);
    api
      .get(`/users/${username}`)
      .then((res) => setData(res.data))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  };

  useEffect(load, [username]);

  if (loading) return <p className="text-center text-gray-400 mt-10 font-mono text-sm">loading profile…</p>;
  if (!data) return <p className="text-center text-gray-400 mt-10">User not found.</p>;

  const { profile, posts: rawPosts } = data;
  const posts = Array.isArray(rawPosts) ? rawPosts : [];
  const isMe = user && user.username === profile.username;
  const isFollowing = user && profile.followers.some((f) => f === user.id || f?._id === user.id);

  const toggleFollow = async () => {
    setFollowBusy(true);
    try {
      await api.post(`/users/${profile.id}/follow`);
      load();
      if (isMe) {
        const me = await api.get("/users/me");
        setUser(me.data);
      }
    } finally {
      setFollowBusy(false);
    }
  };

  const updatePost = (updated) =>
    setData((d) => ({ ...d, posts: d.posts.map((p) => (p._id === updated._id ? updated : p)) }));
  const deletePost = (id) => setData((d) => ({ ...d, posts: d.posts.filter((p) => p._id !== id) }));

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-start gap-4">
        <Avatar name={profile.name} color={profile.avatarColor} size={64} />
        <div className="flex-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h1 className="font-display text-2xl font-semibold" style={{ color: "var(--ink)" }}>
                {profile.name}
              </h1>
              <p className="text-gray-500 font-mono text-sm">@{profile.username}</p>
            </div>
            {!isMe && user && (
              <button
                onClick={toggleFollow}
                disabled={followBusy}
                className="px-4 py-1.5 rounded-full text-sm font-medium disabled:opacity-50"
                style={{
                  backgroundColor: isFollowing ? "transparent" : "var(--ink)",
                  color: isFollowing ? "var(--ink)" : "white",
                  border: isFollowing ? "1px solid var(--ink)" : "none",
                }}
              >
                {isFollowing ? "Following" : "Follow"}
              </button>
            )}
          </div>
          {profile.bio && <p className="mt-2 text-sm">{profile.bio}</p>}
          <div className="flex gap-4 mt-3 text-sm font-mono text-gray-500">
            <span>
              <strong style={{ color: "var(--ink)" }}>{profile.following.length}</strong> following
            </span>
            <span>
              <strong style={{ color: "var(--ink)" }}>{profile.followers.length}</strong> followers
            </span>
            <span>
              <strong style={{ color: "var(--ink)" }}>{posts.length}</strong> posts
            </span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        {posts.length === 0 ? (
          <p className="text-gray-400 text-sm">No posts yet.</p>
        ) : (
          posts.map((post) =>
            post.type === "reel" ? (
              <ReelCard key={post._id} post={post} onUpdate={updatePost} onDelete={deletePost} />
            ) : (
              <PostCard key={post._id} post={post} onUpdate={updatePost} onDelete={deletePost} />
            )
          )
        )}
      </div>
    </div>
  );
}
