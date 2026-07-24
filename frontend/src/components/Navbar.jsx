import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Avatar from "./Avatar";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b" style={{ borderColor: "var(--thread-line)", background: "var(--canvas)" }}>
      <div className="max-w-2xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20.5s-7.5-4.6-10-9.2C.5 7.8 2.6 4 6.3 4c2.2 0 3.9 1.3 5.7 3.4C13.8 5.3 15.5 4 17.7 4c3.7 0 5.8 3.8 4.3 7.3-2.5 4.6-10 9.2-10 9.2z"
              fill="var(--gold)"
            />
            <path
              d="M12 20.5s-7.5-4.6-10-9.2C.5 7.8 2.6 4 6.3 4c2.2 0 3.9 1.3 5.7 3.4C13.8 5.3 15.5 4 17.7 4c3.7 0 5.8 3.8 4.3 7.3-2.5 4.6-10 9.2-10 9.2z"
              fill="var(--teal)"
              opacity="0.35"
            />
          </svg>
          <span className="font-display text-xl font-semibold" style={{ color: "var(--ink)" }}>
            Interest
          </span>
        </Link>

        <Link
          to="/discover"
          className="text-sm font-mono px-3 py-1.5 rounded-md hover:bg-white transition hidden sm:block"
          style={{ color: "var(--charcoal)" }}
        >
          discover
        </Link>

        <Link
          to="/reels"
          className="text-sm font-mono px-3 py-1.5 rounded-md hover:bg-white transition hidden sm:block"
          style={{ color: "var(--charcoal)" }}
        >
          reels
        </Link>

        {user && (
          <Link
            to="/dashboard"
            className="text-sm font-mono px-3 py-1.5 rounded-md hover:bg-white transition hidden sm:block"
            style={{ color: "var(--charcoal)" }}
          >
            dashboard
          </Link>
        )}

        {user ? (
          <div className="flex items-center gap-3">
            <Link to={`/u/${user.username}`} className="flex items-center gap-2 group">
              <span className="text-sm font-medium hidden sm:inline group-hover:underline">{user.name}</span>
              <Avatar name={user.name} color={user.avatarColor} size={32} />
            </Link>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="text-sm font-mono px-3 py-1.5 rounded-md border hover:bg-white transition"
              style={{ borderColor: "var(--thread-line)", color: "var(--charcoal)" }}
            >
              log out
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2 font-mono text-sm">
            <Link to="/login" className="px-3 py-1.5 rounded-md hover:bg-white transition">
              log in
            </Link>
            <Link
              to="/register"
              className="px-3 py-1.5 rounded-md text-white transition"
              style={{ backgroundColor: "var(--ink)" }}
            >
              join
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
