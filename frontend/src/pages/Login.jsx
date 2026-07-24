import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ emailOrUsername: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.emailOrUsername, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-16 px-4">
      <h1 className="font-display text-3xl font-semibold mb-1" style={{ color: "var(--ink)" }}>
        Welcome back
      </h1>
      <p className="text-gray-500 mb-6 text-sm">See what everyone's into today.</p>

      <form onSubmit={submit} className="space-y-4">
        <input
          type="text"
          placeholder="Email or username"
          value={form.emailOrUsername}
          onChange={(e) => setForm({ ...form, emailOrUsername: e.target.value })}
          className="w-full px-4 py-2.5 rounded-md border outline-none focus:ring-2"
          style={{ borderColor: "var(--thread-line)" }}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full px-4 py-2.5 rounded-md border outline-none focus:ring-2"
          style={{ borderColor: "var(--thread-line)" }}
          required
        />
        {error && <p className="text-sm" style={{ color: "var(--coral)" }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-md text-white font-medium disabled:opacity-50"
          style={{ backgroundColor: "var(--ink)" }}
        >
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-6">
        New here?{" "}
        <Link to="/register" className="font-medium" style={{ color: "var(--teal)" }}>
          Create an account
        </Link>
      </p>
    </div>
  );
}
