
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardPage() {

  const [username, setUsername] = useState<string>("");

  useEffect(() => {

    const savedEmail = localStorage.getItem("demoEmail");

    if (savedEmail) {
      setUsername(savedEmail);
    }

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="bg-white p-8 rounded-xl shadow-lg max-w-xl mx-auto">

        <h1 className="text-3xl font-bold mb-4">
          Welcome to Dashboard!
        </h1>

        <p className="text-gray-600">
          Logged in as: {username || "Demo User"}
        </p>

        <Link
          href="/login"
          className="inline-block mt-6 bg-blue-600 text-white p-3 rounded-lg"
        >
          Back to Login
        </Link>

      </div>

    </div>

  );
}
