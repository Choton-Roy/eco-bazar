"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MdEmail, MdLock, MdPerson } from "react-icons/md";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm]       = useState({ name: "", email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.message || "Registration failed");
    } else {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7] font-poppins px-4">
      <div className="w-full max-w-[400px]">

        <div className="text-center mb-8">
          <h1 className="text-[28px] font-black text-[#002603]">
            Eco<span className="text-[#00B207]">bazar</span>
          </h1>
          <p className="text-[13px] text-[#999] mt-1">Create your account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6">
          <form onSubmit={handleRegister} className="space-y-4">

            {/* Name */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Full Name</label>
              <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                <MdPerson className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  required
                  className="flex-1 px-3 py-3 outline-none text-[13px]"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Email</label>
              <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                <MdEmail className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-3 py-3 outline-none text-[13px]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Password</label>
              <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                <MdLock className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                <input
                  type="password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="Min 6 characters"
                  required
                  minLength={6}
                  className="flex-1 px-3 py-3 outline-none text-[13px]"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-[12px] bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                ❌ {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00B207] hover:bg-[#008a06] disabled:bg-[#CCC] text-white font-bold py-3 rounded-xl text-[14px] transition-all"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-[13px] text-[#999] mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-[#00B207] font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}