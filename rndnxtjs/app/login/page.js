
"use client";

import { useState } from "react";

export default function LoginPage() {

  // Store form values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Store messages
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle form submission
  const handleLogin = (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    // Check empty fields
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    // Validate email
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    // Validate password
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setSuccess("Form validation successful!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <form onSubmit={handleLogin}>

          <div className="mb-4">
            <label className="block mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full border p-3 rounded"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full border p-3 rounded"
            />
          </div>

          {error && (
            <p className="text-red-500 mb-3">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-600 mb-3">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
}
