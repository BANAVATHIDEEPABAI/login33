"use client";

import { useState } from "react";
import API from "@/lib/api";
import { AxiosError } from "axios";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (action: "login" | "register") => {
    setIsLoading(true);
    setMessage(null);

    try {
      const endpoint = action === "login" ? "/login" : "/register";
      const res = await API.post(endpoint, {
        email: email.trim().toLowerCase(),
        password,
      });
      setMessage({ type: "success", text: res.data.message });
    } catch (err) {
      const error = err as AxiosError<{ message: string }>;
      setMessage({
        type: "error",
        text: error.response?.data?.message || "An error occurred",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-sm bg-card rounded-xl shadow-xl p-8">
      <h2 className="text-2xl font-semibold text-card-foreground text-center mb-6">
        Login System
      </h2>

      {message && (
        <div
          className={`mb-4 p-3 rounded-lg text-sm text-center ${
            message.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-4">
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border border-input rounded-lg bg-white text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          disabled={isLoading}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 border border-input rounded-lg bg-white text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          disabled={isLoading}
        />

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => handleSubmit("login")}
            disabled={isLoading}
            className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Loading..." : "Login"}
          </button>
          <button
            onClick={() => handleSubmit("register")}
            disabled={isLoading}
            className="flex-1 bg-muted text-muted-foreground py-3 rounded-lg font-medium hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
