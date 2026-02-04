import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key })
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      return;
    }

    localStorage.setItem("admin_token", data.token);
    navigate("/admin");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <form
        onSubmit={handleLogin}
        className="bg-gray-900 border border-gray-800 p-8 rounded-xl w-80"
      >
        <h2 className="text-xl mb-6 text-cyan-400 font-semibold">
          Admin Login
        </h2>

        <input
          type="password"
          placeholder="Admin Key"
          value={key}
          onChange={e => setKey(e.target.value)}
          className="w-full p-3 mb-4 bg-gray-800 rounded"
        />

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button className="w-full mt-4 bg-cyan-500 text-black py-2 rounded font-semibold">
          Login
        </button>
      </form>
    </div>
  );
}
