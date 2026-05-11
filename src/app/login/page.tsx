"use client";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { MdEmail, MdLock, MdVisibility, MdVisibilityOff } from "react-icons/md";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm]       = useState({ email: "", password: "" });
  const [error, setError]     = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email:    form.email,
      password: form.password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
    } else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F7F7] font-poppins px-4">
      <div className="w-full max-w-[400px]">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-[28px] font-black text-[#002603]">
            Eco<span className="text-[#00B207]">bazar</span>
          </h1>
          <p className="text-[13px] text-[#999] mt-1">Sign in to your account</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6">

          {/* Google */}
          <button
            onClick={() => signIn("google", { callbackUrl: "/" })}
            className="w-full flex items-center justify-center gap-3 border border-[#E0E0E0] rounded-xl py-3 text-[14px] font-semibold text-[#333] hover:bg-[#F7F7F7] transition-all mb-4"
          >
            <FcGoogle className="text-[20px]" />
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 h-px bg-[#F0F0F0]" />
            <span className="text-[11px] text-[#999] font-medium">OR</span>
            <div className="flex-1 h-px bg-[#F0F0F0]" />
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Email
              </label>
              <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                <MdEmail className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-3 py-3 outline-none text-[13px] text-[#333]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">
                Password
              </label>
              <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                <MdLock className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                <input
                  type={showPass ? "text" : "password"}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  required
                  className="flex-1 px-3 py-3 outline-none text-[13px] text-[#333]"
                />
                <button type="button" onClick={() => setShowPass(p => !p)}
                  className="mr-3 text-[#999] hover:text-[#333] transition-colors">
                  {showPass
                    ? <MdVisibilityOff className="text-[18px]" />
                    : <MdVisibility   className="text-[18px]" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-500 text-[12px] font-medium bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                ❌ {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00B207] hover:bg-[#008a06] disabled:bg-[#CCC] text-white font-bold py-3 rounded-xl text-[14px] transition-all"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : "Sign In"}
            </button>
          </form>

          {/* Register link */}
          <p className="text-center text-[13px] text-[#999] mt-4">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[#00B207] font-bold hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}