"use client";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    // Later, you will fetch to: /api/auth/forgot-password
    console.log("Reset requested for:", email);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <form onSubmit={handleReset} className="w-full max-w-md bg-white p-8 rounded shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-black">Forgot Password</h1>
        <p className="text-gray-600 mb-4">Enter your email and we'll send you a link to reset your password.</p>
        
        <input 
          type="email"
          placeholder="Email address"
          className="w-full border p-3 rounded mb-4 text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <button className="w-full bg-blue-600 text-white p-3 rounded font-semibold hover:bg-blue-700">
          Send Reset Link
        </button>
      </form>
    </div>
  );
}