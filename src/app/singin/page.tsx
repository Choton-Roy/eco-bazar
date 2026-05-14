"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import {
  MdPerson, MdEmail, MdLock, MdPhone,
  MdVisibility, MdVisibilityOff, MdCheckCircle
} from "react-icons/md";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "", email: "", password: "",
    phone: "", dateOfBirth: "", gender: "",
    agreeTerms: false,
  });
  const [error,    setError]    = useState("");
  const [success,  setSuccess]  = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.agreeTerms) {
      setError("Please agree to the terms and conditions");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name:        form.name,
          email:       form.email,
          password:    form.password,
          phone:       form.phone,
          dateOfBirth: form.dateOfBirth,
          gender:      form.gender,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      // Success! Auto login
      setSuccess(true);
      setTimeout(async () => {
        await signIn("credentials", {
          email:    form.email,
          password: form.password,
          redirect: false,
        });
        router.push("/");
        router.refresh();
      }, 1500);

    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center px-4 py-10 font-poppins">
      <div className="w-full max-w-[480px]">

        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="text-[28px] font-black text-[#002603]">
            Eco<span className="text-[#00B207]">bazar</span>
          </h1>
          <p className="text-[13px] text-[#999] mt-1">Create your free account</p>
        </div>

        {/* Success state */}
        {success ? (
          <div className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-8 text-center">
            <div className="w-16 h-16 bg-[#F0FBF0] rounded-full flex items-center justify-center mx-auto mb-4">
              <MdCheckCircle className="text-[#00B207] text-[36px]" />
            </div>
            <h2 className="text-[18px] font-black text-[#1A1A1A] mb-2">Account Created! 🎉</h2>
            <p className="text-[13px] text-[#999]">Logging you in automatically...</p>
            <div className="w-8 h-8 border-2 border-[#00B207] border-t-transparent rounded-full animate-spin mx-auto mt-4" />
          </div>
        ) : (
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
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-[#F0F0F0]" />
              <span className="text-[11px] text-[#999] font-medium">OR REGISTER WITH EMAIL</span>
              <div className="flex-1 h-px bg-[#F0F0F0]" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name */}
              <div>
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Full Name *</label>
                <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                  <MdPerson className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                  <input
                    name="name" type="text" required
                    value={form.name} onChange={handleChange}
                    placeholder="Your full name"
                    className="flex-1 px-3 py-3 outline-none text-[13px] text-[#333]"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Email *</label>
                <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                  <MdEmail className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                  <input
                    name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="your@email.com"
                    className="flex-1 px-3 py-3 outline-none text-[13px] text-[#333]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Password *</label>
                <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                  <MdLock className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                  <input
                    name="password" type={showPass ? "text" : "password"} required
                    value={form.password} onChange={handleChange}
                    placeholder="Min 6 characters"
                    className="flex-1 px-3 py-3 outline-none text-[13px] text-[#333]"
                  />
                  <button type="button" onClick={() => setShowPass(p => !p)}
                    className="mr-3 text-[#999] hover:text-[#333] transition-colors">
                    {showPass ? <MdVisibilityOff className="text-[18px]" /> : <MdVisibility className="text-[18px]" />}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Phone Number</label>
                <div className="flex items-center border border-[#E0E0E0] rounded-xl overflow-hidden focus-within:border-[#00B207] transition-colors">
                  <MdPhone className="text-[#999] text-[18px] ml-3 flex-shrink-0" />
                  <input
                    name="phone" type="tel"
                    value={form.phone} onChange={handleChange}
                    placeholder="+880 1XXX-XXXXXX"
                    className="flex-1 px-3 py-3 outline-none text-[13px] text-[#333]"
                  />
                </div>
              </div>

              {/* DOB + Gender */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Date of Birth</label>
                  <input
                    name="dateOfBirth" type="date"
                    value={form.dateOfBirth} onChange={handleChange}
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-3 outline-none text-[13px] text-[#333] focus:border-[#00B207] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#555] uppercase tracking-wider mb-1.5 block">Gender</label>
                  <select
                    name="gender"
                    value={form.gender} onChange={handleChange}
                    className="w-full border border-[#E0E0E0] rounded-xl px-3 py-3 outline-none text-[13px] text-[#333] focus:border-[#00B207] transition-colors bg-white"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Terms */}
              <div className="flex items-start gap-3">
                <input
                  id="agreeTerms" name="agreeTerms" type="checkbox"
                  checked={form.agreeTerms} onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-[#00B207] flex-shrink-0 cursor-pointer"
                />
                <label htmlFor="agreeTerms" className="text-[12px] text-[#666] cursor-pointer leading-5">
                  I agree to the{" "}
                  <Link href="/terms" className="text-[#00B207] font-semibold hover:underline">Terms & Conditions</Link>
                  {" "}and{" "}
                  <Link href="/privacypolicy" className="text-[#00B207] font-semibold hover:underline">Privacy Policy</Link>
                </label>
              </div>

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-red-500 text-[12px] font-medium">❌ {error}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit" disabled={loading}
                className="w-full bg-[#00B207] hover:bg-[#008a06] disabled:bg-[#CCC] text-white font-bold py-3.5 rounded-xl text-[14px] transition-all"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating account...
                  </span>
                ) : "Create Account 🌿"}
              </button>
            </form>

            <p className="text-center text-[13px] text-[#999] mt-4">
              Already have an account?{" "}
              <Link href="/login" className="text-[#00B207] font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}