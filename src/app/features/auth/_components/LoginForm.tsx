"use client";
import React, { useState } from "react";
import Image from "next/image";
import { useLogin } from "../hooks/useLogin";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const { login, loading, error } = useLogin();

  const onSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    try {
      await login(email.trim(), password);
    } catch {
      // error handled in hook
    }
  };

  return (
    <div className="min-h-screen w-screen flex">
      {/* Left - visual panel (60%) */}
      <div className="w-3/5 relative overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 flex items-center justify-center p-12">
        <div className="relative z-10 text-white max-w-lg text-center">
          <div className="">
            <div className="bg-blue-600 w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl overflow-hidden">
              <Image
                src="/assets/logo/logo.jpg"
                alt="TPS"
                width={100}
                height={100}
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Trip Planning System
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed">
              Kelola perjalanan dengan mudah dan efisien. Sistem manajemen trip
              terpadu untuk organisasi modern.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 mt-8">
            <div className="flex items-center space-x-4 bg-white bg-opacity-6 p-4 rounded-xl backdrop-blur-sm">
              <div className="bg-blue-600 p-3 rounded-lg shadow-lg text-black w-9 h-9 flex items-center justify-center">
                📍
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-black text-lg">
                  Smart Route Planning
                </h3>
                <p className="text-black text-sm">
                  Perencanaan rute optimal dengan waypoint
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-white bg-opacity-6 p-4 rounded-xl backdrop-blur-sm">
              <div className="bg-blue-600 p-3 rounded-lg shadow-lg text-black w-9 h-9 flex items-center justify-center">
                👥
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-black text-lg">
                  Driver Management
                </h3>
                <p className="text-black text-sm">
                  Kelola driver dan kendaraan dengan mudah
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-white bg-opacity-6 p-4 rounded-xl backdrop-blur-sm">
              <div className="bg-blue-600 p-3 rounded-lg shadow-lg text-white w-9 h-9 flex items-center justify-center">
                📈
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-black text-lg">
                  Real-time Analytics
                </h3>
                <p className="text-black text-sm">
                  Monitor performa dan biaya perjalanan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* decorative circles (kept as simple divs) */}
        <div className="absolute -top-20 -left-10 w-80 h-80 rounded-full bg-blue-700 opacity-20 blur-3xl animate-pulse" />
        <div className="absolute -bottom-16 -right-16 w-60 h-60 rounded-full bg-indigo-600 opacity-15 blur-2xl" />
      </div>

      {/* Right - login form (40%) */}
      <div className="w-2/5 bg-white flex items-center justify-center">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl overflow-hidden">
              <Image
                src="/assets/logo/logo.jpg"
                alt="icon"
                width={72}
                height={72}
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
              Welcome Back
            </h2>
            <p className="text-sm text-slate-600">Masuk ke akun TPS Anda</p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="loginEmail"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-600">
                  {/* icon removed (no SVG) */}
                </div>
                <input
                  id="loginEmail"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-4 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition duration-200 text-black"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="loginPassword"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-blue-600">
                  {/* icon removed (no SVG) */}
                </div>
                <input
                  id="loginPassword"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-4 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition duration-200 text-black"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Remember me</span>
              </label>
              <a
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                href="#"
              >
                Forgot password?
              </a>
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition duration-200 font-medium shadow-lg transform hover:scale-[1.02] disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
