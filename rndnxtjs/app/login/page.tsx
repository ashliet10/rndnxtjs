
"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import { useRouter } from "next/navigation";

import Link from "next/link";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState<string>("");

  const [password, setPassword] = useState<string>("");

  const [error, setError] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (
    e: FormEvent<HTMLFormElement>
  ) => {

    e.preventDefault();

    setError("");

    // Validate empty fields
    if (!email || !password) {

      setError("Email and password are required");

      return;
    }

    // Validate email
    if (!email.includes("@")) {

      setError("Enter a valid email");

      return;
    }

    // Validate password
    if (password.length < 6) {

      setError("Password must be at least 6 characters");

      return;
    }

    setLoading(true);

    try {

      // DEMO ONLY: Simulate a successful login.
      // This is not real authentication.
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Save demo email
      localStorage.setItem("demoEmail", email);

      // Navigate to dashboard
      router.push("/dashboard");

    }
    catch {

      setError("Something went wrong");

    }
    finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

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
              className="w-full border p-3 rounded-lg"
              placeholder="Enter email"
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
              className="w-full border p-3 rounded-lg"
              placeholder="Enter password"
            />

          </div>

          {error && (
            <p className="text-red-500 mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg disabled:opacity-50"
          >

            {loading ? "Logging in..." : "Login"}

          </button>

        </form>

        <p className="text-center mt-5">

          Don't have an account?{" "}

          <Link
            href="/register"
            className="text-blue-600 font-semibold"
          >
            Register
          </Link>

        </p>

      </div>

    </div>

  );
}
