import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-16 px-4">
      <h1 className="font-display text-3xl font-semibold mb-1" style={{ color: "var(--ink)" }}>
        Join Interest
      </h1>
      <p className="text-gray-500 mb-6 text-sm">A cozy space to share what you love.</p>

      <form onSubmit={submit} className="space-y-4">
        <input
          type="text"
          placeholder="Full name"
          value={form.name}
          onChange={update("name")}
          className="w-full px-4 py-2.5 rounded-md border outline-none focus:ring-2"
          style={{ borderColor: "var(--thread-line)" }}
          required
        />
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={update("username")}
          className="w-full px-4 py-2.5 rounded-md border outline-none focus:ring-2"
          style={{ borderColor: "var(--thread-line)" }}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={update("email")}
          className="w-full px-4 py-2.5 rounded-md border outline-none focus:ring-2"
          style={{ borderColor: "var(--thread-line)" }}
          required
        />
        <input
          type="password"
          placeholder="Password (6+ characters)"
          value={form.password}
          onChange={update("password")}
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
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="text-sm text-gray-500 mt-6">
        Already have an account?{" "}
        <Link to="/login" className="font-medium" style={{ color: "var(--teal)" }}>
          Log in
        </Link>
      </p>
    </div>
  );
}
